import { AutoMap } from '@automapper/classes';
import { SubscriptionFeatureResponseDTO } from './subscription-feature-response.dto';

class SubscriptionResponseDTO{
  @AutoMap()
  public id!: string;

  @AutoMap()
  public name!: string;

  @AutoMap()
  public priceUsd!: number;

  @AutoMap()
  public description?: string[];

  @AutoMap()
  subscriptionFeature?: SubscriptionFeatureResponseDTO[];

  @AutoMap()
  public isActive!: boolean;
  
  @AutoMap()
  public createdAt!: Date;

  @AutoMap()
  public updatedAt!: Date;
}

export { SubscriptionResponseDTO };
