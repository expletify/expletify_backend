import { AutoMap } from '@automapper/classes';

// Define the structure for each feature in the response
class FeatureResponseDTO {
  @AutoMap()
  public featureKey!: string;

  @AutoMap()
  public featureValue!: string;
}

class UserSubscriptionLimitResponseDTO {

  @AutoMap()
  public id!: string;
  
  @AutoMap()
  public userSubscriptionId!: string;

  @AutoMap()
  public features!: FeatureResponseDTO[];
}

export { UserSubscriptionLimitResponseDTO, FeatureResponseDTO };
