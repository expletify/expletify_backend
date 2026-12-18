import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { SchoolMaster } from './school-master.model';

@Table({ tableName: 'student_id_card_details', timestamps: true })
export class StudentIdCardDetails extends Model {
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
    full_name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    dob!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    detailed_address!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    blood_group!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    father_contact_number!: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    mother_contact_number!: string;
}
