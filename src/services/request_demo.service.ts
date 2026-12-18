import { mapper } from '@config';
import { RequestDemo } from '../data/models/request-demo.model';
import { RequestDemoDTO } from '../dtos/request/request-demo-request.dto';
import { RequestDemoResponseDTO } from '../dtos/response/request-demo-response.dto';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';

@injectable()
export class RequestDemoService extends GenericService<RequestDemo, RequestDemoDTO, RequestDemoResponseDTO> {
  constructor() {
    super(
      RequestDemo,
      (dto: RequestDemoDTO) => mapper.map(dto, RequestDemoDTO, RequestDemo),
      (entity: RequestDemo) => mapper.map(entity, RequestDemo, RequestDemoResponseDTO),
      (entities: RequestDemo[]) => mapper.mapArray(entities, RequestDemo, RequestDemoResponseDTO),
      (model: Partial<RequestDemo>) => ({ where: { email: model.email } }),
    );
  }
}
