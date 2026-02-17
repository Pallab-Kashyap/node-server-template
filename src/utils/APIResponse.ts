import { Response } from "express";

class APIResponse {
  public status: boolean;
  public message: string;
  public data: any;

  constructor(message = "Success", data = null) {
    this.status = true;
    this.message = message;
    this.data = data;
  }

  static success(res: Response, message = "Success", data: any) {
    return res.status(200).json(new APIResponse(message, data));
  }

  static created(res: Response, message = "Resource Created", data: any) {
    return res.status(201).json(new APIResponse(message, data));
  }

  static noContent(res: Response) {
    return res.status(204).send();
  }

  static error(res: Response, error: any) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal server error";
    const details = error.details;

    return res.status(statusCode).json({
      success: false,
      message,
      ...(details && { details }),
    });
  }
}

export default APIResponse;
