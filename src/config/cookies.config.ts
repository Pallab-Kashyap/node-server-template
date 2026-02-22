import { isProduction } from "../constant.js";

export const COOKIE_BASE = {
  httpOnly: true,
  secure: isProduction,
  sameSite: (isProduction ? "strict" : "lax") as "strict" | "lax",
  path: "/",
} as const;

export const ACCESS_COOKIE_OPTS = {
  ...COOKIE_BASE,
  maxAge: isProduction ? 15 * 60 * 1000 : 48 * 60 * 60 * 1000, // 15 m / 2 d
};

export const REFRESH_COOKIE_OPTS = {
  ...COOKIE_BASE,
  maxAge: 30 * 24 * 60 * 60 * 1000, 
};
