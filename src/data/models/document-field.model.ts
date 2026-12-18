import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { DocumentType } from './document-type.model';

@Table({ tableName: 'document_fields', timestamps: true })
export class DocumentField extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => DocumentType)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    document_type_id!: string;

    @BelongsTo(() => DocumentType)
    document_type!: DocumentType;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    field_key!: string; // e.g., 'aadhaarnumber'

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    description!: string;

    @Column({
        type: DataType.STRING,
        defaultValue: 'STRING',
    })
    data_type!: string; // STRING, NUMBER, DATE

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
    })
    is_required!: boolean;
}
