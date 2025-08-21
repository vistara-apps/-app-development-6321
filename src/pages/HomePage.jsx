import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Target, 
  TrendingUp, 
  Eye, 
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react'
import { Button } from '../components/Button'

export function HomePage() {
  const features = [
    {
      icon: Mail,
      title: 'Subject Line & Preheader Optimization',
      description: 'AI-powered analysis to craft irresistible hooks that maximize open rates.',
    },
    {
      icon: Target,
      title: 'CTA Clarity & Placement',
      description: 'Strategic recommendations for calls-to-action that drive conversions.',
    },
    {
      icon: TrendingUp,
      title: 'Brand Voice Consistency',
      description: 'Ensure unified tone across all communications that strengthens brand identity.',
    },
    {
      icon: Eye,
      title: 'Visual Hierarchy & Readability',
      description: 'Design assessments that improve engagement and message comprehension.',
    },
  ]

  const plans = [
    {
      name: 'Basic Optimization',
      price: '$199',
      period: '/month',
      description: 'Perfect for growing tech companies',
      features: [
        'Up to 50 email analyses per month',
        'Subject line optimization',
        'Basic CTA recommendations',
        'Email support',
      ],
    },
    {
      name: 'Premium Strategy & Design',
      price: '$499',
      period: '/month',
      description: 'Complete solution for tech giants',
      popular: true,
      features: [
        'Unlimited email analyses',
        'Advanced brand voice analysis',
        'Visual hierarchy assessment',
        'Priority support',
        'Custom brand guidelines integration',
        'Performance tracking dashboard',
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-display text-text-primary mb-6 max-w-4xl mx-auto">
              Craft emails that convert for tech giants
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Tailored email marketing and design optimization services focusing on 
              persuasive language, visual branding, and CTA strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/analysis">
                  Start Free Analysis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link to="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-display text-text-primary mb-4">
              Optimize Every Element
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Our AI-powered platform analyzes and improves every aspect of your email campaigns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-heading text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-display text-text-primary mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Subscription plans designed for tech companies of all sizes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-surface rounded-lg p-8 shadow-card border-2 ${
                  plan.popular ? 'border-primary' : 'border-gray-100'
                } relative`}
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
                    <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                    <span className="text-text-secondary ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-text-primary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={plan.popular ? 'primary' : 'secondary'} 
                  className="w-full"
                  asChild
                >
                  <Link to="/subscription">
                    Get Started
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-display mb-4">
              Ready to Transform Your Email Marketing?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join leading tech companies who trust Inbox Maestro to optimize their email campaigns.
            </p>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/analysis">
                Start Your First Analysis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}