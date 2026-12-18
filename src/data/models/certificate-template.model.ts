import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { SchoolMaster } from './school-master.model';
import { CertificateField } from './certificate-field.model';

@Table({ tableName: 'certificate_templates', timestamps: true })
export class CertificateTemplate extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => SchoolMaster)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    school_id!: string;

    @BelongsTo(() => SchoolMaster)
    school!: SchoolMaster;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    template_type!: string; // e.g. 'bonafide', 'leaving', 'idcard'

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    template_name!: string;

    @Column({
        type: DataType.TEXT('long'),
        allowNull: false,
    })
    html_content!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: 'A4'
    })
    page_size!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    margin!: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
        allowNull: false,
    })
    is_active!: boolean;

    @HasMany(() => CertificateField)
    fields!: CertificateField[];
}
