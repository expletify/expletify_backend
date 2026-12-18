import { mapper } from '@config';
import { Role } from '@data/models/role.model';
import { RoleRequestDTO } from '@dtos/request';
import { RoleResponseDTO } from '@dtos/response';
import { GenericService } from '@services';
import { nameof } from 'ts-simple-nameof';
import { injectable } from 'tsyringe';

@injectable()
export class RoleService extends GenericService<Role, RoleRequestDTO, RoleResponseDTO> {
  constructor() {
    super(
      Role,
      (dto: RoleRequestDTO) => mapper.map(dto, RoleRequestDTO, Role), // dtoToEntityMapper
      (entity: Role) => mapper.map(entity, Role, RoleResponseDTO), // entityToDtoMapper
      (entities: Role[]) => mapper.mapArray(entities, Role, RoleResponseDTO), // entityToDtoMapperForArray
      (model: Partial<Role>) => ({ where: { name: model.name } }), // duplicateSearchCriteria
    );
  }
  override getById(id: string): Promise<RoleResponseDTO | Error> {
    return super.getById(id, [nameof<Role>((x) => x.permission)]);
  }

  async getDefaultRoles(): Promise<Role[]> {
    try {
      return await this.model.findAll({
        where: {
          isDefault: true, // condition for default roles
        },
      });
    } catch (error) {
      console.error('Error fetching default roles:', error);
      throw new Error('Unable to fetch default roles.');
    }
  }
}
