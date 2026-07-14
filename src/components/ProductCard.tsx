import Link from "next/link";
import WoodGrain from "@/components/WoodGrain";
import { formatPrice, type Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-oak/15 bg-white/40 transition-shadow hover:shadow-lg hover:shadow-bark/10"
    >
      <div className="relative aspect-[4/5] w-full">
        <WoodGrain seed={product.seed} className="h-full w-full" />
        {product.sold && (
          <span className="absolute top-3 right-3 rounded-full bg-bark/85 px-3 py-1 text-xs tracking-wide text-linen">
            Found a home
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-serif text-lg text-bark group-hover:text-ember transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-walnut/70">{product.wood}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-sm font-medium text-amber">
            {formatPrice(product.priceCents)}
          </span>
        </div>
      </div>
    </Link>
  );
}
