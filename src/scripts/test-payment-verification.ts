import 'reflect-metadata';
import { RazorpayService } from '../services/payment/razorpay.service';
import dotenv from 'dotenv';

dotenv.config();

async function testVerification() {
    console.log('Starting Razorpay Verification Test...');

    // Mock environment variables if not present (BE CAREFUL IN PROD)
    if (!process.env.RAZORPAY_KEY_SECRET) {
        console.warn('RAZORPAY_KEY_SECRET not found in env, using dummy secret for test');
        process.env.RAZORPAY_KEY_SECRET = 'dummy_secret';
    }

    const service = new RazorpayService();

    const orderId = 'order_test_123';
    const paymentId = 'pay_test_123';
    const secret = process.env.RAZORPAY_KEY_SECRET;

    // Generate valid signature
    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(orderId + '|' + paymentId);
    const validSignature = hmac.digest('hex');

    console.log(`Generated Valid Signature: ${validSignature}`);

    // Test Valid
    const isValid = service.verifyPaymentSignature(paymentId, orderId, validSignature);
    console.log(`Test Valid Signature: ${isValid ? 'PASSED' : 'FAILED'}`);

    // Test Invalid
    const isInvalid = service.verifyPaymentSignature(paymentId, orderId, 'invalid_signature');
    console.log(`Test Invalid Signature: ${!isInvalid ? 'PASSED' : 'FAILED'}`);
}

testVerification().catch(console.error);
