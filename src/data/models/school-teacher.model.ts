import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { SchoolMaster } from './school-master.model';

@Table({ tableName: 'school_teachers', timestamps: true })
export class SchoolTeacher extends Model {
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

    @Column({ type: DataType.STRING, allowNull: true })
    designation?: string;

    @Column({ type: DataType.STRING, allowNull: true })
    dob?: string;

    @Column({ type: DataType.STRING, allowNull: true })
    mobile_number?: string;

    @Column({ type: DataType.TEXT, allowNull: true })
    address?: string;
}
