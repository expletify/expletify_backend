/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { RoleType } from '../../utils/enum';

// Middleware accepts an array of allowed roles
export const roleMiddleware = (allowedRoles: RoleType[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token missing' });
    }

    try {
      // Decode the JWT token (use your JWT_SECRET here)
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      // Extract the roles array from the decoded token
      const userRoles = decoded.role; // The roles array in your token

      // Check if user has any of the allowed roles
      const hasRole = userRoles.some((role: any) => allowedRoles.includes(role.name));

      if (!hasRole) {
        return res.status(403).json({ message: 'Access denied: Insufficient Role permissions.' });
      }
      // If the role matches, proceed to the next middleware or route handler
      next();
    } catch (err) {
      return res.status(403).json({ message: 'Invalid or expired token', error: err });
    }
  };
};
