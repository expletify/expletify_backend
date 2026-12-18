import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';

export class VerifyTokenRequestDTO {
    @AutoMap()
    @IsNotEmpty()
    @IsString()
    token: string;
}
