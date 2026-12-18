import { AutoMap } from '@automapper/classes';
import { AuditResponseDTO } from './audit-response.dto';
import { PermissionResponseDTO } from './permission-response.dto';

export class RoleResponseDTO extends AuditResponseDTO {
  @AutoMap()
  public name!: string;

  @AutoMap()
  public isDefault!: boolean;

  @AutoMap()
  public permission!: PermissionResponseDTO[];
}
