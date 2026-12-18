import { ApiError } from '@types';
import {
  BadDataError,
  ConflictError,
  DBError,
  ErrorCode,
  NotFoundError,
  PrerequisiteMissingError,
  UnathorizedError,
} from '@utils';
import { Request, Response, NextFunction } from 'express';

//middleware to handle errors and other parameters from data
const transformResponseMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Store the original res.json method we will override this method
  const originalJson = res.json;
  const isDevEnv = process.env.NODE_ENV === 'development';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  res.json = function (data: any) {
    if (data instanceof ApiError) {
      return originalJson.call(this, data);
    }

    // transform response if its not transformed already
    // console.log('In transformResponse Middleware', data);
    if (
      data instanceof BadDataError ||
      data instanceof ConflictError ||
      data instanceof NotFoundError ||
      data instanceof PrerequisiteMissingError ||
      data instanceof UnathorizedError ||
      data instanceof DBError
    ) {
      const { statusCode, message: errMessage, stack } = data;
      data = new ApiError(statusCode, errMessage, null, isDevEnv ? stack : null);
      res.statusCode = statusCode;
    } else if (data instanceof Error) {
      const errorMessage = isDevEnv ? data.message : 'Something went wrong, please try again after sometime.';
      data = new ApiError(ErrorCode.UnknownError, errorMessage, null, isDevEnv ? data.stack : null);
      res.statusCode = ErrorCode.UnknownError;
    }

    // Call the original res.json method with the transformed data
    return originalJson.call(this, data);
  };

  next();
};

export { transformResponseMiddleware };
