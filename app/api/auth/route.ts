import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Auth API - Phase 2
  return NextResponse.json({ user: null })
}
