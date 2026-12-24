import mongoose from "mongoose";

const paymentSchema  = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    razorpay_order_id:{
        type:String,
        required:true,
        unique:true
    },
    razorpay_payment_id:{
        type:String,
        default:null
    },
    razorpay_signature: {
        type:String,
        default:null
    },
    amount: {
      type: Number,
      required: true, // Stored in rupees (or paise—keep it consistent)
    },
    currency: {
      type: String,
      default: 'INR',
    },
    status:{
        type:String,
        enum:['pending','success','failed'],
        default:'pending'
    },

},{timestamps:true});

const paymentModel = mongoose.model('Payment',paymentSchema);

export default paymentModel;

