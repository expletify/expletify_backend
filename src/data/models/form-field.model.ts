import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { FormPage } from './form-page.model';
import { DocumentField } from './document-field.model';
import { Form } from './form.model';

@Table({ tableName: 'form_fields', timestamps: true })
export class FormField extends Model {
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

    @ForeignKey(() => FormPage)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    form_page_id!: string;

    @BelongsTo(() => FormPage)
    page!: FormPage;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    label!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    ui_selector_id!: string; // e.g., '#fname', 'name="dob"'

    @Column({
        type: DataType.STRING,
        defaultValue: 'text',
    })
    field_type!: string; // text, radio, checkbox, etc.

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    manual_field_key!: string; // e.g., "email", "mobile"

    @ForeignKey(() => DocumentField)
    @Column({
        type: DataType.UUID,
        allowNull: true,
    })
    mapped_document_field_id!: string;

    @BelongsTo(() => DocumentField)
    mapped_document_field!: DocumentField;

    @Column({
        type: DataType.JSON,
        allowNull: true,
        defaultValue: null,
    })
    field_options!: Array<{
        extractedValue: string;
        targetSelector?: string;
        targetValue?: string;
        targetText?: string;
    }> | null;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    date_pattern!: string; // e.g., "DD-MM-YYYY", "YYYY-MM-DD"
}
