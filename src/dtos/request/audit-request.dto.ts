import { AutoMap } from '@automapper/classes';
import { BaseDTO } from '../base.dto';
import { IsBoolean } from 'class-validator';

class AuditRequestDTO extends BaseDTO {
  @AutoMap()
  @IsBoolean()
  public isPublic!: boolean;
}

export { AuditRequestDTO };
