import { ErrorCode } from '../enum';
import { ErrorBase } from './error-base';

export class NotFoundError extends ErrorBase {
  statusCode: number;
  type: NotFoundError;
  constructor(msg: string) {
    super(msg);
    this.type = this;
    this.statusCode = ErrorCode.NotFound;
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}
