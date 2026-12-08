// Sample catalog loaded by `npm run db:seed`. Photography: Unsplash (https://unsplash.com/license).
// Image URLs are built with `unsplash()` so they match `images.remotePatterns` in next.config.ts.
// Products are listed newest first: the seed sets `created_at` from this order.

import { unsplash, type Category, type Product, type ProductImage } from "@/lib/catalog";

export const categories = {
  bags: { slug: "bags", label: "Bags" },
  readyToWear: { slug: "ready-to-wear", label: "Ready-to-wear" },
  shoes: { slug: "shoes", label: "Shoes" },
  jewellery: { slug: "jewellery", label: "Jewellery" },
  eyewear: { slug: "eyewear", label: "Eyewear" },
} satisfies Record<string, Category>;

/** Full shot plus a closer detail crop of the same photograph. */
function shots(id: string, alt: string, detail: { position: string; zoom?: number; alt: string }): ProductImage[] {
  const src = unsplash(id);
  return [
    { src, alt },
    { src, alt: detail.alt, crop: { position: detail.position, zoom: detail.zoom ?? 1.8 } },
  ];
}

export const products: Product[] = [
  {
    slug: "woven-chain-tote",
    name: "Woven chain tote",
    material: "Hand-woven calfskin",
    category: categories.bags,
    colour: "Cognac",
    price: 2450,
    stock: 8,
    badge: "New",
    description:
      "A soft, generous tote woven by hand from wide strips of calfskin. A detachable gold-tone chain adds a second way to carry it, and the unlined interior keeps it light.",
    details: [
      "Calfskin, hand-woven",
      "Detachable gold-tone chain",
      "Magnetic closure, inner zip pocket",
      "W 42 × H 30 × D 14 cm",
      "Made in Italy",
    ],
    images: shots("1598532163257-ae3c6b2524b6", "Cognac woven leather tote with a gold chain", {
      position: "55% 45%",
      alt: "Detail of the woven leather and chain",
    }),
  },
  {
    slug: "fog-mini-satchel",
    name: "Fog mini satchel",
    material: "Pebbled leather, brass buckles",
    category: categories.bags,
    colour: "Fog grey",
    price: 1290,
    stock: 5,
    badge: "New",
    description:
      "A compact satchel with a structured flap, twin buckle straps and a top handle. Carry it by hand or wear it cross-body on the adjustable strap.",
    details: [
      "Pebbled calfskin",
      "Brass-finish buckles",
      "Adjustable, detachable shoulder strap",
      "W 22 × H 17 × D 8 cm",
      "Made in Italy",
    ],
    images: shots("1605733513597-a8f8341084e6", "Small grey leather satchel with two brass buckles", {
      position: "50% 62%",
      alt: "Detail of the brass buckles",
    }),
  },
  {
    slug: "moto-leather-jacket",
    name: "Moto leather jacket",
    material: "Lambskin, silver hardware",
    category: categories.readyToWear,
    colour: "Black",
    price: 3200,
    stock: 6,
    sizes: ["XS", "S", "M", "L", "XL"],
    soldOutSizes: ["XS"],
    description:
      "Our take on the classic biker: supple lambskin, an asymmetric zip and a close, shoulder-defining cut that softens with wear.",
    details: [
      "100% lambskin; lining 100% cupro",
      "Asymmetric front zip, zipped cuffs",
      "Regular fit, true to size",
      "Specialist leather clean only",
      "Made in Portugal",
    ],
    images: shots("1551028719-00167b16eac5", "Black leather biker jacket laid flat", {
      position: "45% 40%",
      alt: "Detail of the collar and zip",
    }),
  },
  {
    slug: "copper-bomber",
    name: "Copper bomber",
    material: "Technical satin",
    category: categories.readyToWear,
    colour: "Copper",
    price: 1450,
    stock: 3,
    sizes: ["XS", "S", "M", "L", "XL"],
    soldOutSizes: ["S", "XL"],
    badge: "Exclusive",
    description:
      "A lightweight bomber in a fluid technical satin with a soft sheen. Ribbed trims and a two-way zip keep it easy over tailoring or knitwear.",
    details: [
      "100% polyamide satin",
      "Ribbed collar, cuffs and hem",
      "Relaxed fit — consider sizing down",
      "Machine wash cold, gentle cycle",
      "Made in Portugal",
    ],
    images: shots("1591047139829-d91aecb6caea", "Copper-coloured bomber jacket on a hanger", {
      position: "50% 30%",
      alt: "Detail of the ribbed collar",
    }),
  },
  {
    slug: "lagoon-satchel",
    name: "Lagoon satchel",
    material: "Grained leather",
    category: categories.bags,
    colour: "Lagoon teal",
    price: 2150,
    stock: 2,
    description:
      "A structured top-handle bag in deep teal grained leather, closed with a polished push-lock. Sized for the everyday essentials.",
    details: [
      "Grained calfskin",
      "Gold-tone push-lock closure",
      "Detachable shoulder strap",
      "W 28 × H 21 × D 11 cm",
      "Made in Italy",
    ],
    images: shots("1594223274512-ad4803739b7c", "Teal leather satchel with a gold clasp", {
      position: "58% 62%",
      alt: "Detail of the push-lock clasp",
    }),
  },
  {
    slug: "blush-chain-bag",
    name: "Blush chain bag",
    material: "Smooth leather, chain strap",
    category: categories.bags,
    colour: "Blush",
    price: 1650,
    stock: 0,
    description:
      "A slim flap bag in smooth blush leather with a contrast chevron, carried on a fine chain strap that doubles for shoulder or cross-body wear.",
    details: [
      "Smooth calfskin with contrast inlay",
      "Fine chain strap, 110 cm drop",
      "Magnetic flap closure",
      "W 23 × H 15 × D 6 cm",
      "Made in Italy",
    ],
    images: shots("1566150905458-1bf1fc113f0d", "Pale pink shoulder bag with a chain strap", {
      position: "50% 40%",
      alt: "Detail of the chevron inlay",
    }),
  },
  {
    slug: "floral-pump",
    name: "Floral pump 105",
    material: "Printed satin",
    category: categories.shoes,
    colour: "Blue floral",
    price: 890,
    stock: 7,
    sizes: ["36", "37", "38", "39", "40", "41"],
    soldOutSizes: ["36"],
    badge: "New",
    description:
      "A pointed pump on a 105 mm stiletto, covered in a painterly floral satin. Leather-lined with a lightly padded footbed.",
    details: [
      "Printed silk-satin upper",
      "Leather lining and sole",
      "Heel height 105 mm",
      "Fits true to size",
      "Made in Italy",
    ],
    images: shots("1543163521-1bf539c55dd2", "Blue floral high-heeled pumps", {
      position: "60% 30%",
      alt: "Detail of the floral print",
    }),
  },
  {
    slug: "cognac-derby",
    name: "Cognac derby",
    material: "Hand-burnished leather",
    category: categories.shoes,
    colour: "Cognac",
    price: 980,
    stock: 10,
    sizes: ["40", "41", "42", "43", "44", "45"],
    description:
      "A Goodyear-welted derby with a rounded toe, hand-burnished to bring depth to the cognac leather. It will take on more character with every wear.",
    details: [
      "Calf leather, hand-burnished",
      "Goodyear-welted leather sole",
      "Fits true to size",
      "Made in Portugal",
    ],
    images: shots("1614252235316-8c857d38b5f4", "Close-up of brown leather derby shoes", {
      position: "40% 35%",
      zoom: 1.6,
      alt: "Detail of the laces and burnished leather",
    }),
  },
  {
    slug: "round-sunglasses",
    name: "Round metal sunglasses",
    material: "Gold-tone frame",
    category: categories.eyewear,
    colour: "Gold / green",
    price: 520,
    stock: 12,
    description:
      "Fine round frames in brushed gold-tone metal with bottle-green mineral lenses. Adjustable nose pads for a comfortable fit.",
    details: ["Gold-tone metal frame", "Green mineral glass lenses, 100% UV protection", "Lens width 49 mm", "Comes with leather case", "Made in Japan"],
    images: shots("1511499767150-a48a237f0083", "Round gold sunglasses with green lenses", {
      position: "35% 50%",
      alt: "Detail of the lens and bridge",
    }),
  },
  {
    slug: "pearl-strand",
    name: "Pearl strand necklace",
    material: "Freshwater pearls",
    category: categories.jewellery,
    colour: "Ivory",
    price: 1350,
    stock: 4,
    description:
      "A single strand of hand-knotted freshwater pearls, finished with a sculpted silver clasp that can be worn at the front.",
    details: ["Freshwater pearls, 7–7.5 mm", "Sterling silver clasp", "Length 45 cm", "Hand-knotted on silk", "Presented in a gift box"],
    images: shots("1515562141207-7a88fb7ce338", "Pearl necklace in an open jewellery box", {
      position: "60% 55%",
      alt: "Detail of the pearls and clasp",
    }),
  },
  {
    slug: "crescent-pendant",
    name: "Crescent pendant",
    material: "Gold vermeil",
    category: categories.jewellery,
    colour: "Gold",
    price: 640,
    stock: 1,
    description:
      "A crescent moon set with tiny stones, on a fine trace chain. Layer it with the crystal drop or wear it alone.",
    details: ["18k gold vermeil on sterling silver", "Adjustable chain, 40–45 cm", "Avoid contact with water and perfume", "Presented in a gift box"],
    images: shots("1599643478518-a784e5dc4c8f", "Layered gold necklaces with crescent and crystal pendants", {
      position: "50% 75%",
      alt: "Detail of the crescent pendant",
    }),
  },
  {
    slug: "sapphire-drops",
    name: "Sapphire drop earrings",
    material: "Crystal and blue stone",
    category: categories.jewellery,
    colour: "Silver / blue",
    price: 780,
    stock: 6,
    description:
      "Statement drops with a deep blue centre stone framed in pavé crystal. Surprisingly light for their size.",
    details: ["Rhodium-plated brass", "Glass crystal and blue stone", "Drop length 5 cm", "Post back", "Presented in a gift box"],
    images: shots("1535632066927-ab7c9ab60908", "Crystal drop earrings with blue stones on a leaf", {
      position: "55% 50%",
      alt: "Detail of the blue centre stone",
    }),
  },
];
