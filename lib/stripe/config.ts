// Stripe configuration - Phase 6
// Initialize Stripe with STRIPE_SECRET_KEY from env

export function getStripeSecretKey(): string {
  return process.env.STRIPE_SECRET_KEY ?? ''
}

export function getStripeWebhookSecret(): string {
  return process.env.STRIPE_WEBHOOK_SECRET ?? ''
}
