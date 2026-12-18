import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Form } from './form.model';
import { FormField } from './form-field.model';

@Table({ tableName: 'form_pages', timestamps: true })
export class FormPage extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => Form)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    form_id!: string;

    @BelongsTo(() => Form)
    form!: Form;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    page_number!: number;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    title!: string;

    @HasMany(() => FormField)
    fields!: FormField[];
}
