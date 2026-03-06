import { NextRequest, NextResponse } from 'next/server'
import { sendPaymentFailedEmail } from '@/lib/email/send'

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json()

    if (!email || !name) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    await sendPaymentFailedEmail(email, name)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Payment failed email error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
