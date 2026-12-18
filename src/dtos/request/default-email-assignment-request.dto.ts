import { AutoMap } from '@automapper/classes';
import { Category } from '@utils/enum/default-email-assign-category.enum';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { Table } from 'sequelize-typescript';
import { AuditRequestDTO } from './audit-request.dto';

@Table
class DefaultEmailAssignmentRequestDto extends AuditRequestDTO {

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public key!: string;

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  public value!: string;

  @AutoMap()
  @IsNotEmpty()
  @IsEnum(Category)
  public category!: Category;

}

export default DefaultEmailAssignmentRequestDto;
