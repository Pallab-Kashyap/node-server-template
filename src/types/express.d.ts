
export interface UserPayload {
  userId: string;
  email: string;
}

declare module "express-serve-static-core" {
  interface Request {
    user?: UserPayload;
  }
}
