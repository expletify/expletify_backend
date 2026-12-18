import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import jwt from 'jsonwebtoken';
import { ApiError } from '../../types';

/**
 * Middleware to authenticate Super Admin users.
 * Validates JWT token and checks for 'SUPER_ADMIN' role in the payload.
 * The Super Admin is a platform-level administrator that can manage all schools.
 */
export const authenticateSuperAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const error = 'No token provided';
            return res.status(httpStatus.UNAUTHORIZED).json(new ApiError(httpStatus.UNAUTHORIZED, error, [error]));
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET || 'secret';

        const decoded: any = jwt.verify(token, secret);

        if (decoded.role !== 'SCHOOL_SUPER_ADMIN') {
            const error = 'Not authorized as super admin';
            return res.status(httpStatus.FORBIDDEN).json(new ApiError(httpStatus.FORBIDDEN, error, [error]));
        }

        // Attach user context to the request
        (req as any).user = {
            id: decoded.id,
            email: decoded.email,
            name: decoded.name,
            role: 'SCHOOL_SUPER_ADMIN'
        };

        next();
    } catch (err: any) {
        console.error('[SuperAdminAuth] Error:', err.message);
        const error = 'Authentication failed';
        return res.status(httpStatus.UNAUTHORIZED).json(new ApiError(httpStatus.UNAUTHORIZED, error, [error]));
    }
};
