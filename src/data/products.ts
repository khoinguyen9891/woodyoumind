export type Product = {
  slug: string;
  name: string;
  wood: string;
  dimensions: string;
  priceCents: number;
  /** Short line shown on cards and hero. */
  tagline: string;
  /** Longer, first-person story shown on the product page. */
  story: string;
  /** Deterministic seed for the placeholder grain artwork. Swap for real photo paths later. */
  seed: number;
  featured?: boolean;
  sold?: boolean;
};

export const SHOP_NAME = "Wood You Mind";

export const products: Product[] = [
  {
    slug: "quiet-owl",
    name: "The Quiet Owl",
    wood: "Black walnut, hand-oiled",
    dimensions: '9" tall x 5" wide x 4" deep',
    priceCents: 24000,
    tagline: "Carved from a fallen limb, this one watched me back the whole time.",
    story:
      "This piece came from a walnut limb that came down in a spring storm two doors over. I let it dry for a year before I ever picked up a gouge. The owl found itself somewhere around hour six — I was just following the grain and there it was, looking right at me. Finished with three coats of hand-rubbed oil, so the more you hold it, the warmer the wood gets.",
    seed: 12,
    featured: true,
  },
  {
    slug: "river-bend-bowl",
    name: "River Bend Bowl",
    wood: "Spalted maple",
    dimensions: '4" tall x 11" diameter',
    priceCents: 18500,
    tagline: "Turned thin enough to glow when you hold it up to the window.",
    story:
      "Spalted maple is a gift from fungus and time — those dark lines are the wood healing itself, and no two boards ever draw the same map. I turned this one on the lathe until the walls were thin enough to let light through at the rim. It's food-safe, but honestly, most folks just leave it out to catch the afternoon sun.",
    seed: 27,
    featured: true,
  },
  {
    slug: "sleeping-fox",
    name: "Sleeping Fox",
    wood: "Cherry",
    dimensions: '6" long x 3" tall x 3" wide',
    priceCents: 16000,
    tagline: "Small enough for a shelf, curled up like it just found a warm spot.",
    story:
      "Cherry darkens beautifully with age and light, so this little fox will deepen in color for years on your windowsill — a slow kind of magic I never get tired of watching. I carved this one on a slow Sunday with the shop door open and the radio low. Some pieces fight you. This one didn't.",
    seed: 41,
    featured: true,
  },
  {
    slug: "standing-heron",
    name: "Standing Heron",
    wood: "Reclaimed white oak",
    dimensions: '22" tall x 6" wide x 5" deep',
    priceCents: 42000,
    tagline: "Tall, patient, and built from a barn beam older than I am.",
    story:
      "The oak for this heron came out of a barn beam a neighbor was tearing down — you can still see a few old nail holes in the base if you look close, and I left them there on purpose. It took me the better part of three weeks, mostly because I kept stopping to admire the grain. It stands watch well by a doorway or a hearth.",
    seed: 8,
  },
  {
    slug: "hollow-log-vessel",
    name: "Hollow Log Vessel",
    wood: "Ambrosia maple",
    dimensions: '10" tall x 6" diameter',
    priceCents: 21000,
    tagline: "The beetle trails in this maple look like they were drawn on purpose.",
    story:
      "Ambrosia beetles leave these blue-grey streaks behind as they tunnel through, and I always feel a little lucky when a board comes off the stack looking like this one did. Hollowed and hand-sanded through twelve grits, so the inside is nearly as soft as the outside. Good for dried flowers, or just for sitting there being beautiful.",
    seed: 33,
  },
  {
    slug: "little-bear-cub",
    name: "Little Bear Cub",
    wood: "Basswood, natural finish",
    dimensions: '5" tall x 3" wide x 3" deep',
    priceCents: 9500,
    tagline: "My first carving of the year, every year — this one's a keeper.",
    story:
      "Basswood is the friendliest wood I work with — soft under the knife, forgiving of a wandering hand. I carve a bear cub every January to shake the winter stiffness out of my fingers. This one turned out gentle enough that I couldn't bring myself to keep it in the pile of practice pieces.",
    seed: 19,
    featured: true,
  },
  {
    slug: "windfall-candle-vessel",
    name: "Windfall Candle Vessel",
    wood: "Live-edge elm",
    dimensions: '5" tall x 7" wide x 4" deep',
    priceCents: 13000,
    tagline: "Bark left on, edges left wild — the tree's shape, not mine.",
    story:
      "This is elm from a windfall tree at the edge of my property — I lost the whole thing in a storm three autumns back and I've been slowly turning the good sections into something worth keeping. I left the live edge and the bark exactly as the tree grew it. Holds a standard pillar candle, or nothing at all — it doesn't need an excuse.",
    seed: 55,
  },
  {
    slug: "loon-on-water",
    name: "Loon on Water",
    wood: "Butternut",
    dimensions: '7" long x 5" tall x 4" wide',
    priceCents: 19500,
    tagline: "Butternut carves like butter — you can feel it in the smooth of the neck.",
    story:
      "Butternut is a rare treat these days, soft and pale and just begging to hold fine detail. I based this one on the loons that call across the lake behind the shop every evening in June. Sold, once — it goes back on this shelf. This particular loon is still waiting for the right window to sit in.",
    seed: 63,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}
