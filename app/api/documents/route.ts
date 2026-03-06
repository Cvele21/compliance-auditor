import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Documents API - Phase 5
  return NextResponse.json({ documents: [] })
}

export async function POST(request: NextRequest) {
  // Generate document - Phase 5
  const body = await request.json()
  return NextResponse.json({ success: true })
}
