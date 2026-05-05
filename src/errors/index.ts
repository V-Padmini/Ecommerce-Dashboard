export class AppError extends Error {
  code: string;

  constructor(message: string, code = "UNKNOWN") {
    super(message);
    this.code = code;
    this.name = this.constructor.name;

    Error.captureStackTrace(this);
  }
}

export class DataError extends AppError {
  constructor(message: string) {
    super(message, "DATA_ERROR");
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, "VALIDATION_ERROR");
  }
}

export class FileError extends AppError {
  constructor(message: string) {
    super(message, "FILE_ERROR");
  }
}