import { AutoMap } from '@automapper/classes';
import { IsEmail, IsNotEmpty, Length } from 'class-validator';

class CredentialDTO {
  @AutoMap()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @AutoMap()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;
}

export { CredentialDTO };
