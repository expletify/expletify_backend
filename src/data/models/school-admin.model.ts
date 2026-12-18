import bcrypt from 'bcryptjs';
import {
    Table,
    Column,
    DataType,
    Model,
    ForeignKey,
    BelongsTo,
    BeforeCreate,
    BeforeUpdate,
} from 'sequelize-typescript';
import { SchoolMaster } from './school-master.model';

@Table({ tableName: 'school_admins', timestamps: true, paranoid: true })
export class SchoolAdmin extends Model {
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
    name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    })
    email!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    password!: string;

    // @BeforeCreate
    // @BeforeUpdate
    // static async hashPassword(admin: SchoolAdmin) {
    //     if (admin.changed('password')) {
    //         const salt = await bcrypt.genSalt(10);
    //         admin.password = await bcrypt.hash(admin.password, salt);
    //     }
    // }
}
