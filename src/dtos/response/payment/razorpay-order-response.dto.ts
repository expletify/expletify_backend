import { AutoMap } from '@automapper/classes';

import { IsNotEmpty } from 'class-validator';

class RazorpayOrderResponseDTO {

  @AutoMap()
  @IsNotEmpty()
  public razorpayOrderId!: string;

  @AutoMap()
  @IsNotEmpty()
  public razorpayKey?: string ;

  @AutoMap()
  public amount!: string | number;

  @AutoMap()
  @IsNotEmpty()
  public receipt?: string;
 
  @AutoMap()
  @IsNotEmpty() 
  public status!: string;

}

export { RazorpayOrderResponseDTO };
