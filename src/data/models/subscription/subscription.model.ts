import { AutoMap } from '@automapper/classes';
import { Column, DataType, HasMany, Table } from 'sequelize-typescript';
import { AuditModel } from '../audit/audit.model';
import UserSubscription from './user-subscription.model';
import SubscriptionFeature from './subscription-feature.model';

@Table
class Subscriptions extends AuditModel<Subscriptions> {

  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  public name!: string;

  @AutoMap()
  @Column({
    type: DataType.NUMBER,
    allowNull: false,
  })
  public priceUsd!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
    get() {
      const rawValue = this.getDataValue('description');
      return rawValue ? JSON.parse(rawValue) : [];
    },
    set(value: string[]) {
      this.setDataValue('description', JSON.stringify(value));
    },
  })
  public description?: string[];

  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  public isActive!: boolean;

  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  public isDelete!: boolean;

  @AutoMap()
  @HasMany(() => UserSubscription)   
  public userSubscriptions!: UserSubscription[];

  @AutoMap()
  @HasMany(() => SubscriptionFeature)   
  public subscriptionFeature!: SubscriptionFeature[];

}

export default Subscriptions;
