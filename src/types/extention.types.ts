/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-namespace */

import { UserResponseDTO } from '@dtos/response';

declare global {
  namespace Express {
    interface User extends UserResponseDTO {}

    interface Request {
      user?: User;
    }
  }
}
