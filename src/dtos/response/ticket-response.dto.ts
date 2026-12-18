import { AutoMap } from '@automapper/classes';
import { TicketCategory, TicketPriority, TicketStatus } from '@utils';
import { AuditResponseDTO } from './audit-response.dto';

export class TicketResponseDTO extends AuditResponseDTO {
  @AutoMap()
  public userId!: string;

  @AutoMap()
  public assignedToId!: string;

  @AutoMap()
  public subject!: string;

  @AutoMap()
  public description!: string;

  @AutoMap()
  public priority!: TicketPriority;

  @AutoMap()
  public status!: TicketStatus;

  @AutoMap()
  public category!: TicketCategory;

  @AutoMap()
  public comment?: string;

  @AutoMap()
  public closedAt?: Date;
}
