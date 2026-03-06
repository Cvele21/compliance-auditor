import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  // Stripe webhook handler - Phase 6
  const body = await request.text()
  const signature = request.headers.get('stripe-signature') ?? ''

  // TODO: Verify webhook signature and handle events
  // checkout.session.completed, customer.subscription.updated, etc.

  return NextResponse.json({ received: true })
}
