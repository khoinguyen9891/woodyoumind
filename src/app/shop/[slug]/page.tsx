import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import WoodGrain from "@/components/WoodGrain";
import ProductCard from "@/components/ProductCard";
import BuyButton from "@/components/BuyButton";
import { formatPrice, getProductBySlug, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — handmade wood sculpture`,
    description: product.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const others = products
    .filter((p) => p.slug !== product.slug && !p.sold)
    .slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10">
      <Link
        href="/shop"
        className="text-sm font-medium text-walnut hover:text-ember"
      >
        ← Back to the shop
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-lg">
          <WoodGrain seed={product.seed} className="h-full w-full" />
          {product.sold && (
            <span className="absolute top-4 right-4 rounded-full bg-bark/85 px-3 py-1 text-xs tracking-wide text-linen">
              Found a home
            </span>
          )}
        </div>

        <div>
          <h1 className="font-serif text-4xl text-bark">{product.name}</h1>
          <p className="mt-2 text-lg text-oak">{product.tagline}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-oak/20 py-4 text-sm">
            <div>
              <dt className="text-walnut/60">Wood</dt>
              <dd className="mt-1 text-bark">{product.wood}</dd>
            </div>
            <div>
              <dt className="text-walnut/60">Dimensions</dt>
              <dd className="mt-1 text-bark">{product.dimensions}</dd>
            </div>
          </dl>

          <p className="mt-6 leading-relaxed text-walnut/90">
            {product.story}
          </p>

          <div className="mt-8 flex items-center gap-6">
            <span className="font-serif text-3xl text-bark">
              {formatPrice(product.priceCents)}
            </span>
          </div>

          <div className="mt-6">
            {product.sold ? (
              <div className="rounded-lg border border-oak/20 bg-sawdust/60 px-6 py-4">
                <p className="font-medium text-bark">
                  This piece has already found its home.
                </p>
                <p className="mt-1 text-sm text-walnut/70">
                  Since every sculpture is one-of-a-kind, this exact one
                  isn’t coming back — but there’s more like it waiting on
                  the bench.
                </p>
              </div>
            ) : (
              <BuyButton slug={product.slug} />
            )}
          </div>

          <p className="mt-4 text-xs text-walnut/50">
            Ships carefully packed within 5 business days. Questions before
            you buy? Reach out — see the footer for how.
          </p>
        </div>
      </div>

      {others.length > 0 && (
        <div className="mt-20">
          <h2 className="font-serif text-2xl text-bark">
            Other pieces from the shop
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
