import { AutoMap } from '@automapper/classes';
import { AuditResponseDTO } from './audit-response.dto';

export class PermissionResponseDTO extends AuditResponseDTO {
  @AutoMap()
  public name!: string;
}
