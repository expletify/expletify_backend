import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';

class PaymentServiceRequestDTO {

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public subscriptionId!: string;

  @AutoMap()
  @IsNotEmpty()
  public userId!: string;

}

export { PaymentServiceRequestDTO };