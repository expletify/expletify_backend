import { AutoMap } from '@automapper/classes';
import { BelongsTo, Column, DataType, ForeignKey, Table } from 'sequelize-typescript';
import { AuditModel } from './audit/audit.model';
import User from './user.model';

@Table
export class UserDocumentScan extends AuditModel<UserDocumentScan> {
    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    userId!: string;

    @AutoMap()
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    documentType!: string;

    @AutoMap()
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    status!: string; // SUCCESS, FAILED

    @AutoMap()
    @Column({
        type: DataType.JSON,
        allowNull: true,
    })
    metadata?: any;

    @BelongsTo(() => User)
    user!: User;
}
