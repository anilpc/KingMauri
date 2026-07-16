import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/lib/stripe";

// Stub route for future e-commerce activation. Not linked to any "Buy" button
// yet — the site launches brochure-first. When ready to sell direct online
// (CA-only, per Cottage Food Class A rules), wire product price IDs here.
export async function POST(req: NextRequest) {
  try {
    const { priceId, quantity } = await req.json();

    if (!priceId) {
      return NextResponse.json({ error: "priceId is required." }, { status: 400 });
    }

    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: quantity ?? 1 }],
      success_url: `${req.nextUrl.origin}/products?checkout=success`,
      cancel_url: `${req.nextUrl.origin}/products?checkout=cancelled`,
      shipping_address_collection: { allowed_countries: ["US"] },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Checkout is not yet available." },
      { status: 500 }
    );
  }
}
