// Shared catalog types and helpers, plus editorial storefront content.
// Product data lives in Postgres: query it through `@/lib/products`.
// Photography: Unsplash (https://unsplash.com/license).

const UNSPLASH_PARAMS = "?auto=format&fit=crop&w=2000&q=80";

/** Build an Unsplash URL. The query string must match `images.remotePatterns` in next.config.ts. */
export function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}${UNSPLASH_PARAMS}`;
}

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type Category = {
  slug: string;
  label: string;
};

export type ProductImage = {
  src: string;
  alt: string;
  /** Present on detail shots: a closer crop of the same photograph. */
  crop?: { position: string; zoom: number };
};

export const PRODUCT_BADGES = ["New", "Exclusive"] as const;
export type ProductBadge = (typeof PRODUCT_BADGES)[number];

export type Product = {
  slug: string;
  name: string;
  /** Short material line shown on cards and under the title. */
  material: string;
  category: Category;
  colour: string;
  /** Whole currency units (the database stores cents). */
  price: number;
  /** Units available. 0 = sold out, 1–3 = low stock. */
  stock: number;
  sizes?: string[];
  soldOutSizes?: string[];
  badge?: ProductBadge;
  description: string;
  details: string[];
  images: ProductImage[];
};

export type StockState = "in_stock" | "low_stock" | "out_of_stock";

export const LOW_STOCK_THRESHOLD = 3;

export function stockState(product: Pick<Product, "stock">): StockState {
  if (product.stock <= 0) return "out_of_stock";
  if (product.stock <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
}

/* -------------------------------------------------------------------------- */
/* Editorial content                                                          */
/* -------------------------------------------------------------------------- */

export type Collection = {
  slug: string;
  title: string;
  kicker: string;
  image: string;
  alt: string;
};

export const hero = {
  kicker: "Autumn–Winter 2026",
  title: "The Quiet Season",
  body: "Soft tailoring, sculpted leather and pieces made to be lived in.",
  href: "/collections/autumn-winter",
  cta: "Discover the collection",
  image: unsplash("1581044777550-4cfa60707c03"),
  alt: "Woman in a pink ruffled dress standing in a golden field",
};

export const collections: Collection[] = [
  {
    slug: "women",
    title: "Women",
    kicker: "Ready-to-wear",
    image: unsplash("1617019114583-affb34d1b3cd"),
    alt: "Woman in an ivory trench coat and sunglasses outdoors",
  },
  {
    slug: "men",
    title: "Men",
    kicker: "Tailoring",
    image: unsplash("1617137968427-85924c800a22"),
    alt: "Man in a navy suit walking past a glass building",
  },
  {
    slug: "bags",
    title: "Bags",
    kicker: "Leather goods",
    image: unsplash("1598532163257-ae3c6b2524b6"),
    alt: "Cognac woven leather tote with a gold chain",
  },
];

export const editorial = {
  kicker: "Craft",
  title: "Made slowly, worn for years",
  body: "Every piece begins in a small workshop, cut by hand from natural fibres and full-grain leather. We make fewer things, and we make them to last.",
  href: "/stories/craft",
  cta: "Read the story",
  image: unsplash("1558769132-cb1aea458c5e"),
  alt: "Neutral knitwear hanging on a wooden rail beside dried grasses",
};

export const services = [
  {
    title: "Complimentary shipping",
    body: "Free express delivery on every order, packed in our signature box.",
  },
  {
    title: "Returns within 30 days",
    body: "Return or exchange any unworn piece, collected from your door.",
  },
  {
    title: "Book an appointment",
    body: "Shop privately in a boutique or by video with a client advisor.",
  },
  {
    title: "Personalisation",
    body: "Add initials to selected leather goods, finished by hand.",
  },
];

export const navigation = [
  { label: "New in", href: "/new" },
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Bags", href: "/bags" },
  { label: "Shoes", href: "/shoes" },
  { label: "Jewellery", href: "/jewellery" },
];

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return priceFormat.format(amount);
}
