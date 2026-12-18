/* eslint-disable @typescript-eslint/no-explicit-any */
import { AutoMap } from '@automapper/classes';
import { BeforeCreate, Column, DataType, Default, IsUUID, Model, PrimaryKey } from 'sequelize-typescript';
import { v4 as uuidv4 } from 'uuid';

export abstract class BaseModel<T extends Model> extends Model<T> {
  @AutoMap()
  @IsUUID(4)
  @Default(DataType.UUIDV4)
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  id: string;

  @BeforeCreate
  static generateUUID(instance: any) {
    instance.id = uuidv4();
  }
}
