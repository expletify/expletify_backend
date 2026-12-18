/* eslint-disable @typescript-eslint/no-explicit-any */
import { BeforeSave, BeforeValidate, BelongsTo, Column, DataType, ForeignKey, Model } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import User from '../user.model';
import { TimeStampModel } from './timestamp.model';
import { UserContext } from '../../../utils/context';

export abstract class AuditModel<T extends Model> extends TimeStampModel<T> {
  @AutoMap()
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
    field: 'isPublic',
  })
  public isPublic!: boolean;

  @AutoMap()
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'createdById',
  })
  public createdById!: string;

  @AutoMap()
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'updatedById',
  })
  public updatedById!: string;

  @AutoMap()
  @BelongsTo(() => User, 'createdById')
  public createdBy!: User;

  @AutoMap()
  @BelongsTo(() => User, 'updatedById')
  public updatedBy!: User;

  @BeforeValidate
  static setCreateAndUpdateByDefaultValue(instance: any) {
    //set this values to make sequelize validate happy as audit fields are mandatory
    if (!instance.createdById) {
      instance.createdById = UserContext.userId;
    }
    if (!instance.updatedById) {
      instance.updatedById = UserContext.userId;
    }
  }

  @BeforeSave
  static setUpdatedByUserId(instance: any) {
    if (instance.newRecord) {
      if (!instance.createdById) instance.createdById = UserContext.userId;
    } else {
      if (!instance.updatedById) instance.updatedById = UserContext.userId;
    }
  }
}
