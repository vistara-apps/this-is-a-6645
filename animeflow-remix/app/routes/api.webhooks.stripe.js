import { json } from '@remix-run/node';
import { handleStripeWebhook } from '../services/stripe.server';

export async function action({ request }) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, { status: 405 });
  }
  
  try {
    const result = await handleStripeWebhook(request);
    return json(result);
  } catch (error) {
    console.error('Error handling Stripe webhook:', error);
    return json({ error: 'Failed to process webhook' }, { status: 400 });
  }
}

