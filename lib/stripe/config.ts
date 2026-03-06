import Stripe from 'stripe'
import type { SubscriptionPlan } from '@/lib/types'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
})

export const PLANS: Record<string, SubscriptionPlan> = {
  starter: {
    name: 'Starter',
    price: 199,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || 'price_starter',
    features: [
      '1 active CMMC assessment',
      '1 SSP download per month',
      'Basic compliance dashboard',
      'Email support',
    ],
    limits: {
      assessments: 1,
      downloads: 1,
      clients: 1,
    },
  },
  growth: {
    name: 'Growth',
    price: 399,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID || 'price_growth',
    features: [
      'Unlimited assessments',
      'Unlimited SSP downloads',
      'Gap tracker & remediation',
      'POA&M generation',
      'Priority email support',
    ],
    limits: {
      assessments: -1,
      downloads: -1,
      clients: 1,
    },
  },
  agency: {
    name: 'Agency',
    price: 799,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || 'price_agency',
    features: [
      'Up to 10 client organizations',
      'White-label PDF exports',
      'Unlimited everything',
      'Priority support badge',
      'Custom branding options',
      'Dedicated account manager',
    ],
    limits: {
      assessments: -1,
      downloads: -1,
      clients: 10,
    },
  },
}

export async function createCheckoutSession(
  customerId: string,
  priceId: string,
  userId: string
) {
  return stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}&success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings/billing?canceled=true`,
    metadata: { userId },
  })
}

export async function createOrRetrieveCustomer(email: string, userId: string) {
  const existing = await stripe.customers.list({ email, limit: 1 })
  if (existing.data.length > 0) return existing.data[0]
  return stripe.customers.create({
    email,
    metadata: { supabaseUserId: userId },
  })
}

export async function createBillingPortalSession(customerId: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings/billing`,
  })
}
