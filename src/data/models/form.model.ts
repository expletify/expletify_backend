import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Domain } from './domain.model';
import { FormPage } from './form-page.model';
import { FormRequiredDocument } from './form-required-document.model';
import { FormField } from './form-field.model';

@Table({ tableName: 'forms', timestamps: true })
export class Form extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => Domain)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    domain_id!: string;

    @BelongsTo(() => Domain)
    domain!: Domain;

    @Column({
        type: DataType.STRING,
        allowNull: false,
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

    @HasMany(() => FormPage)
    pages!: FormPage[];

    @HasMany(() => FormRequiredDocument)
    required_documents!: FormRequiredDocument[];

    @HasMany(() => FormField)
    fields!: FormField[];
}
