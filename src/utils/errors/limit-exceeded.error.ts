import { ApiError } from '../../types';
import httpStatus from 'http-status';

export class LimitExceededError extends ApiError {
    constructor(message = 'Limit exceeded') {
        super(httpStatus.PAYMENT_REQUIRED, message, []);
    }
}
