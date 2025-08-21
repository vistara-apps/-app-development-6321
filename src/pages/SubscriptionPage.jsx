import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Crown, 
  CheckCircle, 
  Star,
  CreditCard,
  Calendar,
  TrendingUp
} from 'lucide-react'
import { Button } from '../components/Button'
import { FeatureToggle } from '../components/FeatureToggle'

export function SubscriptionPage() {
  const [billingCycle, setBillingCycle] = useState('monthly')
  const [selectedPlan, setSelectedPlan] = useState('premium')

  const plans = {
    basic: {
      name: 'Basic Optimization',
      monthlyPrice: 199,
      yearlyPrice: 1990,
      description: 'Perfect for growing tech companies',
      features: [
        'Up to 50 email analyses per month',
        'Subject line optimization',
        'Basic CTA recommendations',
        'Email support',
        'Basic performance tracking',
        'Standard templates',
      ],
      limits: {
        analyses: '50/month',
        support: 'Email only',
        features: 'Core optimization',
      }
    },
    premium: {
      name: 'Premium Strategy & Design',
      monthlyPrice: 499,
      yearlyPrice: 4990,
      description: 'Complete solution for tech giants',
      popular: true,
      features: [
        'Unlimited email analyses',
        'Advanced brand voice analysis',
        'Visual hierarchy assessment',
        'Priority support',
        'Custom brand guidelines integration',
        'Performance tracking dashboard',
        'A/B testing recommendations',
        'Custom optimization templates',
        'Dedicated account manager',
      ],
      limits: {
        analyses: 'Unlimited',
        support: 'Priority chat & phone',
        features: 'All features included',
      }
    }
  }

  const currentPlan = plans[selectedPlan]
  const currentPrice = billingCycle === 'monthly' ? currentPlan.monthlyPrice : currentPlan.yearlyPrice
  const savings = billingCycle === 'yearly' ? Math.round((currentPlan.monthlyPrice * 12 - currentPlan.yearlyPrice) / (currentPlan.monthlyPrice * 12) * 100) : 0

  const usageStats = {
    currentMonth: {
      analyses: 23,
      optimizedEmails: 18,
      avgImprovement: 34,
    },
    plan: 'basic'
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-display text-text-primary mb-4">Subscription Management</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Choose the plan that fits your email optimization needs
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Current Usage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-surface rounded-lg shadow-card border border-gray-100 p-6 mb-6">
              <h3 className="text-heading text-text-primary mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Current Usage
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">Analyses this month</span>
                    <span className="text-text-primary font-medium">
                      {usageStats.currentMonth.analyses}/50
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${(usageStats.currentMonth.analyses / 50) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-text-primary">
                        {usageStats.currentMonth.optimizedEmails}
                      </div>
                      <div className="text-xs text-text-secondary">Optimized Emails</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-text-primary">
                        {usageStats.currentMonth.avgImprovement}%
                      </div>
                      <div className="text-xs text-text-secondary">Avg Improvement</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Plan */}
            <div className="bg-surface rounded-lg shadow-card border border-gray-100 p-6">
              <h3 className="text-heading text-text-primary mb-4 flex items-center">
                <Crown className="w-5 h-5 mr-2" />
                Current Plan
              </h3>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-text-primary">Basic Optimization</span>
                  <span className="text-sm text-text-secondary">$199/month</span>
                </div>
                <div className="text-sm text-text-secondary">
                  Next billing: January 28, 2024
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <FeatureToggle
                  enabled={true}
                  disabled={true}
                  label="Auto-renewal"
                  description="Automatically renew subscription"
                />
              </div>

              <Button variant="destructive" className="w-full" size="sm">
                Cancel Subscription
              </Button>
            </div>
          </motion.div>

          {/* Plan Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            {/* Billing Toggle */}
            <div className="flex justify-center mb-8">
              <div className="bg-surface rounded-lg p-1 border border-gray-200">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    billingCycle === 'monthly'
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    billingCycle === 'yearly'
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  Yearly
                  {billingCycle === 'yearly' && (
                    <span className="ml-2 text-xs bg-accent text-white px-2 py-1 rounded">
                      Save 17%
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Plans */}
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(plans).map(([key, plan]) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`bg-surface rounded-lg shadow-card border-2 p-6 cursor-pointer transition-all ${
                    selectedPlan === key
                      ? 'border-primary ring-2 ring-primary/20'
                      : plan.popular 
                      ? 'border-primary'
                      : 'border-gray-100 hover:border-gray-200'
                  } relative`}
                  onClick={() => setSelectedPlan(key)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                        <Star className="w-4 h-4 mr-1" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-heading text-text-primary mb-2">{plan.name}</h3>
                    <p className="text-text-secondary mb-4">{plan.description}</p>
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-text-primary">
                        ${billingCycle === 'monthly' ? plan.monthlyPrice : Math.round(plan.yearlyPrice / 12)}
                      </span>
                      <span className="text-text-secondary ml-1">/month</span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <p className="text-sm text-accent mt-2">
                        Billed yearly (${plan.yearlyPrice})
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-text-primary text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-gray-100 pt-4 mb-6">
                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Analyses:</span>
                        <span className="text-text-primary font-medium">{plan.limits.analyses}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Support:</span>
                        <span className="text-text-primary font-medium">{plan.limits.support}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    variant={selectedPlan === key ? 'primary' : 'secondary'} 
                    className="w-full"
                  >
                    {usageStats.plan === key ? 'Current Plan' : 'Select Plan'}
                  </Button>
                </motion.div>
              ))}
            </div>

            {/* Checkout Section */}
            {selectedPlan !== usageStats.plan && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 bg-surface rounded-lg shadow-card border border-gray-100 p-6"
              >
                <h3 className="text-heading text-text-primary mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Upgrade Summary
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Plan:</span>
                    <span className="text-text-primary font-medium">{currentPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Billing:</span>
                    <span className="text-text-primary font-medium">
                      {billingCycle === 'monthly' ? 'Monthly' : 'Yearly'}
                      {savings > 0 && (
                        <span className="text-accent ml-2">({savings}% off)</span>
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold border-t border-gray-100 pt-3">
                    <span className="text-text-primary">Total:</span>
                    <span className="text-text-primary">
                      ${currentPrice}{billingCycle === 'monthly' ? '/month' : '/year'}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Upgrade Now
                  </Button>
                  <Button variant="secondary">
                    Contact Sales
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}