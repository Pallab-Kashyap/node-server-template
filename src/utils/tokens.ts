import getEnv from "./getEvn.js";
import jwt from "jsonwebtoken";

export interface TokenPayload {
  userId: string;
  email?: string;
}

const Token = {
  generateToken: (
    payload: object,
    secretKey: string,
    expiresIn: string,
  ): string => {
    if (
      !payload ||
      Object.keys(payload).length === 0 ||
      !secretKey ||
      !expiresIn
    ) {
      throw new Error("Invalid token generation parameters");
    }

    return jwt.sign(payload, secretKey, { expiresIn } as jwt.SignOptions);
  },

  generateAccessToken: (payload: TokenPayload): string => {
    return jwt.sign(payload, getEnv("ACCESS_TOKEN_SECRET"), {
      expiresIn: "1h",
    });
  },

  generateRefreshToken: (payload: TokenPayload): string => {
    return jwt.sign(payload, getEnv("REFRESH_TOKEN_SECRET"), {
      expiresIn: "30d",
    });
  },

  generateAccessRefreshTokens: (
    payload: TokenPayload,
  ): { accessToken: string; refreshToken: string } => {
    const accessToken = Token.generateAccessToken(payload);
    const refreshToken = Token.generateRefreshToken(payload);

    return { accessToken, refreshToken };
  },

  verifyToken: (token: string, secretKey: string): object | string => {
    if (!token || !secretKey) {
      throw new Error("Invalid token verification parameters");
    }

    return jwt.verify(token, secretKey);
  },

  verifyAccessToken: (token: string): TokenPayload => {
    return jwt.verify(token, getEnv("ACCESS_TOKEN_SECRET")) as TokenPayload;
  },

  verifyRefreshToken: (token: string): TokenPayload => {
    return jwt.verify(token, getEnv("REFRESH_TOKEN_SECRET")) as TokenPayload;
  },
};

export default Token;
