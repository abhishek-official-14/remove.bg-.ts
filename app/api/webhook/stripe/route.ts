import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { prisma } from '@/lib/db'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!
  
  let event: Stripe.Event
  
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 })
  }
  
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session
      await prisma.user.update({
        where: { email: session.customer_email! },
        data: {
          plan: session.metadata?.plan,
          subscriptionStatus: 'active',
          credits: { increment: parseInt(session.metadata?.credits || '0') },
        },
      })
      break
      
    case 'customer.subscription.deleted':
      const subscription = event.data.object as Stripe.Subscription
      await prisma.user.update({
        where: { stripeCustomerId: subscription.customer as string },
        data: {
          plan: 'free',
          subscriptionStatus: 'canceled',
        },
      })
      break
  }
  
  return NextResponse.json({ received: true })
}