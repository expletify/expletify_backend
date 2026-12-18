import { AutoMap } from '@automapper/classes';
import { SubscriptionResponseDTO } from './subscription-response.dto';
import { UserResponseDTO } from '../user-response.dto';
import { UserSubscriptionPaymentResponseDTO } from './user-subscription-payment-response.dto';
import { UserSubscriptionLimitResponseDTO } from './user-subscription-Limit-response.dto';

class UserSubscriptionResponseDTO {

  @AutoMap()
  public id!: string;
  
  @AutoMap()
  public subscriptionId!: string;

  @AutoMap()
  public userId!: string;

  @AutoMap()
  public user?: UserResponseDTO;

  @AutoMap()
  public subscription?: SubscriptionResponseDTO;

  @AutoMap()
  public userSubscriptionPayment?: UserSubscriptionPaymentResponseDTO;

  @AutoMap()
  public userSubscriptionLimit?: UserSubscriptionLimitResponseDTO;

  @AutoMap()
  public startDate!: Date;

  @AutoMap()
  public endDate!: Date;
}

export { UserSubscriptionResponseDTO };
