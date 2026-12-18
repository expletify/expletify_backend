import { AutoMap } from '@automapper/classes';
import { UserResponseDTO } from '../user-response.dto';

export class VerifyTokenResponseDTO {
    @AutoMap()
    isValid: boolean;

    @AutoMap()
    user?: Partial<UserResponseDTO>;

    @AutoMap()
    error?: string;

    @AutoMap()
    plan?: string;

    @AutoMap()
    subscriptionLimit?: number;

    @AutoMap()
    documentScanUsage?: number;

    @AutoMap()
    firstName?: string;
}
