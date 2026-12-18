import { UserResponseDTO } from '@dtos/response';
import { PrerequisiteMissingError } from '../../utils/errors';
import httpContext from 'express-http-context';

class UserContext {
  static seUser(user: UserResponseDTO): void {
    httpContext.set('user', user);
  }

  static get user(): UserResponseDTO {
    const user = httpContext.get('user');

    if (!user) {
      throw new PrerequisiteMissingError('No user property found on http context');
    }

    return user;
  }

  static setId(userId: string): void {
    httpContext.set('user.id', userId);
  }

  static get userId(): string | undefined {
    const userId = httpContext.get('user.id');

    return userId;
  }

  static setRole(role: string): void {
    httpContext.set('user.role', role);
  }

  static get role(): string | undefined {
    const role = httpContext.get('user.role');
    if (!role) {
      throw new PrerequisiteMissingError('No role property found on http context');
    }
    return role;
  }
}

export { UserContext };
