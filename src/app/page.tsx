import Link from "next/link";
import WoodGrain from "@/components/WoodGrain";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/data/products";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      <section className="relative overflow-hidden">
        <WoodGrain seed={3} className="absolute inset-0 h-full w-full" showBadge={false} />
        <div className="absolute inset-0 bg-bark/55" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-28 sm:px-10 sm:py-36">
          <p className="font-sans text-sm tracking-[0.2em] text-sawdust/80 uppercase">
            Handmade wood sculpture
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-linen sm:text-5xl">
            Step into the workshop. Take a piece of it home.
          </h1>
          <p className="max-w-xl text-lg text-sawdust/85">
            Every sculpture here started as a rough piece of wood on my
            bench — a fallen limb, a barn beam, a board with more
            character than the lumberyard knew what to do with. I carve
            them one at a time, by hand, until they’re ready to leave.
          </p>
          <Link
            href="/shop"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3 font-medium text-linen transition-colors hover:bg-ember"
          >
            See what’s on the bench
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-sans text-sm tracking-[0.2em] text-oak uppercase">
              Fresh from the shop
            </p>
            <h2 className="mt-2 font-serif text-3xl text-bark">
              A few pieces I’m proud of
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden text-sm font-medium text-walnut hover:text-ember sm:inline"
          >
            View the full shop →
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <Link
          href="/shop"
          className="mt-8 inline-block text-sm font-medium text-walnut hover:text-ember sm:hidden"
        >
          View the full shop →
        </Link>
      </section>

      <section className="border-t border-oak/20 bg-sawdust/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:px-10 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <WoodGrain seed={71} className="h-full w-full" showBadge={false} />
          </div>
          <div>
            <p className="font-sans text-sm tracking-[0.2em] text-oak uppercase">
              Why I do this
            </p>
            <h2 className="mt-2 font-serif text-3xl text-bark">
              The workshop is my temple.
            </h2>
            <p className="mt-4 text-walnut/90 leading-relaxed">
              Sawdust in the air, a block of wood on the bench, and nowhere
              else to be — that’s about as close to still as I get. I’m not
              trying to make wood look like something else. I’m trying to
              find what’s already in it and get out of the way.
            </p>
            <p className="mt-4 text-walnut/90 leading-relaxed">
              If you buy a piece from me, you’re not just getting an
              object. You’re getting a few weeks of someone’s quiet,
              patient attention. I hope you can feel that when you hold it.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ember hover:text-amber"
            >
              More about the shop and how I work →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
