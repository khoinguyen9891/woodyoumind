import type { Metadata } from "next";
import Link from "next/link";
import WoodGrain from "@/components/WoodGrain";

export const metadata: Metadata = {
  title: "The Workshop — about",
  description:
    "Why I carve wood by hand, how a piece comes together, and what happens in the shop before it ever reaches the shop.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:px-10">
      <p className="font-sans text-sm tracking-[0.2em] text-oak uppercase">
        The workshop
      </p>
      <h1 className="mt-2 font-serif text-4xl text-bark">
        The workshop is my temple.
      </h1>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg">
        <WoodGrain seed={91} className="h-full w-full" showBadge={false} />
      </div>

      <div className="mt-10 space-y-6 leading-relaxed text-walnut/90">
        <p>
          I say that and I mean it plainly, not as a figure of speech.
          Somewhere along the way, this small building out back — with its
          dust and its noise and its smell of cut wood — became the place
          I go to be still. Everywhere else, my mind runs ahead of me. In
          here, it settles down to the size of the piece in front of me.
        </p>
        <p>
          I don’t set out to make a piece look a certain way. I start by
          listening to the wood — the direction of the grain, a knot that
          wants to be a knot instead of hidden, a curve already halfway
          there in the shape of the board. Most of what I do is get out of
          its way and let it become what it already had in it.
        </p>
        <p>
          A lot of the wood I use isn’t bought new. It comes from storm-felled
          limbs, an old barn beam a neighbor was tearing down, offcuts
          other woodworkers didn’t have a use for. I like that these
          pieces have a life before they meet me — it feels less like I’m
          making something and more like I’m finishing a sentence the tree
          started.
        </p>
        <p>
          Every sculpture in the shop is carved and finished entirely by
          hand — no molds, no production runs. That means each one takes
          real time, and it means no two are ever quite the same, even
          when I’m working from a shape I’ve carved before. When a piece
          sells, that exact piece is gone. I think that’s how it should
          be.
        </p>
        <p>
          If you’re ever in the area, the door’s open by appointment — come
          smell the sawdust, see what’s on the bench, and say hello. And if
          you take a piece home, I hope some small bit of that quiet comes
          with it.
        </p>
      </div>

      <div className="mt-12 rounded-lg border border-oak/20 bg-sawdust/60 p-6">
        <p className="font-serif text-lg text-bark">
          Ready to see what’s on the bench?
        </p>
        <Link
          href="/shop"
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber px-6 py-2.5 font-medium text-linen transition-colors hover:bg-ember"
        >
          Visit the shop
        </Link>
      </div>
    </div>
  );
}
