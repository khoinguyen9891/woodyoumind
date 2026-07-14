import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

/**
 * Stripe calls this after a checkout completes. Right now it just logs the
 * sale so you can see it in your hosting provider's logs. The product
 * catalog in src/data/products.ts is static, so marking a piece `sold: true`
 * is still a manual edit — see README for the "after a sale" checklist.
 */
export async function POST(req: NextRequest) {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook not configured." },
      { status: 400 }
    );
  }

  const body = await req.text();
  let event: Stripe.Event;

  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error("Stripe webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    console.log(
      `Sold: ${session.metadata?.productSlug ?? "unknown piece"} — ${session.amount_total} ${session.currency}`
    );
  }

  return NextResponse.json({ received: true });
}
