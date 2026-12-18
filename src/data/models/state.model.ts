import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { City } from './city.model';

@Table({ tableName: 'states', timestamps: true })
export class State extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
    unique: true,
  })
  name!: string;

  @Column({
    type: DataType.STRING(10),
    allowNull: true,
  })
  code?: string;

  @HasMany(() => City)
  cities!: City[];
}
