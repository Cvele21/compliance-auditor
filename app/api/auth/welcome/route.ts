import { NextResponse } from 'next/server'
import { sendWelcomeEmail } from '@/lib/email/send'

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json()
    await sendWelcomeEmail(email, name)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to send welcome email:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
