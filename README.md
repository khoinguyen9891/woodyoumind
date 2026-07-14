# Wood You Mind

A simple, warm website for a wood sculpture shop: browse pieces, read the
story behind each one, and check out. Built with Next.js, Tailwind CSS, and
Stripe Checkout.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your Stripe keys, see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setting up Stripe (needed for checkout to work)

1. Create a free [Stripe](https://dashboard.stripe.com/register) account.
2. Copy your **test** secret key from the Stripe dashboard
   (`Developers → API keys`) into `.env.local` as `STRIPE_SECRET_KEY`.
3. That's enough to test buying a piece end-to-end — checkout is created
   dynamically per product, so you don't need to pre-create Products or
   Prices in Stripe.
4. When you're ready to accept real payments, switch to your **live** key.
5. (Optional, for order notifications) Add a webhook endpoint in Stripe
   pointing at `https://yoursite.com/api/webhook`, listening for
   `checkout.session.completed`, and put its signing secret in
   `STRIPE_WEBHOOK_SECRET`.

Stripe's test mode uses fake cards — `4242 4242 4242 4242`, any future
expiry, any CVC — so you can click all the way through checkout without
spending real money.

## Adding and editing pieces

All product content lives in one file: `src/data/products.ts`. Each entry
looks like this:

```ts
{
  slug: "quiet-owl",           // used in the URL: /shop/quiet-owl
  name: "The Quiet Owl",
  wood: "Black walnut, hand-oiled",
  dimensions: '9" tall x 5" wide x 4" deep',
  priceCents: 24000,           // $240.00 — always in cents
  tagline: "One short, warm line shown on cards.",
  story: "The longer, first-person story shown on the product page.",
  seed: 12,                    // any number — used for the placeholder art
  featured: true,              // shows it on the homepage
}
```

To add a new piece, copy an existing entry and change the fields. To take a
piece off the site entirely, delete its entry.

### Marking a piece as sold

Because this site keeps its catalog in a simple file rather than a database
(the right amount of complexity for a one-person shop), marking something
sold is a manual, one-line edit after each sale:

1. Open `src/data/products.ts`.
2. Add `sold: true` to that product's entry.
3. Redeploy (or just `git push` if your host auto-deploys).

The piece then shows a "Found a home" badge, moves to the "Recently found
homes" section of the shop, and its buy button is replaced with a message —
its history stays on the site as part of your portfolio.

If your sales volume grows past what a manual edit can keep up with, the
natural next step is moving `products.ts` into a small database or headless
CMS — the rest of the site doesn't need to change to support that.

## Swapping in real photos

Right now every product shows a generated wood-grain placeholder
(`src/components/WoodGrain.tsx`) instead of a photo, marked "photo coming
soon." To use real photos:

1. Add your images to `public/photos/` (e.g. `public/photos/quiet-owl.jpg`).
2. In `src/components/ProductCard.tsx` and `src/app/shop/[slug]/page.tsx`,
   replace `<WoodGrain seed={product.seed} .../>` with a Next.js `<Image>`
   pointing at your photo.
3. Do the same on the homepage (`src/app/page.tsx`) and about page
   (`src/app/about/page.tsx`) hero images.

## Project structure

```
src/
  app/
    page.tsx                 Homepage
    shop/page.tsx             Shop gallery (all pieces)
    shop/[slug]/page.tsx       Individual product page + buy button
    about/page.tsx            The maker's story
    checkout/success/page.tsx  Post-purchase thank-you page
    checkout/cancel/page.tsx   Shown if checkout is abandoned
    api/checkout/route.ts     Creates a Stripe Checkout session
    api/webhook/route.ts      Verifies + logs Stripe webhook events
  components/                Header, Footer, ProductCard, BuyButton, WoodGrain
  data/products.ts           The entire product catalog — edit this file
  lib/stripe.ts               Stripe client setup
```

## Deploying

This is a standard Next.js app — it deploys cleanly to
[Vercel](https://vercel.com/new) (recommended, zero config) or any Node
host. Whichever you choose, set the same environment variables from
`.env.example` in your host's dashboard, and set `NEXT_PUBLIC_SITE_URL` to
your real domain so Stripe redirects work correctly.

```bash
npm run build
npm start
```
