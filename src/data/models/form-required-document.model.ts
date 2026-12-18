import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Form } from './form.model';
import { DocumentType } from './document-type.model';

@Table({ tableName: 'form_required_documents', timestamps: true })
export class FormRequiredDocument extends Model {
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

    @ForeignKey(() => DocumentType)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    document_type_id!: string;

    @BelongsTo(() => DocumentType)
    document_type!: DocumentType;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    is_mandatory!: boolean;
}
