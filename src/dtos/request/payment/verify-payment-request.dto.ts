import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from 'class-validator';

class VerifyPaymentRequestDTO {
    @AutoMap()
    @IsNotEmpty()
    public userSubscriptionId: string;

    @AutoMap()
    @IsNotEmpty()
    public userId: string;

    @AutoMap()
    @IsNotEmpty()
    public razorpayPaymentId: string;

    @AutoMap()
    @IsNotEmpty()
    public razorpayOrderId: string;

    @AutoMap()
    @IsNotEmpty()
    public razorpaySignature: string;
}

export { VerifyPaymentRequestDTO };
