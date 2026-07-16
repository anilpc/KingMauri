import Stripe from "stripe";

// Not wired to any live purchase flow yet — King Mauri Honey is launching
// brochure-first under CA Cottage Food (Class A) rules, which limit sales to
// direct channels (farmers markets, home sales, direct in-state online sales).
// This client is ready to go once Stripe Checkout is activated.
export function getStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local when you're ready to activate checkout."
    );
  }
  return new Stripe(secretKey, {
    apiVersion: "2024-06-20",
  });
}
