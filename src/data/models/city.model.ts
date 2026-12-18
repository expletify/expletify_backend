import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { State } from './state.model';

@Table({ tableName: 'cities', timestamps: true })
export class City extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @ForeignKey(() => State)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: 'state_id',
  })
  stateId!: string;

  @BelongsTo(() => State)
  state!: State;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
  })
  name!: string;
}
