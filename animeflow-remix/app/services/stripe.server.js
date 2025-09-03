import Stripe from 'stripe';
import { updateUserSubscription } from './supabase.server';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || 'your-stripe-secret-key';
const stripe = new Stripe(stripeSecretKey);

const PLANS = {
  free: {
    name: 'Free',
    price: 0,
  },
  pro: {
    name: 'Pro',
    price: 1500, // $15.00
    priceId: 'price_1234567890', // Replace with actual Stripe price ID
  },
  enterprise: {
    name: 'Enterprise',
    price: null, // Custom pricing
  },
};

/**
 * Create a Stripe checkout session for subscription
 */
export async function createCheckoutSession(userId, planId, successUrl, cancelUrl) {
  const plan = PLANS[planId];
  
  if (!plan || !plan.priceId) {
    throw new Error('Invalid plan or plan does not have a price ID');
  }
  
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price: plan.priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
    client_reference_id: userId,
    metadata: {
      userId,
      planId,
    },
  });
  
  return session;
}

/**
 * Create a Stripe customer portal session
 */
export async function createCustomerPortalSession(customerId, returnUrl) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  
  return session;
}

/**
 * Handle Stripe webhook events
 */
export async function handleStripeWebhook(request) {
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || 'your-stripe-webhook-secret';
  
  if (!signature || !webhookSecret) {
    throw new Error('Missing Stripe webhook signature or secret');
  }
  
  try {
    const body = await request.text();
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const { userId, planId } = session.metadata;
        
        if (userId && planId) {
          // Update user subscription in database
          await updateUserSubscription(userId, planId);
        }
        break;
      }
      
      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        const customerId = subscription.customer;
        
        // Get the price ID from the subscription
        const priceId = subscription.items.data[0].price.id;
        
        // Find the plan that matches this price ID
        const planId = Object.keys(PLANS).find(
          (key) => PLANS[key].priceId === priceId
        );
        
        if (planId) {
          // Get the user ID from the customer metadata
          const customer = await stripe.customers.retrieve(customerId);
          const userId = customer.metadata.userId;
          
          if (userId) {
            // Update user subscription in database
            await updateUserSubscription(userId, planId);
          }
        }
        break;
      }
      
      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        const customerId = subscription.customer;
        
        // Get the user ID from the customer metadata
        const customer = await stripe.customers.retrieve(customerId);
        const userId = customer.metadata.userId;
        
        if (userId) {
          // Downgrade to free plan
          await updateUserSubscription(userId, 'free');
        }
        break;
      }
    }
    
    return { success: true };
  } catch (error) {
    console.error('Stripe webhook error:', error);
    throw error;
  }
}

/**
 * Create a Stripe customer
 */
export async function createStripeCustomer(userId, email) {
  const customer = await stripe.customers.create({
    email,
    metadata: {
      userId,
    },
  });
  
  return customer;
}

/**
 * Get subscription plans
 */
export function getSubscriptionPlans() {
  return PLANS;
}

