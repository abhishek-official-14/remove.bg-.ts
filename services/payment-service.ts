'use client'

interface CheckoutOptions {
  priceId: string
  successUrl: string
  cancelUrl: string
}

class PaymentService {
  async createCheckoutSession(options: CheckoutOptions): Promise<{ sessionId: string }> {
    const response = await fetch('/api/stripe/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options),
    })

    if (!response.ok) {
      throw new Error('Failed to create checkout session')
    }

    return response.json()
  }

  async redirectToCheckout(sessionId: string): Promise<void> {
    const stripe = await this.loadStripe()
    await stripe.redirectToCheckout({ sessionId })
  }

  private async loadStripe(): Promise<any> {
    const stripe = await import('@stripe/stripe-js')
    return stripe.loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }

  async getSubscriptionStatus(): Promise<any> {
    const response = await fetch('/api/stripe/subscription-status')
    if (!response.ok) {
      throw new Error('Failed to get subscription status')
    }
    return response.json()
  }

  async cancelSubscription(): Promise<void> {
    const response = await fetch('/api/stripe/cancel-subscription', {
      method: 'POST',
    })

    if (!response.ok) {
      throw new Error('Failed to cancel subscription')
    }
  }
}

export const paymentService = new PaymentService()
Missing Utils