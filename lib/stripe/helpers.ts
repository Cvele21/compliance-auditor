import { stripe, PLANS, type PlanKey } from './config'
import { createClient } from '@/lib/supabase/server'

export async function createCheckoutSession(
  userId: string,
  userEmail: string,
  planKey: PlanKey,
  returnUrl: string
): Promise<string> {
  const plan = PLANS[planKey]

  const supabase = await createClient()
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('stripe_customer_id')
    .eq('user_id', userId)
    .single()

  let customerId = sub?.stripe_customer_id
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: userEmail,
      metadata: { userId },
    })
    customerId = customer.id
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    mode: 'subscription',
    line_items: [{ price: plan.priceId, quantity: 1 }],
    success_url: `${returnUrl}/settings/billing?success=true`,
    cancel_url: `${returnUrl}/settings/billing?canceled=true`,
    metadata: { userId, planKey },
    subscription_data: { metadata: { userId, planKey } },
  })

  return session.url!
}

export async function createBillingPortalSession(
  userId: string,
  returnUrl: string
): Promise<string> {
  const supabase = await createClient()
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('stripe_customer_id')
    .eq('user_id', userId)
    .single()

  if (!sub?.stripe_customer_id) {
    throw new Error('No Stripe customer found')
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: sub.stripe_customer_id,
    return_url: `${returnUrl}/settings/billing`,
  })

  return session.url
}
