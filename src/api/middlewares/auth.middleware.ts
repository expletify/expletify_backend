/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import passport from 'passport';
import { UserContext } from '@utils/context';
import { ApiError } from '@types';

const routePrefix = '/api/v1'; //todo: get routePrefix from env file
const excludePaths = [
  `/account/sign-in`,
  `/account/sign-up`,
  `/account/forgot-password`,
  `/account/reset-password`,
  `/account/verify-email`,
  `/account/verification-code`,
  `/tests/*`,
  `/data-extractor/*`,
  // All school-form related endpoints (Handled by standalone middleware or logic)
  `/school-forms/*`,
  `/certificate-templates/*`,
  // Super Admin endpoints (Handled by super-admin-auth middleware)
  `/super-admin/*`,
  `/school-teachers/*`,
  `/location/*`,
];

const authenticateUser = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate('jwt', { session: false }, (err: unknown, user: any) => {
    let requestPath = req.path.replace(`${routePrefix}`, '');
    if (!requestPath.startsWith('/')) requestPath = '/' + requestPath;

    const isExcluded = excludePaths.some(path => {
      let matched = false;
      if (path.endsWith('/*')) {
        const basePath = path.slice(0, -2); // Remove /*
        matched = requestPath === basePath || requestPath.startsWith(basePath + '/');
      } else {
        // Simple parameter matching: convert :param to regex [^/]+
        const regexPath = new RegExp(`^${path.replace(/:[^/]+/g, '[^/]+')}$`);
        matched = regexPath.test(requestPath);
      }
      return matched;
    });

    if (isExcluded) {
      console.log(`[AuthMiddleware] EXCLUDING Path: ${requestPath}`);
      return next();
    }

    console.log(`[AuthMiddleware] PROTECTING Path: ${requestPath}, UserFound: ${!!user}`);

    if (err || !user) {
      const error = 'Please authenticate to continue.';
      return res.status(401).send(new ApiError(httpStatus.UNAUTHORIZED, error, [error]));
    }

    req.user = user;
    UserContext.setId(user.id);
    next();
  })(req, res, next);
};

export { authenticateUser };
