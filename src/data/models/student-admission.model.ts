import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasOne } from 'sequelize-typescript';
import { SchoolMaster } from './school-master.model';
import { StudentAdmissionDetailsLingual } from './student-admission-details-lingual.model';

@Table({ tableName: 'student_admissions', timestamps: true })
export class StudentAdmission extends Model {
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
        type: DataType.INTEGER,
        allowNull: false,
    })
    numeric_id!: number;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    alphanumeric_id!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    full_name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    gender!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    aadhaar_number!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    dob!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    permanent_address!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    pincode!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    mothers_name!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    local_address!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    mobile_number_self!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    mobile_number_guardian!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    religion!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    caste!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    category!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    grade_admission_desired!: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
        allowNull: true,
    })
    declaration_accepted!: boolean;

    @Column({ type: DataType.STRING, allowNull: true }) blood_group?: string;
    @Column({ type: DataType.STRING, allowNull: true }) mother_tongue?: string;
    @Column({ type: DataType.STRING, allowNull: true }) disability?: string;
    @Column({ type: DataType.STRING, allowNull: true }) disability_type?: string;
    @Column({ type: DataType.STRING, allowNull: true }) email_id?: string;
    @Column({ type: DataType.STRING, allowNull: true }) birth_place?: string;
    @Column({ type: DataType.STRING, allowNull: true }) grn?: string;
    @Column({ type: DataType.STRING, allowNull: true }) admission_type?: string;
    @Column({ type: DataType.STRING, allowNull: true }) first_admitted_into?: string;
    @Column({ type: DataType.STRING, allowNull: true }) current_standard?: string;
    @Column({ type: DataType.STRING, allowNull: true }) fees_structure?: string;
    @Column({ type: DataType.STRING, allowNull: true }) student_id?: string;
    @Column({ type: DataType.STRING, allowNull: true }) board_registration_no?: string;
    @Column({ type: DataType.STRING, allowNull: true }) current_division?: string;
    @Column({ type: DataType.STRING, allowNull: true }) current_roll_number?: string;
    @Column({ type: DataType.STRING, allowNull: true }) apar_id?: string;
    @Column({ type: DataType.STRING, allowNull: true }) pen_number?: string;
    @Column({ type: DataType.STRING, allowNull: true }) last_attended_school?: string;
    @Column({ type: DataType.STRING, allowNull: true }) last_school_grade?: string;
    @Column({ type: DataType.STRING, allowNull: true }) fathers_name?: string;
    @Column({ type: DataType.STRING, allowNull: true }) state?: string;
    @Column({ type: DataType.STRING, allowNull: true }) nationality?: string;
    @Column({ type: DataType.STRING, allowNull: true }) admission_date?: string;
    @Column({ type: DataType.STRING, allowNull: true }) student_uid!: string;
    @Column({ type: DataType.STRING, allowNull: true }) parent_occupation!: string;
    @Column({ type: DataType.STRING, allowNull: true }) guardian_relation_with_student!: string;
    @Column({ type: DataType.STRING, allowNull: true }) birth_place_taluka!: string;
    @Column({ type: DataType.STRING, allowNull: true }) birth_place_district!: string;

    @Column({
        type: DataType.CHAR(1),
        defaultValue: 'N',
    })
    is_passedout!: string;

    @Column({
        type: DataType.CHAR(1),
        defaultValue: 'N',
    })
    is_transfered!: string;

    @HasOne(() => StudentAdmissionDetailsLingual)
    lingual_details!: StudentAdmissionDetailsLingual;
}
