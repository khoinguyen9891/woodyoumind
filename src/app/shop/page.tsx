import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop — handmade wood sculpture",
  description: "Everything currently on the bench and ready for a new home.",
};

export default function ShopPage() {
  const available = products.filter((p) => !p.sold);
  const sold = products.filter((p) => p.sold);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10">
      <div className="max-w-2xl">
        <p className="font-sans text-sm tracking-[0.2em] text-oak uppercase">
          The shop
        </p>
        <h1 className="mt-2 font-serif text-4xl text-bark">
          What’s on the bench right now
        </h1>
        <p className="mt-4 text-walnut/80 leading-relaxed">
          Each piece below is one-of-a-kind — once it sells, that exact
          piece is gone for good. Prices include a note on the wood and
          roughly how it was made. If something catches your eye, click in
          for the full story.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {available.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {sold.length > 0 && (
        <div className="mt-16">
          <h2 className="font-serif text-2xl text-bark">
            Recently found homes
          </h2>
          <p className="mt-2 text-sm text-walnut/70">
            Sold, but kept here so you can see the kind of work that comes
            off the bench.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sold.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
