import { AutoMap } from '@automapper/classes';
import {  IsNotEmpty } from 'class-validator';

class RazorpayPaymentRequestDTO {
 
  @AutoMap()
  @IsNotEmpty()
  public razorpayOrderId!: string;
  
  @AutoMap()
  @IsNotEmpty()
  public razorpaykey!: string | undefined;
  
  @AutoMap()
  @IsNotEmpty()
  public amount!: string | number;

  @AutoMap()
  @IsNotEmpty()
  public currency!: string;

  @AutoMap()
  @IsNotEmpty()
  public name!: string;
 
  @AutoMap()
  @IsNotEmpty()
  public description!: string;

  @AutoMap()
  @IsNotEmpty()
  public receipt?: string;

}

export { RazorpayPaymentRequestDTO };
