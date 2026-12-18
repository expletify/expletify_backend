import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
    tableName: 'transfer_certificates',
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['school_id', 'student_id'],
            name: 'idx_tc_school_student_unique',
        },
        {
            fields: ['school_id'],
            name: 'idx_tc_school_id',
        },
        {
            fields: ['student_id'],
            name: 'idx_tc_student_id',
        },
    ]
})
export class TransferCertificate extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    public id!: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
    })
    public school_id!: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
    })
    public student_id!: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public sl_no?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public tc_number?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public admission_no?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public pen_number?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public aadhaar_number?: string;

    @Column({ type: DataType.STRING(255), allowNull: false })
    public full_name!: string;

    @Column({ type: DataType.STRING(255), allowNull: true })
    public mothers_name?: string;

    @Column({ type: DataType.STRING(255), allowNull: true })
    public fathers_name?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public dob?: string;

    @Column({ type: DataType.STRING(255), allowNull: true })
    public dob_in_words?: string;

    @Column({ type: DataType.STRING(255), allowNull: true })
    public birth_place?: string;

    @Column({ type: DataType.STRING(100), defaultValue: 'Indian', allowNull: true })
    public nationality?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public religion?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public caste?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public admission_date?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public first_admitted_into?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public current_standard?: string;

    @Column({ type: DataType.STRING(255), allowNull: true })
    public exam_taken_result?: string;

    @Column({ type: DataType.TEXT, allowNull: true })
    public subjects_studied?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public promotion_qualified?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public total_working_days?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public days_present?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public conduct?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public application_date?: string;

    @Column({ type: DataType.STRING(100), allowNull: true })
    public issue_date?: string;

    @Column({ type: DataType.TEXT, allowNull: true })
    public reason_for_leaving?: string;

    @Column({ type: DataType.TEXT, allowNull: true })
    public remark?: string;

    @Column({ type: DataType.STRING(255), allowNull: true })
    public generated_by?: string;

    @Column({ type: DataType.TEXT, allowNull: true })
    public pdf_url?: string;
}

export default TransferCertificate;
