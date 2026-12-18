import { mapper } from '@config'; // Assuming you have your mapper configuration here
import { TicketLog } from '../data/models/ticket-log.model';
import { TicketLogRequestDTO } from '../dtos/request/ticket-log-request.dto';
import { TicketLogResponseDTO } from '../dtos/response/ticket-log-response.dto';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';
import { nameof } from 'ts-simple-nameof';

@injectable()
export class TicketLogService extends GenericService<TicketLog, TicketLogRequestDTO, TicketLogResponseDTO> {
  constructor() {
    super(
      TicketLog,
      (dto: TicketLogRequestDTO) => mapper.map(dto, TicketLogRequestDTO, TicketLog),
      (entity: TicketLog) => mapper.map(entity, TicketLog, TicketLogResponseDTO),
      (entities: TicketLog[]) => mapper.mapArray(entities, TicketLog, TicketLogResponseDTO),
    );
  }
  override async getById(id: string): Promise<TicketLogResponseDTO | Error> {
    return super.getById(id, [
      nameof<TicketLog>((t) => t.createdBy),
      nameof<TicketLog>((t) => t.updatedBy),
      nameof<TicketLog>((t) => t.ticket),
    ]);
  }
}
