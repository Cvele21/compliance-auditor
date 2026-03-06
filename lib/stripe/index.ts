import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
  typescript: true,
})

export const PLANS = {
  starter: {
    name: 'Starter',
    priceId: process.env.STRIPE_STARTER_PRICE_ID || '',
    price: 199,
    features: ['1 active assessment', '1 SSP download/month'],
  },
  growth: {
    name: 'Growth',
    priceId: process.env.STRIPE_GROWTH_PRICE_ID || '',
    price: 399,
    features: ['Unlimited assessments', 'Unlimited downloads', 'Gap tracker'],
  },
  agency: {
    name: 'Agency',
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || '',
    price: 799,
    features: ['Up to 10 client orgs', 'White-label PDFs', 'Priority support'],
  },
} as const

export type PlanId = keyof typeof PLANS
