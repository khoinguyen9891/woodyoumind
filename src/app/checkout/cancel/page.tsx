import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Checkout canceled",
};

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
      <p className="font-sans text-sm tracking-[0.2em] text-oak uppercase">
        No worries
      </p>
      <h1 className="mt-3 font-serif text-4xl text-bark">
        Checkout canceled — nothing was charged.
      </h1>
      <p className="mt-4 max-w-md text-walnut/80 leading-relaxed">
        The piece is still on the bench whenever you’re ready. Take your
        time.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3 font-medium text-linen transition-colors hover:bg-ember"
      >
        Back to the shop
      </Link>
    </div>
  );
}
