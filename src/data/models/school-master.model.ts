import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { StudentIdCardDetails } from './student-id-card-details.model';
import { StudentAdmission } from './student-admission.model';
import { SchoolAdmin } from './school-admin.model';

@Table({ tableName: 'school_master', timestamps: true })
export class SchoolMaster extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    logo_image_name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    school_code!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    contact_number!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    other_details!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: true,
    })
    address!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: 'english',
    })
    school_language!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    trust_name!: string;


    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    registration_number!: string;


    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    school_email!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    cbsc_affiliation_number!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    udise_number!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    principle_name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    school_code_org!: string;

    @Column({
        type: DataType.JSON,
        allowNull: true,
    })
    document_generation_limits!: any;

    @HasMany(() => StudentIdCardDetails)
    student_details!: StudentIdCardDetails[];

    @HasMany(() => StudentAdmission)
    student_admissions!: StudentAdmission[];

    @HasMany(() => SchoolAdmin)
    school_admins!: SchoolAdmin[];
}
