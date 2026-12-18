import { mapper } from '@config';
import SubscriptionFeature from '@data/models/subscription/subscription-feature.model';
import { SubscriptionFeatureRequestDTO } from '@dtos/request';
import { SubscriptionFeatureResponseDTO } from '@dtos/response';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';

@injectable()
export class SubscriptionFeatureService extends GenericService<SubscriptionFeature, SubscriptionFeatureRequestDTO, SubscriptionFeatureResponseDTO> {
  constructor() {
    super(
      SubscriptionFeature,
      (dto: SubscriptionFeatureRequestDTO) => mapper.map(dto, SubscriptionFeatureRequestDTO, SubscriptionFeature), //dtoToEntityMapper
      (entity: SubscriptionFeature) => mapper.map(entity, SubscriptionFeature, SubscriptionFeatureResponseDTO), //entityToDtoMapper
      (entities: SubscriptionFeature[]) => mapper.mapArray(entities, SubscriptionFeature, SubscriptionFeatureResponseDTO), //entityToDtoMapperForArray
      (model: Partial<SubscriptionFeature>) => ({ where: { name: model.featureKey } }), //duplicateSearchCriteria
    );
  }

  override async softDelete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const updateDto = { isDelete: true } as Partial<SubscriptionFeature>; // Mark as deleted using isDelete
    const result = await this.repository.update(id, updateDto);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }
}
