import { mapper } from '@config';
import UserSubscriptionPayment from '@data/models/subscription/user-subscription-payment.model';
import { UserSubscriptionPaymentRequestDTO } from '@dtos/request';
import { UserSubscriptionPaymentResponseDTO } from '@dtos/response';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';

@injectable()
export class UserSubscriptionPaymentService extends GenericService<UserSubscriptionPayment, UserSubscriptionPaymentRequestDTO, UserSubscriptionPaymentResponseDTO> {
  constructor() {
    super(
      UserSubscriptionPayment,
      (dto: UserSubscriptionPaymentRequestDTO) => mapper.map(dto, UserSubscriptionPaymentRequestDTO, UserSubscriptionPayment), //dtoToEntityMapper
      (entity: UserSubscriptionPayment) => mapper.map(entity, UserSubscriptionPayment, UserSubscriptionPaymentResponseDTO), //entityToDtoMapper
      (entities: UserSubscriptionPayment[]) => mapper.mapArray(entities, UserSubscriptionPayment, UserSubscriptionPaymentResponseDTO), //entityToDtoMapperForArray
      //(model: Partial<UserSubscriptionPayment>) => ({ where: { userId: model.userId } }), //duplicateSearchCriteria
    );
  }

  override async softDelete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const updateDto = { isDelete: true } as Partial<UserSubscriptionPayment>; // Mark as deleted using isDelete
    const result = await this.repository.update(id, updateDto);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }

  public async updatePaymentStatus(id: string, updateData: Partial<UserSubscriptionPayment>): Promise<UserSubscriptionPaymentResponseDTO | Error> {
    this.validateIdForOperation(id);
    const result = await this.repository.update(id, updateData);
    console.log("Update Result" + result);
    console.log(result.isFailure);
    if (result.isFailure) {
      return result.error!;
    }
    return mapper.map(result.value!, UserSubscriptionPayment, UserSubscriptionPaymentResponseDTO);
  }
}
