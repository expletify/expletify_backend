import { ErrorCode } from '../enum';
import { ErrorBase } from './error-base';

export class PrerequisiteMissingError extends ErrorBase {
  statusCode: number;
  type: PrerequisiteMissingError;
  constructor(msg: string) {
    super(msg);
    this.type = this;
    this.statusCode = ErrorCode.BadData;
    Object.setPrototypeOf(this, PrerequisiteMissingError.prototype);
  }
}
