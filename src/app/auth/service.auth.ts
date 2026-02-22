import type { Response } from "express";
import { AuthTokens } from "../../constant.js";
import {
  ACCESS_COOKIE_OPTS,
  COOKIE_BASE,
  REFRESH_COOKIE_OPTS,
} from "../../config/cookies.config.js";
import Token from "../../utils/tokens.js";
import APIError from "../../utils/APIError.js";
import { prisma } from "../../config/prisma.js";
import asyncWrapper from "../../utils/asyncWrapper.js";

export const authService = {
  setCookies: (res: Response, tokens: AuthTokens): void => {
    res.cookie("access_token", tokens.accessToken, ACCESS_COOKIE_OPTS);
    res.cookie("refresh_token", tokens.refreshToken, REFRESH_COOKIE_OPTS);
  },

  clearCookies: (res: Response): void => {
    res.clearCookie("access_token", { ...COOKIE_BASE, maxAge: 0 });
    res.clearCookie("refresh_token", { ...COOKIE_BASE, maxAge: 0 });
  },

  refreshTokens: async (incomingRefreshToken: string): Promise<AuthTokens> => {
    let payload: { userId: string; email?: string };
    try {
      payload = Token.verifyRefreshToken(incomingRefreshToken);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "TokenExpiredError") {
        throw APIError.unauthorized(
          "Refresh token has expired. Please log in again.",
        );
      }
      throw APIError.unauthorized("Invalid refresh token.");
    }

    if (!payload.userId || typeof payload.userId !== "string") {
      throw APIError.unauthorized("Refresh token payload is malformed.");
    }

    let user: {
      id: string;
      email: string;
      refreshToken: string | null;
    };
    try {
      user = await prisma.user.findUniqueOrThrow({
        where: { id: payload.userId },
        select: {
          id: true,
          email: true,
          refreshToken: true,
        },
      });
    } catch {
      throw APIError.unauthorized(
        "Session is no longer valid. Please log in again.",
      );
    }

    if (!user.refreshToken || user.refreshToken !== incomingRefreshToken) {
      await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: null },
      });

      throw APIError.unauthorized(
        "Refresh token reuse detected. All sessions have been invalidated.",
      );
    }

    const tokenPayload = { userId: user.id, email: user.email };
    const tokens = Token.generateAccessRefreshTokens(tokenPayload);

    try {
      await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: tokens.refreshToken },
      });
    } catch {
      throw APIError.internal("Failed to rotate session. Please try again.");
    }

    return tokens;
  },
};
