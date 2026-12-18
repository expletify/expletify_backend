/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import 'express-async-errors';
import { ApiError } from '@types';

// middleware to handle unhandle errors
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode: number = err.statusCode ? err.statusCode : httpStatus.INTERNAL_SERVER_ERROR;
  const error = new ApiError(statusCode, err.message, null, process.env.NODE_ENV === 'development' ? err.stack : null);
  res.status(statusCode).json(error);
};

export { errorHandler };
