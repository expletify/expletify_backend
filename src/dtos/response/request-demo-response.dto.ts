import { AutoMap } from '@automapper/classes';

class RequestDemoResponseDTO {
  @AutoMap()
  id: string;

  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  email: string;

  @AutoMap()
  company: string;

  @AutoMap()
  companySize: number;

  @AutoMap()
  roleInCompany: string;

  @AutoMap()
  message: string;

  @AutoMap()
  comments: string;

  @AutoMap()
  status: string;
}

export { RequestDemoResponseDTO };
