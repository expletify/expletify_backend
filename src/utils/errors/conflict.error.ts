import { ErrorCode } from '../enum';
import { ErrorBase } from './error-base';

export class ConflictError extends ErrorBase {
  statusCode: number;
  constructor(msg: string) {
    super(msg);
    this.statusCode = ErrorCode.Conflict;
    Object.setPrototypeOf(this, ConflictError.prototype);
  }
}
