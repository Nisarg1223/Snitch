import Razorpay from 'razorpay';
import { validatePaymentVerification } from 'razorpay/dist/utils/razorpay-utils.js';
import { config } from '../config/config.js';

const razorpay = new Razorpay({
  key_id: config.RAZORPAY_KEY_ID,
  key_secret: config.RAZORPAY_KEY_SCRET, // matches your existing config.js key name
});

export const createOrder = async ({ amount, currency = 'INR' }) => {
  const options = {
    amount: Math.round(amount * 100), // convert to paise
    currency,
  };

  const order = await razorpay.orders.create(options);
  return order;
};


//verify the payment
export const verifyPaymentSignature = ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) => {
  return validatePaymentVerification(
    {
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
    },
    razorpay_signature,
    config.RAZORPAY_KEY_SCRET
  );
};