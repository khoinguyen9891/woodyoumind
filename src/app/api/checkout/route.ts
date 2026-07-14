import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/data/products";
import { getSiteUrl, getStripe } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  let slug: unknown;
  try {
    ({ slug } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof slug !== "string") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const product = getProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Piece not found." }, { status: 404 });
  }
  if (product.sold) {
    return NextResponse.json(
      { error: "This piece has already found its home." },
      { status: 409 }
    );
  }

  const siteUrl = getSiteUrl();

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: product.priceCents,
            product_data: {
              name: product.name,
              description: product.tagline,
            },
          },
        },
      ],
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/shop/${product.slug}`,
      metadata: { productSlug: product.slug },
    });

    if (!session.url) {
      throw new Error("Stripe did not return a checkout URL.");
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout session error:", err);
    return NextResponse.json(
      { error: "Couldn't start checkout right now. Please try again shortly." },
      { status: 502 }
    );
  }
}
