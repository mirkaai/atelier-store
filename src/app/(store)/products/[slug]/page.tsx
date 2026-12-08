import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { StockStatus } from "@/components/product/stock-status";
import { SectionHeading } from "@/components/site/section-heading";
import { formatPrice, stockState } from "@/lib/catalog";
import { getProduct, getProductSlugs, getRelatedProducts } from "@/lib/products";

// Products in the database at build time are prerendered; ones added later render
// on first visit. Unknown slugs 404 via notFound().
export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Atelier`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const soldOut = stockState(product) === "out_of_stock";
  const related = await getRelatedProducts(product.slug, product.category.slug);

  return (
    <>
      <div className="container-site pt-4 pb-section lg:pt-6">
        <nav aria-label="Breadcrumb" className="mb-4 lg:mb-6">
          <ol className="breadcrumb">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href={`/${product.category.slug}`}>{product.category.label}</Link>
            </li>
            <li aria-current="page" className="text-ink">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid-pdp">
          {/* Gallery runs edge to edge on small screens */}
          <div className="-mx-gutter md:mx-0">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          <div className="flex flex-col gap-8 lg:pt-4">
            <header className="flex flex-col gap-3">
              <Link href={`/${product.category.slug}`} className="eyebrow self-start text-muted hover:text-ink">
                {product.category.label}
              </Link>
              <h1 className="heading">{product.name}</h1>
              <p className="text-body text-muted">{product.material}</p>
              <p className="price mt-2 text-body-lg">{formatPrice(product.price)}</p>
              <StockStatus product={product} />
            </header>

            <dl className="flex gap-2 text-body">
              <dt className="text-muted">Colour</dt>
              <dd>{product.colour}</dd>
            </dl>

            <PurchasePanel
              productName={product.name}
              soldOut={soldOut}
              sizes={product.sizes}
              soldOutSizes={product.soldOutSizes}
            />

            <ul className="flex flex-col gap-1 text-caption text-muted">
              <li>Complimentary express shipping and returns</li>
              <li>Free returns within 30 days</li>
            </ul>

            <div>
              <details className="accordion" open>
                <summary>Description</summary>
                <p className="accordion-body text-body">{product.description}</p>
              </details>
              <details className="accordion">
                <summary>Details &amp; care</summary>
                <ul className="accordion-body list-disc space-y-1 pl-5 text-body marker:text-subtle">
                  {product.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </details>
              <details className="accordion">
                <summary>Shipping &amp; returns</summary>
                <div className="accordion-body space-y-3 text-body">
                  <p>Complimentary express delivery in 2–4 business days, packed in our signature box.</p>
                  <p>Return or exchange any unworn piece within 30 days. We&rsquo;ll collect it from your door.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="section container-site border-t border-line">
        <SectionHeading
          id="related-title"
          kicker={product.category.label}
          title="You may also like"
          href={`/${product.category.slug}`}
          cta={`All ${product.category.label.toLowerCase()}`}
        />
        {/* 3-up between tablet and wide desktop, so hide the 4th card there */}
        <div className="grid-products md:max-xl:[&>:nth-child(4)]:hidden">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
