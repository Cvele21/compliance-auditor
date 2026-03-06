import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
})

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 199,
    features: ['1 active assessment', '1 SSP download/month'],
  },
  growth: {
    name: 'Growth',
    price: 399,
    features: ['Unlimited assessments', 'Unlimited downloads', 'Gap tracker access'],
  },
  agency: {
    name: 'Agency',
    price: 799,
    features: ['Up to 10 client organizations', 'White-label PDFs', 'Priority support'],
  },
} as const
