import { AutoMap } from '@automapper/classes';
import { BaseDTO } from '../base.dto';
import { UserResponseDTO } from '.';

class AuditResponseDTO extends BaseDTO {
  @AutoMap()
  public isPublic!: boolean;

  @AutoMap()
  public createdBy!: UserResponseDTO;

  @AutoMap()
  public updatedBy!: UserResponseDTO;

  @AutoMap()
  creationAt?: Date;

  @AutoMap()
  updatedOn?: Date;
}

export { AuditResponseDTO };
