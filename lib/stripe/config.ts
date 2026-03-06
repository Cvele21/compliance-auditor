import Stripe from 'stripe'

let stripeInstance: Stripe | null = null

export function getStripe(): Stripe {
  if (!stripeInstance) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY is not set')
    }
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2026-02-25.clover',
    })
  }
  return stripeInstance
}

// Keep backward compat export (lazy)
export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    return (getStripe() as unknown as Record<string | symbol, unknown>)[prop]
  },
})

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 199,
    priceId: process.env.STRIPE_STARTER_PRICE_ID ?? '',
    features: [
      '1 active assessment',
      '1 SSP download per month',
      'Compliance score tracking',
      'Email support',
    ],
    limits: {
      assessments: 1,
      documentsPerMonth: 1,
      organizations: 1,
    },
  },
  growth: {
    name: 'Growth',
    price: 399,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID ?? '',
    features: [
      'Unlimited assessments',
      'Unlimited SSP & POA&M downloads',
      'Gap tracker dashboard',
      'Priority email support',
      'Assessment history',
    ],
    limits: {
      assessments: -1,
      documentsPerMonth: -1,
      organizations: 1,
    },
  },
  agency: {
    name: 'Agency',
    price: 799,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID ?? '',
    features: [
      'Up to 10 client organizations',
      'White-label PDFs',
      'All Growth features',
      'Priority support',
      'Dedicated onboarding',
    ],
    limits: {
      assessments: -1,
      documentsPerMonth: -1,
      organizations: 10,
    },
  },
} as const

export type PlanId = keyof typeof PLANS
