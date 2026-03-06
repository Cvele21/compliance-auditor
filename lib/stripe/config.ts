import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
  typescript: true,
})

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 199,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || '',
    features: [
      '1 active assessment',
      '1 SSP download/month',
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
    priceId: process.env.STRIPE_GROWTH_PRICE_ID || '',
    features: [
      'Unlimited assessments',
      'Unlimited downloads',
      'Gap tracker access',
      'Priority support',
    ],
    limits: {
      assessments: Infinity,
      downloads: Infinity,
      clients: 1,
    },
  },
  agency: {
    name: 'Agency',
    price: 799,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || '',
    features: [
      'Up to 10 client organizations',
      'White-label PDFs',
      'Priority support badge',
      'Everything in Growth',
    ],
    limits: {
      assessments: Infinity,
      downloads: Infinity,
      clients: 10,
    },
  },
} as const

export type PlanKey = keyof typeof PLANS
