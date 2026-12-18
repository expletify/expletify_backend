import { Table, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import { AuditModel } from './audit/audit.model'; // Assuming you're extending AuditModel
import { Ticket } from './ticket.model'; // Import the Ticket model
import { TicketStatus } from '@utils';

@Table
export class TicketLog extends AuditModel<TicketLog> {
  @AutoMap()
  @ForeignKey(() => Ticket)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  public ticketId!: string;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(TicketStatus)),
    allowNull: false,
  })
  public status!: TicketStatus;

  @AutoMap()
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  public comment!: string;

  @BelongsTo(() => Ticket)
  public ticket!: Ticket;
}
