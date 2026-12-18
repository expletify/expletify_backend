import { AutoMap } from '@automapper/classes';
import { AuditModel } from '../audit/audit.model';
import { BelongsTo, Column, DataType, ForeignKey, Table } from 'sequelize-typescript';
import Subscriptions from './subscription.model';

@Table
class SubscriptionFeature extends AuditModel<SubscriptionFeature> {

  @AutoMap()
  @ForeignKey(() => Subscriptions)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public subscriptionId!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  public featureKey!: string;

  @AutoMap()
  @Column({
    type: DataType.NUMBER,
    allowNull: false,
  })
  public featureValue!: number;

  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  public isDelete!: boolean;

  @BelongsTo(() => Subscriptions)   
  public subscription!: Subscriptions;

}

export default SubscriptionFeature;
