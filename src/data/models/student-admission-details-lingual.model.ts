import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { StudentAdmission } from './student-admission.model';

@Table({ tableName: 'student_admission_details_lingual', timestamps: true })
export class StudentAdmissionDetailsLingual extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => StudentAdmission)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    student_admission_id!: string;

    @BelongsTo(() => StudentAdmission)
    student_admission!: StudentAdmission;

    @Column({ type: DataType.STRING, allowNull: true }) full_name_marathi!: string;
    @Column({ type: DataType.TEXT, allowNull: true }) permanent_address_marathi!: string;
    @Column({ type: DataType.TEXT, allowNull: true }) local_address_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) mothers_name_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) fathers_name_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) birth_place_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) caste_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) religion_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) mother_tongue_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) last_attended_school_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) parent_occupation_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) dob_words_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) guardian_relation_with_student_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) birth_place_taluka_marathi!: string;
    @Column({ type: DataType.STRING, allowNull: true }) birth_place_district_marathi!: string;

}
