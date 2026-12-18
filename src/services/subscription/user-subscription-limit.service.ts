import { mapper } from '@config';
import UserSubscriptionLimit from '@data/models/subscription/user-subscription-limit.model';
import { UserSubscriptionLimitRequestDTO } from '@dtos/request';
import { UserSubscriptionLimitResponseDTO } from '@dtos/response';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';

@injectable()
export class UserSubscriptionLimitService extends GenericService<UserSubscriptionLimit, UserSubscriptionLimitRequestDTO, UserSubscriptionLimitResponseDTO> {
  constructor() {
    super(
      UserSubscriptionLimit,
      (dto: UserSubscriptionLimitRequestDTO) => mapper.map(dto, UserSubscriptionLimitRequestDTO, UserSubscriptionLimit), // dtoToEntityMapper
      (entity: UserSubscriptionLimit) => mapper.map(entity, UserSubscriptionLimit, UserSubscriptionLimitResponseDTO), // entityToDtoMapper
      (entities: UserSubscriptionLimit[]) => mapper.mapArray(entities, UserSubscriptionLimit, UserSubscriptionLimitResponseDTO), // entityToDtoMapperForArray
      (model: Partial<UserSubscriptionLimit>) => ({ where: { userId: model.features } }), // duplicateSearchCriteria
    );
  }

  override async softDelete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const updateDto = { isDelete: true } as Partial<UserSubscriptionLimit>; // Mark as deleted using isDelete
    const result = await this.repository.update(id, updateDto);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }
}
