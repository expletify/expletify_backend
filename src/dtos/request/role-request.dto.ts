import { AutoMap } from '@automapper/classes';
import { IsArray, IsNotEmpty, IsString } from 'class-validator';
import { AuditRequestDTO } from './audit-request.dto';

export class RoleRequestDTO extends AuditRequestDTO {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public name!: string;

  @AutoMap()
  @IsNotEmpty()
  public isDefault!: boolean;

  @AutoMap()
  @IsNotEmpty()
  @IsArray()
  public permissionIds!: string[];
}
