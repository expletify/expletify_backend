import { Match } from '@utils/decorators';
import { IsNotEmpty, IsString, IsStrongPassword } from 'class-validator';
import { nameof } from 'ts-simple-nameof';

export class ResetPasswordDTO {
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
  newPassword: string;

  @IsNotEmpty()
  @IsString()
  @Match(nameof<ResetPasswordDTO>((x) => x.newPassword), { message: 'New and Confirm Passwords does not match' })
  confirmPassword: string;

  @IsNotEmpty()
  @IsString()
  resetPasswordToken: string;
}
