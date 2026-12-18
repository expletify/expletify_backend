import { AutoMap } from '@automapper/classes';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { AuditRequestDTO } from './audit-request.dto';
import { FeatureStatus } from '@utils';

export class FeatureManagerRequestDTO extends AuditRequestDTO {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public featureKey!: string;

  @AutoMap()
  @IsEnum(FeatureStatus)
  public status!: FeatureStatus;
}
