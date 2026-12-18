import { ErrorBase } from './error-base';

export class DBError extends ErrorBase {
  statusCode: number;
  constructor(msg: string, statusCode?: number) {
    super(msg);
    this.statusCode = statusCode ?? 500;
    Object.setPrototypeOf(this, DBError.prototype);
  }
}
