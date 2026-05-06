'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FiCheck, FiStar } from 'react-icons/fi'
import Link from 'next/link'

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      credits: 5,
      features: [
        '5 free credits',
        'Basic background removal',
        'Standard quality',
        '24-hour image storage',
        'Email support',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Basic',
      price: '$9.99',
      credits: 100,
      features: [
        '100 credits',
        'HD quality output',
        'Batch processing (10 images)',
        'Background color change',
        'Priority support',
        'No watermark',
      ],
      cta: 'Choose Basic',
      popular: true,
    },
    {
      name: 'Pro',
      price: '$29.99',
      credits: 500,
      features: [
        '500 credits',
        '4K ultra HD quality',
        'Batch processing (50 images)',
        'All effects & templates',
        'API access',
        '24/7 priority support',
      ],
      cta: 'Choose Pro',
      popular: false,
    },
    {
      name: 'Enterprise',
      price: '$99.99',
      credits: 'Unlimited',
      features: [
        'Unlimited credits',
        'Custom AI model',
        'Unlimited batch processing',
        'Dedicated support',
        'SLA guarantee',
        'On-premise deployment',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <>
      <Header />
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold gradient-text mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Choose the plan that works best for you. All plans include our core features.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white dark:bg-dark-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all ${
                  plan.popular ? 'border-2 border-primary-500' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <FiStar className="w-4 h-4" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.credits !== 'Unlimited' && (
                      <span className="text-gray-500">/month</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {plan.credits} credits
                  </div>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <FiCheck className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link href={plan.name === 'Enterprise' ? '/contact' : '/register'}>
                  <Button className="w-full" variant={plan.popular ? 'primary' : 'outline'}>
                    {plan.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}