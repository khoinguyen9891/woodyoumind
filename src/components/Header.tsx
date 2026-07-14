import Link from "next/link";
import { SHOP_NAME } from "@/data/products";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-oak/20 bg-linen/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-bark hover:text-ember transition-colors"
        >
          {SHOP_NAME}
        </Link>
        <nav className="flex items-center gap-6 font-sans text-sm text-walnut">
          <Link href="/shop" className="hover:text-ember transition-colors">
            Shop
          </Link>
          <Link href="/about" className="hover:text-ember transition-colors">
            The Workshop
          </Link>
        </nav>
      </div>
    </header>
  );
}
