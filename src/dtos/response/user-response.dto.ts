import { AutoMap } from '@automapper/classes';
import { Gender } from '@utils';
import { RoleResponseDTO } from '.';

class UserResponseDTO {
  @AutoMap()
  id: string;

  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  gender?: Gender;

  @AutoMap()
  dateOfBirth?: Date;

  @AutoMap()
  email: string;

  @AutoMap()
  mobile: string;

  @AutoMap()
  company?: string;

  @AutoMap()
  companyRole?: string;

  @AutoMap()
  state?: string;

  @AutoMap()
  city?: string;

  @AutoMap()
  pincode?: string;

  @AutoMap()
  accountType?: string;

  @AutoMap()
  role?: RoleResponseDTO[];
}

export { UserResponseDTO };
