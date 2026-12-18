import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';

class SubscriptionFeatureRequestDTO {

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public subscriptionId!: string;

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public featureKey!: string;


  @AutoMap()
  @IsNotEmpty()
  public featureValue!: number;
}

export { SubscriptionFeatureRequestDTO };
