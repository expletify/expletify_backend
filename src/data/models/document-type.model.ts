import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { DocumentField } from './document-field.model';

@Table({ tableName: 'document_types', timestamps: true })
export class DocumentType extends Model {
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
    key!: string; // e.g., 'aadhaar', 'pan'

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name!: string; // e.g., 'Aadhaar Card'

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: 'gemini-2.0-flash'
    })
    model_name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    description!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    system_instruction!: string;

    @HasMany(() => DocumentField)
    fields!: DocumentField[];
}
