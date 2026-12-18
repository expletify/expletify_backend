import { AutoMap } from '@automapper/classes';
import { AuditResponseDTO } from './audit-response.dto';
import { FeatureStatus } from '@utils';

export class FeatureManagerResponseDTO extends AuditResponseDTO {
  @AutoMap()
  public featureKey!: string;

  @AutoMap()
  public status!: FeatureStatus;
}
