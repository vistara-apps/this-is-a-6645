import React, { useState } from 'react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useUser } from '../contexts/UserContext';
import { Check, X, CreditCard } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import toast from 'react-hot-toast';

export default function Billing() {
  const { subscription, upgradeSubscription } = useUser();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Basic features for personal use',
      features: [
        'Up to 1 site',
        'Basic templates',
        'Limited anime data',
        'Community support'
      ],
      limitations: [
        'No custom domain',
        'No premium templates',
        'Limited storage'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: 'per month',
      description: 'Everything you need for a professional anime site',
      features: [
        'Unlimited sites',
        'All templates included',
        'Full anime database access',
        'Custom domain support',
        'Priority support',
        'Advanced analytics'
      ],
      limitations: []
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'Advanced features for large organizations',
      features: [
        'Everything in Pro',
        'Dedicated support',
        'Custom development',
        'SLA guarantees',
        'White-label options',
        'Team management'
      ],
      limitations: []
    }
  ];
  
  const handleUpgrade = (plan) => {
    setSelectedPlan(plan);
    setShowUpgradeModal(true);
  };
  
  const handleConfirmUpgrade = async () => {
    if (!selectedPlan) return;
    
    setLoading(true);
    try {
      // In a real app, this would integrate with Stripe
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      upgradeSubscription(selectedPlan.id);
      toast.success(`Upgraded to ${selectedPlan.name} plan`);
      setShowUpgradeModal(false);
    } catch (error) {
      toast.error('Failed to upgrade subscription');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark-text">Subscription</h1>
            <p className="text-dark-muted mt-1">Manage your subscription plan</p>
          </div>
          
          {/* Current Plan */}
          <Card className="p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-dark-text mb-1">
                  Current Plan: <span className="capitalize">{subscription}</span>
                </h2>
                <p className="text-dark-muted">
                  {subscription === 'free' 
                    ? 'You are currently on the free plan with limited features.' 
                    : `You have access to all ${subscription} features.`}
                </p>
              </div>
              
              {subscription !== 'enterprise' && (
                <Button 
                  variant="primary" 
                  className="mt-4 md:mt-0"
                  onClick={() => handleUpgrade(plans.find(p => p.id === 'pro'))}
                >
                  {subscription === 'free' ? 'Upgrade to Pro' : 'Manage Subscription'}
                </Button>
              )}
            </div>
          </Card>
          
          {/* Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`overflow-hidden ${plan.id === subscription ? 'ring-2 ring-primary' : ''}`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-dark-text">{plan.name}</h3>
                      <div className="flex items-baseline mt-1">
                        <span className="text-2xl font-bold text-primary">{plan.price}</span>
                        <span className="text-dark-muted ml-1">{plan.period}</span>
                      </div>
                    </div>
                    
                    {plan.id === subscription && (
                      <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded font-medium">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <p className="text-dark-muted mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-medium text-dark-text mb-2">Features</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <Check size={16} className="text-green-500 mt-0.5 mr-2 shrink-0" />
                          <span className="text-dark-text text-sm">{feature}</span>
                        </li>
                      ))}
                      
                      {plan.limitations.map((limitation) => (
                        <li key={limitation} className="flex items-start">
                          <X size={16} className="text-red-500 mt-0.5 mr-2 shrink-0" />
                          <span className="text-dark-muted text-sm">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button
                    variant={plan.id === subscription ? 'outline' : 'primary'}
                    className="w-full"
                    disabled={plan.id === subscription}
                    onClick={() => handleUpgrade(plan)}
                  >
                    {plan.id === subscription 
                      ? 'Current Plan' 
                      : plan.id === 'enterprise' 
                        ? 'Contact Sales' 
                        : `Upgrade to ${plan.name}`}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      {/* Upgrade Modal */}
      <Modal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        title={`Upgrade to ${selectedPlan?.name}`}
      >
        {selectedPlan && (
          <div>
            <div className="mb-6">
              <div className="flex items-baseline mb-4">
                <span className="text-3xl font-bold text-primary">{selectedPlan.price}</span>
                <span className="text-dark-muted ml-2">{selectedPlan.period}</span>
              </div>
              
              <p className="text-dark-muted mb-4">{selectedPlan.description}</p>
              
              <div className="bg-dark-border p-4 rounded-md">
                <h4 className="font-medium text-dark-text mb-2">What's included:</h4>
                <ul className="space-y-2">
                  {selectedPlan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check size={16} className="text-green-500 mt-0.5 mr-2 shrink-0" />
                      <span className="text-dark-text text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {selectedPlan.id === 'enterprise' ? (
              <div>
                <p className="text-dark-muted mb-4">
                  Please contact our sales team for a custom quote tailored to your organization's needs.
                </p>
                <div className="flex justify-end space-x-4">
                  <Button variant="outline" onClick={() => setShowUpgradeModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={() => window.location.href = 'mailto:sales@animeflow.app'}>
                    Contact Sales
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-dark-muted mb-6">
                  You will be charged {selectedPlan.price} {selectedPlan.period}. You can cancel anytime.
                </p>
                
                <div className="flex justify-end space-x-4">
                  <Button variant="outline" onClick={() => setShowUpgradeModal(false)}>
                    Cancel
                  </Button>
                  <Button 
                    variant="primary" 
                    onClick={handleConfirmUpgrade}
                    disabled={loading}
                    className="flex items-center"
                  >
                    <CreditCard size={16} className="mr-2" />
                    <span>{loading ? 'Processing...' : 'Confirm Upgrade'}</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </AppShell>
  );
}

