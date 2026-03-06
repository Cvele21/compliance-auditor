import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
})

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 199,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || '',
    features: [
      '1 active assessment',
      '1 SSP download per month',
      'Email support',
      'Basic gap tracking',
    ],
    limits: { assessments: 1, downloads: 1, clients: 1 },
  },
  growth: {
    name: 'Growth',
    price: 399,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID || '',
    features: [
      'Unlimited assessments',
      'Unlimited downloads',
      'Gap tracker access',
      'Priority email support',
      'Monthly compliance reports',
    ],
    limits: { assessments: -1, downloads: -1, clients: 1 },
  },
  agency: {
    name: 'Agency',
    price: 799,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || '',
    features: [
      'Up to 10 client organizations',
      'White-label PDF reports',
      'Priority support badge',
      'Unlimited everything',
      'Custom branding options',
      'Dedicated account manager',
    ],
    limits: { assessments: -1, downloads: -1, clients: 10 },
  },
} as const

export type PlanKey = keyof typeof PLANS
