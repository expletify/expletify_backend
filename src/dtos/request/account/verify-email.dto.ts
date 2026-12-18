import { IsNotEmpty, IsNumberString, IsString } from 'class-validator';

export class VerifyEmailDTO {
  @IsNotEmpty()
  @IsString()
  email: string;

  @IsNotEmpty()
  @IsNumberString()
  verificationCode: number;
}
