import { ErrorCode } from '../enum';
import { ErrorBase } from './error-base';

export class UnknownError extends ErrorBase {
  statusCode: number;
  constructor(msg?: string) {
    super(msg ?? 'Something went wrong.');
    this.statusCode = ErrorCode.UnknownError;
    Object.setPrototypeOf(this, UnknownError.prototype);
  }
}
