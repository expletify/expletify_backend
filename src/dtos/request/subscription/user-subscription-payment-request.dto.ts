import { AutoMap } from '@automapper/classes';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import { IsEnum, IsNotEmpty } from 'class-validator';

class UserSubscriptionPaymentRequestDTO {

  @AutoMap()
  @IsNotEmpty()
  public userSubscriptionId!: string;

  @AutoMap()
  @IsNotEmpty()
  public userId!: string;

  @AutoMap()
  @IsNotEmpty()
  public amount!: number;

  @AutoMap()
  public transactionId!: string;

  @AutoMap()
  public paymentDate!: Date;

  @AutoMap()
  @IsEnum(PaymentStatus)
  public status!: PaymentStatus;

  @AutoMap()
  public createdById?: string;

  @AutoMap()
  public updatedById?: string;
}

export { UserSubscriptionPaymentRequestDTO };
