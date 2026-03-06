import { stripe, PLANS, type PlanKey } from './config'

export async function createCheckoutSession(
  customerId: string,
  plan: PlanKey,
  successUrl: string,
  cancelUrl: string
) {
  const priceId = PLANS[plan].priceId

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    subscription_data: {
      metadata: { plan },
    },
  })

  return session
}

export async function createCustomer(email: string, name: string) {
  return stripe.customers.create({ email, name })
}

export async function getSubscription(subscriptionId: string) {
  return stripe.subscriptions.retrieve(subscriptionId)
}

export async function cancelSubscription(subscriptionId: string) {
  return stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: true,
  })
}

export async function getInvoices(customerId: string) {
  const invoices = await stripe.invoices.list({
    customer: customerId,
    limit: 12,
  })
  return invoices.data
}

export async function createPortalSession(customerId: string, returnUrl: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  })
}
