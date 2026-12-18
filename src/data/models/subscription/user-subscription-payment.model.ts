import { BelongsTo, Column, DataType, ForeignKey, Table } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import { AuditModel } from '../audit/audit.model';
import UserSubscription from './user-subscription.model';
import User from '../user.model';

@Table
class UserSubscriptionPayment extends AuditModel<UserSubscriptionPayment> {

  @AutoMap()
  @ForeignKey(() => UserSubscription)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public userSubscriptionId!: string;

  @AutoMap()
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  userId!: string;

  @AutoMap()
  @Column({
    type: DataType.NUMBER,
    allowNull: false,
  })
  public amount!: number;

  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  public transactionId!: string;

  @AutoMap()
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  public paymentDate!: Date;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    allowNull: false,
  })
  public status!: PaymentStatus;

  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  public isDelete!: boolean;

  @BelongsTo(() => User)
  public user!: User;

  @BelongsTo(() => UserSubscription)
  public userSubscription!: UserSubscription;
}

export default UserSubscriptionPayment;
