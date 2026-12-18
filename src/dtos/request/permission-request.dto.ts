import { IsString, IsNotEmpty } from 'class-validator';
import { AutoMap } from '@automapper/classes';

export class PermissionRequestDTO {
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  name: string;
}
