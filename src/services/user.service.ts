/* eslint-disable no-unused-vars */
import { mapper } from '@config';
import User from '@data/models/user.model';
import { UserRequestDTO } from '@dtos/request';
import { UserResponseDTO } from '@dtos/response';
import { CacheService, EmailService, GenericService } from '@services';
import { nameof } from 'ts-simple-nameof';
import { injectable } from 'tsyringe';
import { RoleService } from '@services/role.service';
import { generateCode, UnknownError } from '@utils';
import { ApiSuccess } from '@types';
import { EMAIL } from '@utils/const';

@injectable()
export class UserService extends GenericService<User, UserRequestDTO, UserResponseDTO> {
  constructor(
    private _roleService: RoleService,
    private _cacheService: CacheService,
    private _emailService: EmailService,
  ) {
    super(
      User,
      (dto: UserRequestDTO) => mapper.map(dto, UserRequestDTO, User),
      (entity: User) => mapper.map(entity, User, UserResponseDTO),
      (entities: User[]) => mapper.mapArray(entities, User, UserResponseDTO),
      (model: Partial<User>) => ({ where: { email: model.email } }),
    );
  }

  async registerUser(user: UserRequestDTO): Promise<ApiSuccess | Error> {
    try {
      const defaultRoles = await this._roleService.getDefaultRoles();
      const roleIds = defaultRoles.map((role) => role.id);
      user.roleIds = roleIds;

      const creationResult = await this.create(user);

      if (creationResult instanceof Error) {
        return creationResult;
      }

      const emailVerificationCode = generateCode();
      const cacheKey = `emailVerificationCode:${user.email}`;

      await this._cacheService.set(cacheKey, emailVerificationCode, 300);

      await this._emailService.sendEmail<UserResponseDTO & { emailVerificationCode: number }>({
        to: user.email,
        subject: EMAIL.SUBJECTS.WELCOME_EMAIL,
        templateName: EMAIL.TEMPLATES.WELCOME_EMAIL,
        templateData: { ...creationResult, emailVerificationCode },
      });

      return ApiSuccess.instance('Success: User registration successful.');
    } catch (error) {
      console.error('Error during user registration:', error);
      return new UnknownError();
    }
  }

  async registerBulkUser(
    users: UserRequestDTO[],
  ): Promise<{ createdRecords: number; existingRecords: UserResponseDTO[] } | Error> {
    try {
      const defaultRoles = await this._roleService.getDefaultRoles();
      const roleIds = defaultRoles.map((role) => role.id);
      const usersWithRoles = users.map((user) => ({ ...user, roleIds }));

      const createResult = await this.createBulk(usersWithRoles);
      if (createResult instanceof Error) {
        return createResult;
      }

      const { createdRecords, existingRecords } = createResult;

      for (const user of usersWithRoles) {
        if (existingRecords.some((existing) => existing.email === user.email)) {
          continue;
        }

        const emailVerificationCode = generateCode();
        const cacheKey = `emailVerificationCode:${user.email}`;

        await this._cacheService.set(cacheKey, emailVerificationCode, 300);

        await this._emailService.sendEmail<UserResponseDTO & { emailVerificationCode: number }>({
          to: user.email,
          subject: EMAIL.SUBJECTS.WELCOME_EMAIL,
          templateName: EMAIL.TEMPLATES.WELCOME_EMAIL,
          templateData: { ...user, emailVerificationCode },
        });
      }

      return {
        createdRecords: createdRecords,
        existingRecords,
      };
    } catch (error) {
      console.error('Error during bulk user registration:', error);
      return new UnknownError();
    }
  }

  override async getById(id: string): Promise<UserResponseDTO | Error> {
    return super.getById(id, [nameof<User>((x) => x.userRole)]);
  }
}
