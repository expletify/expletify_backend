import { AutoMap } from '@automapper/classes';
import { AuditModel } from '../audit/audit.model';
import { BelongsTo, Column, DataType, ForeignKey, Table } from 'sequelize-typescript';
import UserSubscription from './user-subscription.model';

@Table
class UserSubscriptionLimit extends AuditModel<UserSubscriptionLimit> {

  @AutoMap()
  @ForeignKey(() => UserSubscription)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public userSubscriptionId!: string;

  @AutoMap()
  @Column({
    type: DataType.TEXT,
    allowNull: false,
    get() {
      const rawValue = this.getDataValue('features');
      return rawValue ? JSON.parse(rawValue) : [];
    },
    set(value: { featureKey: string, featureValue: string }[]) {
      this.setDataValue('features', JSON.stringify(value));
    },
  })
  public features!: { featureKey: string, featureValue: string }[];

  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  public isDelete!: boolean;

  @BelongsTo(() => UserSubscription)
  public userSubscription!: UserSubscription;
}

export default UserSubscriptionLimit;
