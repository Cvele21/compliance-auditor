import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  return NextResponse.json({
    received: true,
    message: "Stripe webhook endpoint scaffolded.",
  });
}
