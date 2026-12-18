import { IsEmail, IsNotEmpty } from 'class-validator';

export class VerificationCodeDTO {
  @IsNotEmpty()
  @IsEmail()
  email: string;
}
