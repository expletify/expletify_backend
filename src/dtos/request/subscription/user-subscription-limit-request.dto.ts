import { AutoMap } from '@automapper/classes';
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

// Define the structure for each feature directly in the DTO
class FeatureDTO {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public featureKey!: string;

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public featureValue!: string;
}

class UserSubscriptionLimitRequestDTO {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public userSubscriptionId!: string;

  @AutoMap()
  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FeatureDTO) // Ensure proper transformation and validation of nested objects
  public features!: FeatureDTO[];
}

export { UserSubscriptionLimitRequestDTO, FeatureDTO };
