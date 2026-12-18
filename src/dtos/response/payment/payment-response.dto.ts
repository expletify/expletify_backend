import { AutoMap } from '@automapper/classes';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import {  IsNotEmpty,IsEnum,IsBoolean, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

import { RazorpayPaymentRequestDTO} from '@dtos/request';

class PaymentServiceResponseDTO {

  @AutoMap()
  @IsNotEmpty()
  public userId!: string;

  @AutoMap()
  @IsNotEmpty()
  public userSubscriptionId!: string;
 
  @AutoMap()
  @IsEnum(PaymentStatus)
  public status!: PaymentStatus;
  
  @AutoMap()
  @IsBoolean()
  public isFree!: boolean;

   @AutoMap()
    @IsNotEmpty()
    @ValidateNested({ each: true })
    @Type(() => RazorpayPaymentRequestDTO) // Ensure proper transformation and validation of nested objects
    public options?: RazorpayPaymentRequestDTO;


}

export { PaymentServiceResponseDTO };
