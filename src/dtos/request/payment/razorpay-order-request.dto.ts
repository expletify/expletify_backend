import { AutoMap } from '@automapper/classes';
import {  IsNotEmpty } from 'class-validator';

class RazorpayOrderRequestDTO {

  @AutoMap()
  @IsNotEmpty()
  public amount!: number;

  @AutoMap()
  @IsNotEmpty()
  public currency!: string;
 
  @AutoMap()
  @IsNotEmpty()
  public receipt!: string;


}

export { RazorpayOrderRequestDTO };
