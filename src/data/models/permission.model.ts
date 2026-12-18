import { Table, Column, DataType, BelongsToMany } from 'sequelize-typescript';
import { AuditModel } from './audit/audit.model';
import { Role } from './role.model';
import { RolePermission } from './role-permission.model';

@Table
export class Permission extends AuditModel<Permission> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  public name!: string;

  @BelongsToMany(() => Role, () => RolePermission)
  public roles!: Role[];
}
