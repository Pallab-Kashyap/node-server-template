export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const isProduction = process.env.NODE_ENV === "production";
