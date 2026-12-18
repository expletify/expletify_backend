import { Response } from 'express';
import { BadDataError, ConflictError, NotFoundError, UnknownError } from '../errors';
import { ErrorCode } from '../enum';
import { ApiError } from '../../types';

export function setCustomResponse(response: Response<unknown, Record<string, unknown>>, result: unknown) {
  try {
    if (
      result instanceof NotFoundError ||
      result instanceof BadDataError ||
      result instanceof ConflictError ||
      result instanceof UnknownError
    ) {
      const { statusCode, message: err } = result;
      const error = new ApiError(statusCode, err, null, '');
      response.status(statusCode).json(error);
    } else if (result instanceof Error) {
      const error = new ApiError(ErrorCode.UnknownError, result.message, null, '');
      response.status(ErrorCode.UnknownError).json(error);
    } else {
      response.status(200).json(result);
    }
  } catch (e) {
    console.log(e);
  }
}
