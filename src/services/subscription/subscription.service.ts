import { mapper } from '@config';
import Subscriptions from '@data/models/subscription/subscription.model';
import { SubscriptionRequestDTO } from '@dtos/request/subscription/subscription-request.dto';
import { SubscriptionResponseDTO } from '@dtos/response/subscription/subscription-response.dto';
import { GenericService } from '@services';
import { nameof } from 'ts-simple-nameof';
import { injectable } from 'tsyringe';

@injectable()
export class SubscriptionService extends GenericService<Subscriptions, SubscriptionRequestDTO, SubscriptionResponseDTO> {
  constructor() {
    super(
      Subscriptions,
      (dto: SubscriptionRequestDTO) => mapper.map(dto, SubscriptionRequestDTO, Subscriptions), //dtoToEntityMapper
      (entity: Subscriptions) => mapper.map(entity, Subscriptions, SubscriptionResponseDTO), //entityToDtoMapper
      (entities: Subscriptions[]) => mapper.mapArray(entities, Subscriptions, SubscriptionResponseDTO), //entityToDtoMapperForArray
      (model: Partial<Subscriptions>) => ({ where: { name: model.name } }), //duplicateSearchCriteria
    );
  }

  override async softDelete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const updateDto = { isDelete: true } as Partial<Subscriptions>; // Mark as deleted using isDelete
    const result = await this.repository.update(id, updateDto);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }

  override async getById(id: string): Promise<SubscriptionResponseDTO | Error> {
    return super.getById(id, [nameof<Subscriptions>((s) => s.subscriptionFeature)]);
  }

  override async getAll(): Promise<SubscriptionResponseDTO[] | Error> {
    return await super.getAll([nameof<Subscriptions>((s) => s.subscriptionFeature)]);
  }

}