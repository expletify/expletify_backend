export class ErrorBase extends Error {
  static instance(msg: string) {
    return new this(msg);
  }
}
