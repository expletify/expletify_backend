// user-role.model.ts
import { Column, Table, ForeignKey, DataType } from 'sequelize-typescript';
import User from './user.model';
import { Role } from './role.model';
import { AutoMap } from '@automapper/classes';
import { BaseModel } from './audit/base.model';

@Table({
  indexes: [
    {
      fields: ['userID'],
    },
    {
      fields: ['roleID'],
    },
  ],
})
export class UserRole extends BaseModel<UserRole> {
  @AutoMap()
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  userId!: string;

  @AutoMap()
  @ForeignKey(() => Role)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  roleId!: string;
}
