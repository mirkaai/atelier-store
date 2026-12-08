// Server-side product queries. Each read is cached with Cache Components
// (`"use cache"`). After changing products or stock, call `updateTag(PRODUCTS_TAG)` in
// Server Actions, or `revalidateTag(PRODUCTS_TAG, { expire: 0 })` in Route Handlers
// (`"max"` instead of `{ expire: 0 }` if briefly stale content is fine).

import { cacheLife, cacheTag } from "next/cache";
import { desc, eq, inArray, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { categories, products, productStock } from "@/db/schema";
import type { Product } from "@/lib/catalog";

export const PRODUCTS_TAG = "products";

function productQuery() {
  return db
    .select({ product: products, category: categories, quantity: productStock.quantity })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productStock, eq(productStock.productId, products.id))
    .$dynamic();
}

type ProductRow = Awaited<ReturnType<typeof productQuery>>[number];

/** Map a database row to the storefront's `Product` shape. */
function toProduct({ product, category, quantity }: ProductRow): Product {
  return {
    slug: product.slug,
    name: product.name,
    material: product.material,
    category: { slug: category.slug, label: category.label },
    colour: product.colour,
    price: product.priceCents / 100,
    stock: quantity ?? 0,
    sizes: product.sizes ?? undefined,
    soldOutSizes: product.soldOutSizes,
    badge: product.badge ?? undefined,
    description: product.description,
    details: product.details,
    images: product.images,
  };
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await db.select({ slug: products.slug }).from(products).orderBy(desc(products.createdAt));
  return rows.map((row) => row.slug);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const [row] = await productQuery().where(eq(products.slug, slug)).limit(1);
  return row ? toProduct(row) : undefined;
}

/** Same-category pieces first, then other pieces, newest first, excluding the product itself. */
export async function getRelatedProducts(slug: string, categorySlug: string, limit = 4): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await productQuery()
    .where(ne(products.slug, slug))
    .orderBy(desc(sql`${categories.slug} = ${categorySlug}`), desc(products.createdAt))
    .limit(limit);
  return rows.map(toProduct);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await productQuery().orderBy(desc(products.createdAt)).limit(limit);
  return rows.map(toProduct);
}

export async function getProductsByCategory(categorySlugs: string[], limit = 4): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await productQuery()
    .where(inArray(categories.slug, categorySlugs))
    .orderBy(desc(products.createdAt))
    .limit(limit);
  return rows.map(toProduct);
}
