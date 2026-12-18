/* eslint-disable @typescript-eslint/no-explicit-any */
import { BeforeCreate, BeforeUpdate, CreatedAt, Model, UpdatedAt } from 'sequelize-typescript';
import { BaseModel } from './base.model';
import moment from 'moment';

export abstract class TimeStampModel<T extends Model> extends BaseModel<T> {
  @CreatedAt
  createdAt: Date;

  @UpdatedAt
  updatedOn: Date;

  @BeforeCreate
  static setCreatedAtUTC(instance: any) {
    instance.createdAt = moment.utc().format();
  }

  @BeforeUpdate
  static setUpdatedAtUTC(instance: any) {
    instance.updatedAt = moment.utc().format();
  }
}
