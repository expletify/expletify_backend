import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from 'class-validator';

class UserSubscriptionRequestDTO {

  @AutoMap()
  @IsNotEmpty()
  public subscriptionId!: string;

  @AutoMap()
  @IsNotEmpty()
  public userId!: string;

  @AutoMap()
  public startDate!: Date;


  @AutoMap()
  public endDate!: Date;

}

export { UserSubscriptionRequestDTO };
