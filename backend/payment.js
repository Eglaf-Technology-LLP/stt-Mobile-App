const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
    key_id: 'rzp_test_5s2IyVBTJWRUNS',
    key_secret: 'ZFl65qN4VqOYGDcgZgDQ5aJT',
});

app.post('/create-order', async (req, res) => {
    console.log("Request Body:", req.body);
    const options = {
        amount: req.body.amount * 100,
        currency: req.body.Currency,
        receipt: 'receipt_order_123',
    };
    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).send(error);
    }
});

app.post('/razorpay-refund', async (req, res) => {
    const paymentId = req.body.paymentId;
    if (!paymentId) {
        return res.status(400).json({ error: 'Payment ID is required' });
    }
    try {
        const payment = await razorpay.payments.fetch(paymentId);
        console.log('Fetched Payment Details:', payment);
        if (payment.status === 'captured') {
            console.log('Payment is captured. Proceeding with refund...');
            const refundAmount = payment.amount;
            try {
                const refund = await razorpay.payments.refund(paymentId, {
                    amount: refundAmount,
                });

                console.log('Refund Successful:', refund);
                res.json(refund);
            } catch (refundError) {
                console.error('Error during refund:', refundError.response || refundError);
                res.status(500).json({ error: 'Refund failed', details: refundError.message });
            }

        } else {
            console.log('Payment not captured:', payment.status);
            res.status(400).json({ error: 'Payment is not captured. Refund cannot be processed.' });
        }
    } catch (fetchError) {
        console.error('Error during fetchData:', fetchError.response || fetchError); // Log fetch error
        res.status(500).json({ error: 'Failed to fetch payment details', details: fetchError.message });
    }
});


app.post('/verify-payment', (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const generatedSignature = crypto
        .createHmac('sha256', 'ZFl65qN4VqOYGDcgZgDQ5aJT')
        .update(razorpay_order_id + "|" + razorpay_payment_id)
        .digest('hex');

    console.log('generatedSignature====>', generatedSignature)

    if (generatedSignature === razorpay_signature) {
        res.json({ status: "success", success: true });
    } else {
        res.status(400).send({ status: "failure", success: false });
    }
});


// Start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://192.168.1.14:${PORT}`);
});
