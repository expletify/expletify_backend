import { mapper } from '@config'; // Adjust the import path according to your project structure
import { Permission } from '../data/models/permission.model';
import { GenericService } from '@services';
import { injectable } from 'tsyringe';
import { PermissionRequestDTO } from '@dtos/request/permission-request.dto';
import { PermissionResponseDTO } from '@dtos/response/permission-response.dto';

@injectable()
export class PermissionService extends GenericService<Permission, PermissionRequestDTO, PermissionResponseDTO> {
  constructor() {
    super(
      Permission,
      (dto: PermissionRequestDTO) => mapper.map(dto, PermissionRequestDTO, Permission),
      (entity: Permission) => mapper.map(entity, Permission, PermissionResponseDTO),
      (entities: Permission[]) => mapper.mapArray(entities, Permission, PermissionResponseDTO),
      (model: Partial<Permission>) => ({ where: { name: model.name } }),
    );
  }
}
