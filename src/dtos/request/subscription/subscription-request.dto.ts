import { AutoMap } from '@automapper/classes';
import { IsArray, IsNotEmpty, IsString } from 'class-validator';

class SubscriptionRequestDTO {
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public name!: string;

  @AutoMap()
  @IsNotEmpty()
  public priceUsd!: number;

  @AutoMap()
  @IsArray()
  public description?: string[];

  @AutoMap()
  public isActive!: boolean;
}

export { SubscriptionRequestDTO };
