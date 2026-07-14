import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
};

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:px-10">
      <p className="font-sans text-sm tracking-[0.2em] text-oak uppercase">
        Order received
      </p>
      <h1 className="mt-3 font-serif text-4xl text-bark">
        Thank you — this one’s headed your way.
      </h1>
      <p className="mt-4 max-w-md text-walnut/80 leading-relaxed">
        I’ll start packing it carefully within the next day or two. You’ll
        get a confirmation and shipping details by email. If you have any
        questions in the meantime, just reach out — the shop’s contact
        details are in the footer.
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
