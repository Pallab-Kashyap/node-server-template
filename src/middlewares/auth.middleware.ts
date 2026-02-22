import APIError from "../utils/APIError.js";
import { NextFunction } from "express";
import type { Request, Response } from "express";
import type { UserPayload } from "../types/express.js";
import { authService } from "../app/auth/service.auth.js";
import Token from "../utils/tokens.js";

// ─── Helpers ─────────────────────────────────────────────────────────────────

type TokenSource = "header" | "cookie";

const extractToken = (
  req: Request,
): { raw: string; source: TokenSource } | null => {
  const authHeader = req.headers["authorization"];
  if (authHeader) {
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0]?.toLowerCase() !== "bearer") {
      throw APIError.unauthorized("Malformed Authorization header.");
    }
    return { raw: parts[1]!, source: "header" };
  }

  if (req.signedCookies?.access_token) {
    return { raw: req.signedCookies.access_token as string, source: "cookie" };
  }

  if (req.cookies?.access_token) {
    return { raw: req.cookies.access_token as string, source: "cookie" };
  }

  return null;
};

const isWellFormedJwt = (token: string): boolean =>
  /^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/.test(token);

const isValidPayload = (payload: unknown): payload is UserPayload => {
  if (!payload || typeof payload !== "object") return false;
  const p = payload as Record<string, unknown>;
  return (
    typeof p.userId === "string" &&
    p.userId.trim().length > 0 &&
    typeof p.email === "string" &&
    p.email.trim().length > 0
  );
};

const clearAuthCookies = (res: Response): void => {
  const clearOpts = {
    httpOnly: true,
    secure: true,
    sameSite: "strict" as const,
    maxAge: 0,
  };
  res.clearCookie("access_token", clearOpts);
  res.clearCookie("refresh_token", clearOpts);
};

// ─── Refresh handler ─────────────────────────────────────────────────────────

const attemptRefresh = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const rawRefresh: string | undefined =
    req.signedCookies?.refresh_token ?? req.cookies?.refresh_token;

  if (!rawRefresh) {
    return next(
      APIError.unauthorized(
        "Access token expired and no refresh token found. Please log in again.",
      ),
    );
  }

  if (!isWellFormedJwt(rawRefresh)) {
    clearAuthCookies(res);
    return next(APIError.unauthorized("Malformed refresh token."));
  }

  try {
    const tokens = await authService.refreshTokens(rawRefresh);

    authService.setCookies(res, tokens);

    const payload = Token.verifyAccessToken(tokens.accessToken);

    if (!isValidPayload(payload)) {
      clearAuthCookies(res);
      return next(APIError.unauthorized("Refreshed token payload is invalid."));
    }

    req.user = payload;
    next();
  } catch (err: unknown) {
    clearAuthCookies(res);

    if (err instanceof APIError) {
      return next(err);
    }

    return next(APIError.unauthorized("Session invalid. Please log in again."));
  }
};

// ─── Middleware ───────────────────────────────────────────────────────────────

const authMiddleware = {
  verifyToken: (req: Request, res: Response, next: NextFunction): void => {
    let extracted: { raw: string; source: TokenSource } | null;

    try {
      extracted = extractToken(req);
    } catch (err) {
      return next(err);
    }

    if (!extracted) {
      return next(APIError.unauthorized("No authentication token provided."));
    }

    const { raw: rawToken, source } = extracted;

    if (!isWellFormedJwt(rawToken)) {
      return next(APIError.unauthorized("Malformed token."));
    }

    let payload: unknown;
    try {
      payload = Token.verifyAccessToken(rawToken);
    } catch (err: unknown) {
      const isExpired =
        err instanceof Error && err.name === "TokenExpiredError";

      if (isExpired && source === "cookie") {
        attemptRefresh(req, res, next);
        return;
      }

      return next(
        APIError.unauthorized(
          isExpired ? "Token has expired." : "Invalid token.",
        ),
      );
    }

    if (!isValidPayload(payload)) {
      return next(APIError.unauthorized("Token payload is invalid."));
    }

    req.user = payload;
    next();
  },
};

export default authMiddleware;
