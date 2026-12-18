import { AutoMap } from "@automapper/classes";

class SubscriptionFeatureResponseDTO {

    @AutoMap()
    public id!: string;

    @AutoMap()
    public subscriptionId!: string;
  
    @AutoMap()
    public featureKey!: string;
  
    @AutoMap()
    public featureValue!: number;
}

export { SubscriptionFeatureResponseDTO };
