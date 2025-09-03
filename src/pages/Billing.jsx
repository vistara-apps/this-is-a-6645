import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useUser } from '../contexts/UserContext';
import { Check, Zap, Crown, Building, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export const Billing = () => {
  const { subscription, upgradeSubscription } = useUser();
  const [loading, setLoading] = useState(null);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      description: 'Perfect for getting started',
      features: [
        '1 anime website',
        'Basic templates',
        'Community support',
        'AnimeFlow subdomain',
        'Basic analytics'
      ],
      limitations: [
        'Limited customization',
        'AnimeFlow branding',
        'No custom domain'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: 'month',
      icon: Crown,
      description: 'For serious anime creators',
      popular: true,
      features: [
        'Unlimited anime websites',
        'All premium templates',
        'Custom domains',
        'Advanced customization',
        'Priority support',
        'Remove AnimeFlow branding',
        'Advanced analytics',
        'SEO optimization tools',
        'Social media integration'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      icon: Building,
      description: 'For organizations and agencies',
      features: [
        'Everything in Pro',
        'White-label solution',
        'Team collaboration',
        'API access',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee',
        'Training & onboarding'
      ]
    }
  ];

  const handleUpgrade = async (planId) => {
    if (planId === subscription) return;
    
    setLoading(planId);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      upgradeSubscription(planId);
      toast.success(`Successfully upgraded to ${plans.find(p => p.id === planId)?.name}!`);
    } catch (error) {
      toast.error('Failed to upgrade subscription');
    } finally {
      setLoading(null);
    }
  };

  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl font-bold text-dark-text mb-3">
                Choose Your Plan
              </h1>
              <p className="text-lg text-dark-muted max-w-2xl mx-auto">
                Scale your anime universe with the right plan for your needs. 
                Upgrade or downgrade anytime.
              </p>
            </motion.div>
          </div>

          {/* Current Plan Status */}
          {subscription !== 'free' && (
            <Card className="p-6 border-primary/20 bg-primary/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-semibold text-dark-text">
                      Current Plan: {plans.find(p => p.id === subscription)?.name}
                    </h3>
                    <p className="text-dark-muted text-sm">
                      You're currently on the {subscription} plan
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-dark-muted">Next billing</div>
                  <div className="font-medium text-dark-text">
                    {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <Card className={`p-8 h-full ${plan.popular ? 'border-accent shadow-lg scale-105' : ''}`}>
                  <div className="text-center mb-6">
                    <plan.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-2xl font-bold text-dark-text mb-2">{plan.name}</h3>
                    <p className="text-dark-muted mb-4">{plan.description}</p>
                    
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-dark-text">{plan.price}</span>
                      {plan.period !== 'contact us' && (
                        <span className="text-dark-muted">/{plan.period}</span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-dark-text text-sm">{feature}</span>
                      </div>
                    ))}
                    
                    {plan.limitations && (
                      <div className="pt-4 border-t border-dark-border">
                        {plan.limitations.map((limitation) => (
                          <div key={limitation} className="flex items-start space-x-3 opacity-60">
                            <span className="w-5 h-5 text-center text-dark-muted text-xs mt-0.5">×</span>
                            <span className="text-dark-muted text-sm">{limitation}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <Button
                    variant={plan.id === subscription ? 'outline' : (plan.popular ? 'accent' : 'primary')}
                    className="w-full"
                    disabled={plan.id === subscription || loading === plan.id}
                    onClick={() => handleUpgrade(plan.id)}
                  >
                    {loading === plan.id ? 'Processing...' : 
                     plan.id === subscription ? 'Current Plan' :
                     plan.id === 'enterprise' ? 'Contact Sales' : 
                     plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* FAQ */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-dark-text mb-6">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-dark-text mb-2">Can I change plans anytime?</h3>
                <p className="text-dark-muted text-sm">
                  Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-dark-text mb-2">What payment methods do you accept?</h3>
                <p className="text-dark-muted text-sm">
                  We accept all major credit cards, PayPal, and cryptocurrency payments.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-dark-text mb-2">Is there a free trial?</h3>
                <p className="text-dark-muted text-sm">
                  Our free plan gives you access to core features. No credit card required to start.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-dark-text mb-2">Do you offer refunds?</h3>
                <p className="text-dark-muted text-sm">
                  Yes, we offer a 30-day money-back guarantee for all paid plans.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
};