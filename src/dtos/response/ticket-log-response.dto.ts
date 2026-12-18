import { AutoMap } from '@automapper/classes';
import { TicketStatus } from '@utils';
import { AuditResponseDTO } from './audit-response.dto';

export class TicketLogResponseDTO extends AuditResponseDTO {
  @AutoMap()
  public ticketId!: string;

  @AutoMap()
  public status!: TicketStatus;

  @AutoMap()
  public comment?: string;
}
