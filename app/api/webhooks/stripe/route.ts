import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Stripe webhook handler - placeholder for Phase 6
// Will handle: checkout.session.completed, customer.subscription.updated,
// customer.subscription.deleted, invoice.payment_failed
export async function POST(request: NextRequest) {
  return NextResponse.json({ received: true }, { status: 200 })
}
