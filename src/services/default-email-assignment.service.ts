import { mapper } from '@config';
import DefaultEmailAssignment from '@data/models/default-email-assignment.model';
import DefaultEmailAssignmentRequestDto from '@dtos/request/default-email-assignment-request.dto';
import DefaultEmailAssignmentResponseDto from '@dtos/response/default-email-assignment-response.dto';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';

@injectable()
export class DefaultEmailAssignmentService extends GenericService<DefaultEmailAssignment, DefaultEmailAssignmentRequestDto, DefaultEmailAssignmentResponseDto> {
  constructor() {
    super(
      DefaultEmailAssignment,
      (dto: DefaultEmailAssignmentRequestDto) => mapper.map(dto, DefaultEmailAssignmentRequestDto, DefaultEmailAssignment), //dtoToEntityMapper
      (entity: DefaultEmailAssignment) => mapper.map(entity, DefaultEmailAssignment, DefaultEmailAssignmentResponseDto), //entityToDtoMapper
      (entities: DefaultEmailAssignment[]) => mapper.mapArray(entities, DefaultEmailAssignment, DefaultEmailAssignmentResponseDto), //entityToDtoMapperForArray
      (model: Partial<DefaultEmailAssignment>) => ({ where: { name: model.key } }), //duplicateSearchCriteria
    );
  }
}