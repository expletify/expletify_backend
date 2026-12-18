export class Result<V, E> {
  public isSuccess: boolean;
  public isFailure: boolean;
  private resultError: E;
  private resultValue: V;

  private constructor(isSuccess: boolean, resultValue: V, resultError: E) {
    if (isSuccess && resultError) {
      throw new Error('Successful result must not contain an error');
    } else if (!isSuccess && resultValue) {
      throw new Error('Unsuccessful error must not contain a value');
    }

    this.isSuccess = isSuccess;
    this.isFailure = !isSuccess;
    this.resultValue = resultValue;
    this.resultError = resultError;
  }

  public static ok<V>(valueToSet: V): Result<V, undefined> {
    return new Result(true, valueToSet, undefined);
  }

  public static fail<E>(errorData: E): Result<undefined, E> {
    return new Result(false, undefined, errorData);
  }

  get error(): E {
    if (this.isSuccess) {
      throw new Error('Successful result does not contain an error');
    }

    return this.resultError!;
  }

  get value(): V {
    if (this.isFailure) {
      throw new Error('Unsuccessful result does not contain a value');
    }

    return this.resultValue!;
  }

  public result() {
    return (this.isSuccess ? this.resultValue : this.resultError)!;
  }
}
