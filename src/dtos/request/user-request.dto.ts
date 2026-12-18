import { AutoMap } from '@automapper/classes';
import { Gender } from '@utils';
import { IsEmail, IsMobilePhone, IsNotEmpty, IsOptional, IsString, IsStrongPassword } from 'class-validator';

class UserRequestDTO {
  @AutoMap()
  id: string;

  @AutoMap()
  @IsNotEmpty()
  firstName: string;

  @AutoMap()
  @IsNotEmpty()
  lastName: string;

  @AutoMap()
  gender?: Gender;

  @AutoMap()
  dateOfBirth?: Date;

  @AutoMap()
  @IsEmail()
  email: string;

  @AutoMap()
  @IsMobilePhone()
  mobile: string;

  @AutoMap()
  company?: string;

  @AutoMap()
  companyRole?: string;

  @AutoMap()
  @IsOptional()
  @IsString()
  state?: string;

  @AutoMap()
  @IsOptional()
  @IsString()
  city?: string;

  @AutoMap()
  @IsOptional()
  @IsString()
  pincode?: string;

  @AutoMap()
  @IsOptional()
  @IsString()
  accountType?: string;

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
    },
  )
  password: string;

  @AutoMap()
  public roleIds!: string[];
}

export { UserRequestDTO };
