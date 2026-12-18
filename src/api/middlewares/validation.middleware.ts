/* eslint-disable no-unused-vars */
import { ApiError } from '@types';
import { ErrorCode } from '@utils';
import { plainToClass } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { Request, Response, NextFunction } from 'express';

export function validationMiddleware<T>(
  type: new () => T,
  options?: { each?: boolean },
): (req: Request, res: Response, next: NextFunction) => void {
  return (req, res, next) => {
    if (!Array.isArray(req.body) || !options?.each) {
      // Handle single object validation first

      const dto = plainToClass(type, req.body);
      validate(dto as object).then((errors: ValidationError[]) => {
        if (errors.length > 0) {
          const formattedErrors = errors.map((error) => ({
            field: error.property,
            constraints: error.constraints,
          }));
          return res
            .status(400)
            .json(new ApiError(ErrorCode.BadData, 'request validation failed', formattedErrors as unknown[]));
        } else {
          req.body = dto;
          next();
        }
      });
    } else {
      // Handle bulk validation

      const dtos = plainToClass(type, req.body);
      Promise.all(dtos.map((dto) => validate(dto as object))).then((results) => {
        const errors = results.flat();
        if (errors.length > 0) {
          const formattedErrors = errors.map((error) => ({
            field: error.property,
            constraints: error.constraints,
          }));
          return res
            .status(400)
            .json(new ApiError(ErrorCode.BadData, 'request validation failed', formattedErrors as unknown[]));
        } else {
          req.body = dtos;
          next();
        }
      });
    }
  };
}
