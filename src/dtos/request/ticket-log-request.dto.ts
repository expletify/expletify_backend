import { AutoMap } from '@automapper/classes';
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { TicketStatus } from '@utils';
import { AuditRequestDTO } from './audit-request.dto';

export class TicketLogRequestDTO extends AuditRequestDTO {
  @AutoMap()
  @IsNotEmpty()
  public ticketId!: string;

  @AutoMap()
  @IsEnum(TicketStatus)
  public status!: TicketStatus;

  @AutoMap()
  @IsOptional()
  public comment?: string;
}
