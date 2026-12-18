import { AutoMap } from '@automapper/classes';
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { TicketCategory, TicketPriority, TicketStatus } from '@utils';
import { AuditRequestDTO } from './audit-request.dto';

export class TicketRequestDTO extends AuditRequestDTO {
  @AutoMap()
  @IsNotEmpty()
  public userId!: string;

  @AutoMap()
  @IsOptional()
  public assignedToId!: string;

  @AutoMap()
  @IsNotEmpty()
  public subject!: string;

  @AutoMap()
  @IsNotEmpty()
  public description!: string;

  @AutoMap()
  @IsEnum(TicketPriority)
  public priority!: TicketPriority;

  @AutoMap()
  @IsEnum(TicketStatus)
  public status!: TicketStatus;

  @AutoMap()
  @IsEnum(TicketCategory)
  public category!: TicketCategory;

  @AutoMap()
  @IsOptional()
  public comment?: string;

  @AutoMap()
  @IsOptional()
  public closedAt?: Date;
}
