// PaymentButton.js
import axios from 'axios';

const handlePayment = async (amount) => {
    // 1. Create order on your backend
    const { data: order } = await axios.post('http://localhost:5000/api/order', { amount });

    // 2. Options for Razorpay
    const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        handler: async (response) => {
            // 3. Verify on your backend
            await axios.post('http://localhost:5000/api/verify', {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
            });
            alert("Donation successful! 18 INR sent to relief, 2 INR to operations.");
        },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
};