const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

async function createCheckoutSession(userId, tier) {
  return await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: {
          name: `Marketplace Premium Tier (${tier})`,
        },
        unit_amount: tier === 'pro' ? 1000 : 500,
      },
      quantity: 1,
    }],
    mode: 'subscription',
    success_url: 'https://yourapp.com/success',
    cancel_url: 'https://yourapp.com/cancel',
    metadata: { userId },
  });
}
module.exports = { createCheckoutSession };
