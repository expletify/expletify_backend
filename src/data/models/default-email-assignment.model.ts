import { AutoMap } from '@automapper/classes';
import { AuditModel } from '@data/models/audit/audit.model';
import { Category } from '@utils/enum/default-email-assign-category.enum';
import { Column, DataType, Table } from 'sequelize-typescript';

@Table
class DefaultEmailAssignment extends AuditModel<DefaultEmailAssignment> {

  @AutoMap()
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  public key!: string;

  @AutoMap()
  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  public value!: string;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(Category)),
    allowNull: false,
  })
  public category!: Category;

}

export default DefaultEmailAssignment;
