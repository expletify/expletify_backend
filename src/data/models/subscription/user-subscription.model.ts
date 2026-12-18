import { BeforeCreate, BelongsTo, Column, DataType, ForeignKey, HasOne, Table } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import { AuditModel } from '../audit/audit.model';
import User from '../user.model';
import Subscriptions from './subscription.model';
import UserSubscriptionLimit from './user-subscription-limit.model';
import UserSubscriptionPayment from './user-subscription-payment.model';

@Table
class UserSubscription extends AuditModel<UserSubscription> {

  @AutoMap()
  @ForeignKey(() => Subscriptions)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public subscriptionId!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  userId!: string;

  @AutoMap()
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  public startDate!: Date;

  @AutoMap()
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  public endDate!: Date;

  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  public isDelete!: boolean;
  
  @BelongsTo(() => User)   
  public user!: User;   

  @BelongsTo(() => Subscriptions)   
  public subscription!: Subscriptions;

  @AutoMap()
  @HasOne(() => UserSubscriptionPayment)   
  public userSubscriptionPayment!: UserSubscriptionPayment;

  @AutoMap()
  @HasOne(() => UserSubscriptionLimit)   
  public userSubscriptionLimit!: UserSubscriptionLimit;

  @BeforeCreate
  static setStartDate(instance: UserSubscription) {

    instance.startDate = instance.createdAt; // Assigning createdAt value to startDate

    const endDate = new Date(instance.startDate);
    endDate.setMonth(endDate.getMonth() + 1);
    instance.endDate = endDate;
  }
}

export default UserSubscription;
