const stripe = require('stripe')('sk_test_51NJTNAFMYmPu5aEaptWm9LO5jYncPnzT5PXMTOcqF27eA0ud47d9ZlN3EM6PAOBFFmn0IIZltmee3EV7x0iExTAp00fcdyCkgQ');
// This example sets up an endpoint using the Express framework.
// Watch this video to get started: https://youtu.be/rPR2aJ6XnAc.

app.post('/payment-sheet', async (req, res) => {
    // Use an existing Customer ID if this is a returning customer.
    // const customer = await stripe.customers.create();
    const ephemeralKey = await stripe.ephemeralKeys.create(
        { customer: 'cus_OdPoA20JrI4gw5' },
        { apiVersion: '2020-08-27' }
    );
    const paymentIntent = await stripe.paymentIntents.create({
        amount: 1,
        currency: 'GBP',
        customer: 'cus_OdPoA20JrI4gw5',
        // In the latest version of the API, specifying the `automatic_payment_methods` parameter is optional because Stripe enables its functionality by default.
        automatic_payment_methods: {
            enabled: false,
        },
    });

    res.json({
        paymentIntent: paymentIntent.client_secret,
        ephemeralKey: ephemeralKey.secret,
        customer: 'cus_OdPoA20JrI4gw5',
        publishableKey: 'pk_test_51NJTNAFMYmPu5aEaC4Ku5Jrq78Wmni0GfKkCRPkD1lIULIRekytydBiXcNGJ6mzi2MWyMNmj72XF95Z4Dj0f2Fim00G9QF2uuc'
    });
});