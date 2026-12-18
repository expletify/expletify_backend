// controllers/payment.controller.ts
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { PaymentService } from '@services/payment/payment.service';
import { PaymentServiceRequestDTO, VerifyPaymentRequestDTO } from '@dtos/request';
import { RazorpayService } from '@services/payment/razorpay.service';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import { UserSubscriptionPaymentService } from '@services/subscription/user-subscription-payment.service';
import { UserSubscriptionService } from '@services/subscription/user-subscription.service';

@injectable()
export class PaymentController {
  public router: Router;
  private _paymentService: PaymentService;
  private razorpayService: RazorpayService;
  private userSubscriptionPaymentService: UserSubscriptionPaymentService;
  private userSubscriptionService: UserSubscriptionService;

  constructor(
    @inject(PaymentService) paymentService: PaymentService,
    @inject(RazorpayService) razorpayService: RazorpayService,
    @inject(UserSubscriptionPaymentService) userSubscriptionPaymentService: UserSubscriptionPaymentService,
    @inject(UserSubscriptionService) userSubscriptionService: UserSubscriptionService
  ) {
    this._paymentService = paymentService;
    this.razorpayService = razorpayService;
    this.userSubscriptionPaymentService = userSubscriptionPaymentService;
    this.userSubscriptionService = userSubscriptionService;
    this.router = Router();
    this.routes();
  }

  public createSubscriptionAndPayment = async (req: Request, res: Response): Promise<void> => {
    const { subscriptionId, userId } = req.body as PaymentServiceRequestDTO;
    const result = await this._paymentService.subscriptionPayment({ subscriptionId, userId });
    res.json(result);
  };

  public verifyPayment = async (req: Request, res: Response): Promise<void> => {
    try {
      console.log(req.body);
      const { userSubscriptionId, userId, razorpayPaymentId, razorpaySignature, razorpayOrderId } = req.body as VerifyPaymentRequestDTO;

      const userSubscription = await this.userSubscriptionService.getById(userSubscriptionId);

      console.log("Subscription Details:", JSON.stringify(userSubscription, null, 2));

      if (userSubscription instanceof Error) {
        res.status(400).json({
          success: false,
          error: 'User subscription not found'
        });
        return;
      }

      // Access the subscription and get the amount
      const subscription = (userSubscription as any).subscription;

      if (!subscription || !subscription.priceUsd) {
        console.error('Subscription or priceUsd not found:', subscription);
        res.status(400).json({
          success: false,
          error: 'Subscription price not found'
        });
        return;
      }

      const amount = subscription.priceUsd;
      console.log('Amount from subscription:', amount);

      const isValidSignature = this.razorpayService.verifyPaymentSignature(
        razorpayPaymentId,
        razorpayOrderId,
        razorpaySignature
      );

      console.log('IsValidSignature: ' + isValidSignature);

      if (!isValidSignature) {
        res.status(400).json({
          success: false,
          error: 'Invalid payment signature'
        });
        return;
      }

      const isPaymentSuccessful = true;

      const paymentData: any = {
        userSubscriptionId,
        userId,
        amount,
        transactionId: razorpayPaymentId,
        status: isPaymentSuccessful ? PaymentStatus.COMPLETED : PaymentStatus.FAILED,
        paymentDate: new Date()
      };

      const createdPayment = await this.userSubscriptionPaymentService.create(paymentData);

      if (createdPayment instanceof Error) {
        res.status(400).json({
          success: false,
          error: 'Failed to create payment record'
        });
        return;
      }

      if (isPaymentSuccessful) {
        await this.userSubscriptionService.activateSubscription(userSubscriptionId);
      }

      res.json({
        success: true,
        data: {
          paymentVerified: isPaymentSuccessful,
          paymentId: razorpayPaymentId,
          orderId: razorpayOrderId,
          amount,
          redirectTo: isPaymentSuccessful ? '/dashboard' : '/subscription'
        }
      });

    } catch (error) {
      console.error('Verify payment error:', error);
      res.status(500).json({
        success: false,
        error: 'Payment verification failed'
      });
    }
  };

  private routes() {
    this.router.post('/create-subscription', validationMiddleware(PaymentServiceRequestDTO), this.createSubscriptionAndPayment);
    this.router.post('/verify-payment', validationMiddleware(VerifyPaymentRequestDTO), this.verifyPayment);
  }
}