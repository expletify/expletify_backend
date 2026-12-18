import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Form } from './form.model';

@Table({ tableName: 'domains', timestamps: true })
export class Domain extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    description!: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    is_active!: boolean;

    @HasMany(() => Form)
    forms!: Form[];
}
