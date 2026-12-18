class ApiError<T = []> {
  status: string;
  statusCode: number;
  message: string;
  errors?: T;
  stack: string | null;
  constructor(statusCode: number, message: string, errors: T, stack: string | null = null) {
    this.status = 'failed';
    this.statusCode = statusCode;
    this.message = message;
    this.errors = errors;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

class ApiSuccess {
  status: string;
  statusCode: number;
  message: string;
  errors: null;
  constructor(statusCode: 200 | 201 | 204 = 200, message: string = 'Your request processed successfully.') {
    this.status = 'success';
    this.statusCode = statusCode;
    this.message = message;
  }

  static instance(message?: string, statusCode: 200 | 201 | 204 = 200) {
    return new ApiSuccess(statusCode, message);
  }
}

export { ApiError, ApiSuccess };
