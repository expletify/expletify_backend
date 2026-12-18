import { SubscriptionService } from '@services/subscription/subscription.service';
import { UserSubscriptionPaymentService } from '@services/subscription/user-subscription-payment.service';
import { UserSubscriptionService } from '@services/subscription/user-subscription.service';
import { RazorpayService } from '@services/payment/razorpay.service';
import { inject, injectable } from 'tsyringe';
import { UnknownError } from '@utils/errors';
import { PaymentServiceRequestDTO, RazorpayOrderRequestDTO, UserSubscriptionPaymentRequestDTO, RazorpayPaymentRequestDTO } from '@dtos/request';
import { UserSubscriptionRequestDTO } from '@dtos/request/subscription/user-subscription-request.dto';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import { PaymentServiceResponseDTO } from '@dtos/response/payment/payment-response.dto';


@injectable()
export class PaymentService {

    private _userSubscriptionService: UserSubscriptionService;
    private _userSubscriptionPaymentService: UserSubscriptionPaymentService;
    private _subscriptionService: SubscriptionService;
    private _razorpayService: RazorpayService;

    constructor(
        @inject(UserSubscriptionService) userSubscriptionService: UserSubscriptionService,
        @inject(UserSubscriptionPaymentService) userSubscriptionPaymentService: UserSubscriptionPaymentService,
        @inject(SubscriptionService) subscriptionService: SubscriptionService,
        @inject(RazorpayService) razorpayService: RazorpayService
    ) {
        this._userSubscriptionService = userSubscriptionService;
        this._userSubscriptionPaymentService = userSubscriptionPaymentService;
        this._subscriptionService = subscriptionService;
        this._razorpayService = razorpayService;
    }

    async subscriptionPayment(payment: PaymentServiceRequestDTO): Promise<PaymentServiceResponseDTO | Error> {
        try {
            const userId = payment.userId;
            const subscriptionId = payment.subscriptionId;

            const subscription = await this._subscriptionService.getById(subscriptionId);

            if (subscription instanceof Error) {
                return subscription;
            }

            let paymentServiceResponse: PaymentServiceResponseDTO = {
                userId: '',
                userSubscriptionId: '',
                status: PaymentStatus.PENDING,
                isFree: false
            };



            const isFreeSubscription = subscription.priceUsd === 0;
            if (isFreeSubscription) {

                const subscriptionData: UserSubscriptionRequestDTO = {
                    userId,
                    subscriptionId,
                    startDate: new Date(),
                    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
                };

                const userSubscription = await this._userSubscriptionService.create(subscriptionData);

                if (userSubscription instanceof Error) {
                    return userSubscription;
                }

                const userSubscriptionPayment: UserSubscriptionPaymentRequestDTO = {

                    userSubscriptionId: userSubscription.id,
                    userId: payment.userId,
                    amount: 0,
                    transactionId: '00000',
                    status: PaymentStatus.COMPLETED,
                    paymentDate: new Date(),
                };
                const subscriptionPayment = await this._userSubscriptionPaymentService.create(userSubscriptionPayment);
                if (subscriptionPayment instanceof Error) {
                    return subscriptionPayment;
                }

                paymentServiceResponse = {
                    userId: subscriptionPayment.userId,
                    userSubscriptionId: userSubscription.id,
                    status: PaymentStatus.COMPLETED,
                    isFree: true,
                };
                return paymentServiceResponse;

            }
            else {

                const subscriptionData: UserSubscriptionRequestDTO = {
                    userId,
                    subscriptionId,
                    startDate: new Date(),
                    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
                };

                const userSubscription = await this._userSubscriptionService.create(subscriptionData);

                if (userSubscription instanceof Error) {
                    return userSubscription;
                }

                // Create Razorpay order
                const order: RazorpayOrderRequestDTO = {
                    amount: subscription.priceUsd,
                    currency: "INR",
                    receipt: userId
                };


                const razorpayOrder = await this._razorpayService.createOrder(order);

                if (razorpayOrder instanceof Error) {
                    return razorpayOrder;
                }

                // add razorpay options for payment
                const options: RazorpayPaymentRequestDTO = {
                    "razorpayOrderId": razorpayOrder.razorpayOrderId,
                    "razorpaykey": razorpayOrder.razorpayKey,
                    "amount": razorpayOrder.amount,
                    "name": "Expletify",
                    "description": "Subscription payment",
                    currency: 'INR',
                    receipt: razorpayOrder.receipt,
                };

                paymentServiceResponse = {
                    userId: subscriptionData.userId,
                    userSubscriptionId: userSubscription.id,
                    status: PaymentStatus.PENDING,
                    isFree: false,
                    options: options,
                };
            }
            return paymentServiceResponse;
        } catch (error) {
            console.error('Error during account registration:', error);
            return new UnknownError();
        }
    }


}

