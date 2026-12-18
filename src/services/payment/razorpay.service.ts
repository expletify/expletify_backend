import { injectable } from "tsyringe";
import { UnknownError } from '@utils/errors';
import { RazorpayOrderResponseDTO } from '@dtos/response/';
import { RazorpayOrderRequestDTO } from '@dtos/request';
import Razorpay from 'razorpay';

@injectable()
export class RazorpayService {
  private razorpay: Razorpay;

  constructor() {
    // Validate environment variables
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      throw new Error('Razorpay credentials are not configured');
    }

    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }


  async createOrder(razorpayOrder: RazorpayOrderRequestDTO): Promise<RazorpayOrderResponseDTO | Error> {
    try {

      const options = {
        amount: razorpayOrder.amount * 100,
        currency: razorpayOrder.currency,
        receipt: razorpayOrder.receipt
      };

      const order = await this.razorpay.orders.create(options);

      const rayzorPayOrderResponse: RazorpayOrderResponseDTO = {
        razorpayOrderId: order.id,
        razorpayKey: process.env.RAZORPAY_KEY_ID,
        amount: order.amount,
        receipt: order.receipt,
        status: order.status,
      };

      return rayzorPayOrderResponse;

    } catch (error) {
      console.error('Error during account registration:', error);
      return new UnknownError();
    }

  }


  public verifyPaymentSignature(
    razorpayPaymentId: string,
    razorpayOrderId: string,
    razorpaySignature: string
  ): boolean {
    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);

    hmac.update(razorpayOrderId + '|' + razorpayPaymentId);
    const generatedSignature = hmac.digest('hex');

    return generatedSignature === razorpaySignature;
  }
}