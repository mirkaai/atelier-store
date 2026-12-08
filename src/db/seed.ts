// Loads the sample catalog into the database. Idempotent: rows are upserted by
// slug, so re-running converges on the data in ./seed-data.ts.
// Run with: npm run db:seed

import { getTableColumns, sql, type SQL } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { db } from "@/db";
import { categories, products, productStock } from "@/db/schema";
import { categories as seedCategories, products as seedProducts } from "./seed-data";

/** `SET col = excluded.col` for every listed column, for multi-row upserts. */
function excluded<T extends PgTable>(table: T, keys: (keyof T["_"]["columns"])[]) {
  const columns = getTableColumns(table);
  return Object.fromEntries(
    keys.map((key) => [key, sql.raw(`excluded."${columns[key as string].name}"`)]),
  ) as Record<keyof T["_"]["columns"], SQL>;
}

async function main() {
  const categoryRows = await db
    .insert(categories)
    .values(Object.values(seedCategories))
    .onConflictDoUpdate({ target: categories.slug, set: excluded(categories, ["label"]) })
    .returning({ id: categories.id, slug: categories.slug });
  const categoryId = new Map(categoryRows.map((row) => [row.slug, row.id]));

  // Seed products are listed newest first; space created_at a minute apart to keep that order.
  const now = Date.now();
  const productRows = await db
    .insert(products)
    .values(
      seedProducts.map((product, index) => ({
        slug: product.slug,
        categoryId: categoryId.get(product.category.slug)!,
        name: product.name,
        material: product.material,
        colour: product.colour,
        description: product.description,
        details: product.details,
        priceCents: Math.round(product.price * 100),
        badge: product.badge ?? null,
        sizes: product.sizes ?? null,
        soldOutSizes: product.soldOutSizes ?? [],
        images: product.images,
        createdAt: new Date(now - index * 60_000),
      })),
    )
    .onConflictDoUpdate({
      target: products.slug,
      set: {
        ...excluded(products, [
          "categoryId",
          "name",
          "material",
          "colour",
          "description",
          "details",
          "priceCents",
          "badge",
          "sizes",
          "soldOutSizes",
          "images",
          "createdAt",
        ]),
        updatedAt: sql`now()`,
      },
    })
    .returning({ id: products.id, slug: products.slug });
  const productId = new Map(productRows.map((row) => [row.slug, row.id]));

  await db
    .insert(productStock)
    .values(seedProducts.map((product) => ({ productId: productId.get(product.slug)!, quantity: product.stock })))
    .onConflictDoUpdate({
      target: productStock.productId,
      set: { ...excluded(productStock, ["quantity"]), updatedAt: sql`now()` },
    });

  console.log(`Seeded ${categoryRows.length} categories, ${productRows.length} products and their stock.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
