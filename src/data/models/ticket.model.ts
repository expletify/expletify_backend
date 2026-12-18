import { Table, Column, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import { AuditModel } from './audit/audit.model'; // Assuming you're extending AuditModel
import User from './user.model';
import { TicketCategory, TicketPriority, TicketStatus } from '@utils';
import { TicketLog } from './ticket-log.model';

@Table
export class Ticket extends AuditModel<Ticket> {
  @AutoMap()
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public userId!: string;

  @AutoMap()
  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  public assignedToId!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  public subject!: string;

  @AutoMap()
  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  public description!: string;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(TicketPriority)),
    allowNull: false,
  })
  public priority!: TicketPriority;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(TicketStatus)),
    allowNull: false,
  })
  public status!: TicketStatus;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(TicketCategory)),
    allowNull: false,
  })
  public category!: TicketCategory;

  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  public comment!: string;

  @AutoMap()
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  public closedAt?: Date;

  @BelongsTo(() => User)
  public user!: User;

  @HasMany(() => TicketLog)
  public statusLog!: TicketLog[];
}
