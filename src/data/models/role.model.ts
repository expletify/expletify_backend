import { BelongsToMany, Column, DataType, Table } from 'sequelize-typescript';
import User from './user.model';
import { UserRole } from './user-role.model';
import { AutoMap } from '@automapper/classes';
import { Permission } from './permission.model';
import { RolePermission } from './role-permission.model';
import { AuditModel } from './audit/audit.model';

@Table
export class Role extends AuditModel<Role> {
  @AutoMap()
  @Column({
    allowNull: false,
    unique: true,
  })
  name!: string;

  @AutoMap()
  @Column({
    allowNull: false,
  })
  isDefault!: boolean;

  @AutoMap()
  @BelongsToMany(() => User, () => UserRole)
  users!: User[];

  @AutoMap()
  @Column({ type: DataType.VIRTUAL })
  permissionIds!: string[];

  @AutoMap()
  @BelongsToMany(() => Permission, () => RolePermission)
  permission?: Permission[];
}
