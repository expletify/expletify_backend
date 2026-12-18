import { ErrorCode } from '../enum';

export class UnathorizedError extends Error {
  statusCode: number;
  constructor(msg: string) {
    super(msg);
    this.statusCode = ErrorCode.UnathorizedError;
    Object.setPrototypeOf(this, UnathorizedError.prototype);
  }
}
