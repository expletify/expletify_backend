import { Table, Column, ForeignKey, DataType } from 'sequelize-typescript';
import { Role } from './role.model';
import { Permission } from './permission.model';
import { AutoMap } from '@automapper/classes';
import { TimeStampModel } from './audit/timestamp.model';

@Table
export class RolePermission extends TimeStampModel<RolePermission> {
  @AutoMap()
  @ForeignKey(() => Role)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public roleId!: string;

  @AutoMap()
  @ForeignKey(() => Permission)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public permissionId!: string;
}
