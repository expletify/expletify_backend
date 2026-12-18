import { Table, Column, DataType } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import { AuditModel } from './audit/audit.model';
import { FeatureStatus } from '@utils';

@Table
export class FeatureManager extends AuditModel<FeatureManager> {
  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  public featureKey!: string;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(FeatureStatus)),
    allowNull: false,
  })
  public status!: FeatureStatus;
}
