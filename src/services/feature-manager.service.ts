import { mapper } from '@config'; // Assuming you have your mapper configuration here
import { GenericService } from '@services';
import { injectable } from 'tsyringe';
import { FeatureStatus } from '@utils/enum';
import { FeatureManager } from '@data/models/feature-manager.model';
import { FeatureManagerRequestDTO } from '@dtos/request';
import { FeatureManagerResponseDTO } from '@dtos/response';

@injectable()
export class FeatureManagerService extends GenericService<
  FeatureManager,
  FeatureManagerRequestDTO,
  FeatureManagerResponseDTO
> {
  constructor() {
    super(
      FeatureManager,
      (dto: FeatureManagerRequestDTO) => mapper.map(dto, FeatureManagerRequestDTO, FeatureManager),
      (entity: FeatureManager) => mapper.map(entity, FeatureManager, FeatureManagerResponseDTO),
      (entities: FeatureManager[]) => mapper.mapArray(entities, FeatureManager, FeatureManagerResponseDTO),
      (model: Partial<FeatureManager>) => ({
        where: {
          featureKey: model.featureKey,
          status: FeatureStatus.ACTIVE,
        },
      }),
    );
  }
}
