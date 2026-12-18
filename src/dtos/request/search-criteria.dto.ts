import { IsEnum, IsOptional, IsString, IsNumber, ValidateNested, IsArray, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { MatchOn, Operator, OrderDirection } from '@utils/enum';

class OrderItem {
  @IsString()
  field: string;

  @IsIn([OrderDirection.ASC, OrderDirection.DESC])
  direction: OrderDirection;
}

class SearchCriteria {
  @IsString()
  field: string;

  @IsEnum(Operator)
  operator: Operator;

  @IsEnum(MatchOn)
  matchOn: MatchOn;

  @IsOptional()
  @IsString()
  value: string | number;
}

export class SearchCriteriaRequestDTO {
  @IsArray()
  @ValidateNested({ each: true })
  criteria: SearchCriteria[];

  @IsOptional()
  @IsNumber()
  limit?: number;

  @IsOptional()
  @IsNumber()
  offset?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItem)
  order?: OrderItem[];

}
