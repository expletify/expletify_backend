/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */

import { injectable } from 'tsyringe';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { UnathorizedError } from '@utils';

export interface ITokenService {
  generateToken(payload: string): string;
  verifyToken(token: string): unknown;
  refreshToken(token: string): string;
}

@injectable()
class TokenService implements ITokenService {
  private readonly secretKey: string = process.env.JWT_SECRET;

  generateToken(payload: any): string {
    return jwt.sign(payload, this.secretKey, { expiresIn: '12h' });
  }

  decodeToken(token: string): JwtPayload {
    try {
      const decoded = jwt.verify(token, this.secretKey);
      return decoded as JwtPayload;
    } catch (error) {
      throw new UnathorizedError('Token validation failed. Please request a new token');
    }
  }

  verifyToken(token: string): boolean {
    try {
      const decoded = jwt.verify(token, this.secretKey);
      return decoded ? true : false;
    } catch (error) {
      throw new UnathorizedError('Token validation failed. Please request a new token');
    }
  }

  refreshToken(token: string): string {
    const decoded: any = jwt.verify(token, this.secretKey);
    delete decoded.iat; // Remove issued at time
    delete decoded.exp; // Remove expiration time
    return jwt.sign(decoded, this.secretKey, { expiresIn: '12h' });
  }
}

export { TokenService };
