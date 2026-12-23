import Razorpay from 'razorpay';
import { config } from '../config/config.js';

//instant
const razorpay = new Razorpay({
    key_id: config.RAZORPAY_KEY_ID,
    key_secret: config.RAZORPAY_KEY_SCRET
})

export const createOrder = async({amount,currency="INR"})=>{
    const option = {
        amount: amount * 100,
        currency
    }
    const order = razorpay.orders.create(option);

    return order;
}


export const verifyPaymentSignature = ({razorpay_order_id,razorpay_payment_id, razorpay_signature}) => {
  return validatePaymentVerification(
    {
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
    },
    razorpay_signature,
    config.RAZORPAY_KEY_SCRET
  );
};