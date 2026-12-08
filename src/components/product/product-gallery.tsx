import Image from "next/image";
import type { ProductImage } from "@/lib/catalog";

/**
 * Mobile/tablet: full-width swipeable strip with snap points.
 * Desktop: large images stacked vertically beside the sticky info panel.
 */
export function ProductGallery({ images, productName }: { images: ProductImage[]; productName: string }) {
  return (
    <section aria-label={`${productName} images`} className="gallery">
      {images.map((image, index) => (
        <figure key={`${image.src}-${index}`} className="media media-product">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload={index === 0}
            sizes="(min-width: 64rem) 60vw, 100vw"
            style={
              image.crop
                ? { transform: `scale(${image.crop.zoom})`, transformOrigin: image.crop.position }
                : undefined
            }
          />
          {images.length > 1 && (
            <figcaption className="eyebrow absolute right-3 bottom-3 bg-paper/90 px-2 py-1 lg:hidden">
              {index + 1} / {images.length}
            </figcaption>
          )}
        </figure>
      ))}
    </section>
  );
}
