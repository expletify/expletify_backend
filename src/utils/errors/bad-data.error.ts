import { ErrorCode } from '../enum';
import { ErrorBase } from './error-base';

export class BadDataError extends ErrorBase {
  statusCode: number;
  constructor(msg: string) {
    super(msg);
    this.statusCode = ErrorCode.BadData;
    Object.setPrototypeOf(this, BadDataError.prototype);
  }
}
