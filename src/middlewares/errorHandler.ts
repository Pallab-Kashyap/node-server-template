import { Request, Response, NextFunction } from "express";
import APIError from "../utils/APIError.js";

const errorHandler = (
  err: Error | APIError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error("Error caught:", err);

  if (err instanceof APIError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors || [],
    });
  }

  const statusCode = 500;
  const message =
    process.env.NODE_ENV === "production"
      ? "Something went wrong"
      : err.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;
