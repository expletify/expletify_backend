import { mapper } from '@config';
import UserSubscription from '@data/models/subscription/user-subscription.model';
import { UserSubscriptionRequestDTO } from '@dtos/request';
import { UserSubscriptionResponseDTO } from '@dtos/response';
import { GenericService } from '@services';
import { nameof } from 'ts-simple-nameof';
import { injectable } from 'tsyringe';

@injectable()
export class UserSubscriptionService extends GenericService<UserSubscription, UserSubscriptionRequestDTO, UserSubscriptionResponseDTO> {
  constructor() {
    super(
      UserSubscription,
      (dto: UserSubscriptionRequestDTO) => mapper.map(dto, UserSubscriptionRequestDTO, UserSubscription), // dtoToEntityMapper
      (entity: UserSubscription) => mapper.map(entity, UserSubscription, UserSubscriptionResponseDTO), // entityToDtoMapper
      (entities: UserSubscription[]) => mapper.mapArray(entities, UserSubscription, UserSubscriptionResponseDTO), // entityToDtoMapperForArray
      // (model: Partial<UserSubscription>) => ({ where: { userId: model.userId } }), // duplicateSearchCriteria
    );
  }

  override async softDelete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const updateDto = { isDelete: true } as Partial<UserSubscription>; // Mark as deleted using isDelete
    const result = await this.repository.update(id, updateDto);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }

  override async getById(id: string): Promise<UserSubscriptionResponseDTO | Error> {
    return super.getById(id, [
      nameof<UserSubscription>((s) => s.subscription),
      nameof<UserSubscription>((s) => s.user),
      nameof<UserSubscription>((s) => s.userSubscriptionPayment),
      nameof<UserSubscription>((s) => s.userSubscriptionLimit)

    ]);
  }

  override async getAll(): Promise<UserSubscriptionResponseDTO[] | Error> {
    return super.getAll([
      nameof<UserSubscription>((s) => s.subscription),
      nameof<UserSubscription>((s) => s.user),
      nameof<UserSubscription>((s) => s.userSubscriptionPayment),
      nameof<UserSubscription>((s) => s.userSubscriptionLimit)
    ]);
  }

  public async activateSubscription(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 1); // Default to 1 month for now

    const updateDto = {
      startDate: startDate,
      endDate: endDate,
      isDelete: false
    } as Partial<UserSubscription>;

    const result = await this.repository.update(id, updateDto);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }
}
