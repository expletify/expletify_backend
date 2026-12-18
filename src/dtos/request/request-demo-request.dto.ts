import { IsString, IsNotEmpty, IsNumberString } from 'class-validator';
import { AutoMap } from '@automapper/classes';

class RequestDemoDTO {
  @AutoMap()
  id: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  email: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  company: string;

  @AutoMap()
  @IsNumberString()
  @IsNotEmpty()
  companySize: number;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  roleInCompany: string;

  @AutoMap()
  @IsString()
  @IsNotEmpty()
  message: string;

  @AutoMap()
  @IsString()
  comments: string;
}
export { RequestDemoDTO };
