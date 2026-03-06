import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover' as any,
})

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 199,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || '',
    features: [
      '1 active assessment',
      '1 SSP download/month',
      'CMMC Level 2 questionnaire',
      'Compliance score tracking',
      'Email support',
    ],
  },
  growth: {
    name: 'Growth',
    price: 399,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID || '',
    features: [
      'Unlimited assessments',
      'Unlimited SSP downloads',
      'POA&M gap tracker',
      'Evidence management',
      'Priority support',
    ],
  },
  agency: {
    name: 'Agency',
    price: 799,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || '',
    features: [
      'Up to 10 client organizations',
      'White-label PDF reports',
      'Client portal access',
      'Dedicated account manager',
      '24/7 priority support',
    ],
  },
} as const

export type PlanKey = keyof typeof PLANS
