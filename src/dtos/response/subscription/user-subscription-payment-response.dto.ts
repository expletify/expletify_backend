import { AutoMap } from '@automapper/classes';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import { IsEnum, IsNotEmpty } from 'class-validator';

class UserSubscriptionPaymentResponseDTO {
  @AutoMap()
  public id!: string;
  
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
  @IsNotEmpty()
  public transactionId!: string;

  @AutoMap()
  @IsNotEmpty()
  public paymentDate!: Date;

  @AutoMap()
  @IsEnum(PaymentStatus)
  public status!: PaymentStatus;
}

export { UserSubscriptionPaymentResponseDTO };
