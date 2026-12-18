import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { CertificateTemplate } from './certificate-template.model';

@Table({ tableName: 'certificate_fields', timestamps: true })
export class CertificateField extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => CertificateTemplate)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    template_id!: string;

    @BelongsTo(() => CertificateTemplate)
    template!: CertificateTemplate;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    field_key!: string; // The key in the data object, e.g. 'full_name'

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    field_label!: string; // The label shown in the UI

    @Column({
        type: DataType.ENUM('text', 'number', 'date', 'select', 'photo', 'textarea'),
        allowNull: false,
        defaultValue: 'text'
    })
    field_type!: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
        allowNull: false,
    })
    is_required!: boolean;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    field_options!: string | null; // JSON array string for 'select' type, e.g. '["Option A","Option B"]'

    @Column({
        type: DataType.CHAR(1),
        defaultValue: 'N',
        allowNull: false,
    })
    is_bilingual!: string;
}
