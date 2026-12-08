import Image from "next/image";
import Link from "next/link";
import { formatPrice, stockState, type Product } from "@/lib/catalog";
import { WishlistButton } from "./wishlist-button";

type ProductCardProps = {
  product: Product;
  /** `sizes` hint for the image; defaults to the 2 → 3 → 4 column product grid. */
  sizes?: string;
};

export function ProductCard({
  product,
  sizes = "(min-width: 80rem) 25vw, (min-width: 48rem) 33vw, 50vw",
}: ProductCardProps) {
  const href = `/products/${product.slug}`;
  const image = product.images[0];
  const soldOut = stockState(product) === "out_of_stock";
  const badge = soldOut ? "Sold out" : product.badge;

  return (
    <article className="group relative">
      <div className="media media-product">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={`transition-transform duration-[var(--duration-slow)] ease-soft group-hover:scale-[1.03] ${soldOut ? "opacity-70" : ""}`}
        />
      </div>

      {badge && <span className="eyebrow absolute top-3 left-3 bg-paper/90 px-2 py-1">{badge}</span>}
      {/* Sits above the card's stretched link */}
      <div className="absolute top-2 right-2 z-10">
        <WishlistButton productName={product.name} />
      </div>

      <div className="mt-3 flex flex-col gap-0.5 px-1 sm:mt-4">
        <h3 className="text-body">
          <Link href={href} className="after:absolute after:inset-0 hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="text-caption text-muted">{product.material}</p>
        <p className="price mt-1">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
