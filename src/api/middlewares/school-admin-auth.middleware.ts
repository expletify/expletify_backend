import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import jwt from 'jsonwebtoken';
import { SchoolAdmin } from '../../data/models/school-admin.model';
import { ApiError } from '../../types';

export const authenticateSchoolAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const error = 'No token provided';
            return res.status(httpStatus.UNAUTHORIZED).json(new ApiError(httpStatus.UNAUTHORIZED, error, [error]));
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET || 'secret';
        
        const decoded: any = jwt.verify(token, secret);

        if (decoded.role !== 'SCHOOL_ADMIN') {
            const error = 'Not authorized as school admin';
            return res.status(httpStatus.FORBIDDEN).json(new ApiError(httpStatus.FORBIDDEN, error, [error]));
        }

        const admin = await SchoolAdmin.findByPk(decoded.id);
        if (!admin) {
            const error = 'Admin account not found';
            return res.status(httpStatus.UNAUTHORIZED).json(new ApiError(httpStatus.UNAUTHORIZED, error, [error]));
        }

        // Attach a custom user object to the request
        (req as any).user = {
            id: admin.id,
            email: admin.email,
            name: admin.name,
            schoolId: admin.school_id,
            role: 'SCHOOL_ADMIN'
        };

        next();
    } catch (err: any) {
        console.error('[SchoolAdminAuth] Error:', err.message);
        const error = 'Authentication failed';
        return res.status(httpStatus.UNAUTHORIZED).json(new ApiError(httpStatus.UNAUTHORIZED, error, [error]));
    }
};
