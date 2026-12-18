import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { SchoolMaster } from './school-master.model';
import { StudentAdmission } from './student-admission.model';

@Table({ tableName: 'document_generation_logs', timestamps: true })
export class DocumentGenerationLog extends Model {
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

    @ForeignKey(() => StudentAdmission)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    student_id!: string;

    @BelongsTo(() => StudentAdmission)
    student!: StudentAdmission;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    document_type!: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    serial_number!: number;
}
