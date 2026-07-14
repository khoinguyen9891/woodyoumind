import { SHOP_NAME } from "@/data/products";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-oak/20 bg-bark text-sawdust">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-serif text-lg text-linen">{SHOP_NAME}</p>
            <p className="mt-2 max-w-xs text-sm text-sawdust/70">
              One pair of hands, one workshop, one piece of wood at a time.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium tracking-wide text-linen/90 uppercase">
              Say hello
            </p>
            <ul className="mt-2 space-y-1 text-sm text-sawdust/70">
              <li>hello@woodyoumind.shop</li>
              <li>@woodyoumind on Instagram</li>
              <li>Open by appointment — come by the shop</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium tracking-wide text-linen/90 uppercase">
              A note
            </p>
            <p className="mt-2 text-sm text-sawdust/70">
              Every piece here is carved by hand and one-of-a-kind. Once it’s
              gone, it’s gone — but there’s always more waiting in the wood
              pile.
            </p>
          </div>
        </div>
        <p className="mt-10 text-xs text-sawdust/50">
          © {new Date().getFullYear()} {SHOP_NAME}. Made in the shop, not the
          cloud.
        </p>
      </div>
    </footer>
  );
}
