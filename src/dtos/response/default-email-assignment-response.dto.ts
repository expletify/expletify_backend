import { AutoMap } from '@automapper/classes';
import { Category } from '@utils/enum/default-email-assign-category.enum';
import { Table } from 'sequelize-typescript';
import { AuditResponseDTO } from './audit-response.dto';

@Table
class DefaultEmailAssignmentResponseDto extends AuditResponseDTO {

  @AutoMap()
  public key!: string;

  @AutoMap()
  public value!: string;

  @AutoMap()
  public category!: Category;

}

export default DefaultEmailAssignmentResponseDto;
