class APIError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public errors: any[];
  public status: boolean;

  constructor(
    statusCode: number,
    message: string,
    errors: any[] = [],
    isOperational: boolean = true,
  ) {
    super(message);
    this.status = false;
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;

    Object.setPrototypeOf(this, new.target.prototype);

    Error.captureStackTrace(this);
  }

  static badRequest(message: string, errors: any[] = []) {
    return new APIError(400, message, errors);
  }

  static unauthorized(message: string, errors: any[] = []) {
    return new APIError(401, message, errors);
  }

  static forbidden(message: string, errors: any[] = []) {
    return new APIError(403, message, errors);
  }

  static notFound(message: string, errors: any[] = []) {
    return new APIError(404, message, errors);
  }

  static conflict(message: string, errors: any[] = []) {
    return new APIError(409, message, errors);
  }

  static internal(message: string, errors: any[] = []) {
    return new APIError(500, message, errors);
  }

  static custom(
    statusCode: number,
    message: string,
    errors: any[] = [],
  ): APIError {
    return new APIError(statusCode, message, errors);
  }
}

export default APIError;
