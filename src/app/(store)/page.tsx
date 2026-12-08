import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { collections, editorial, hero, services } from "@/lib/catalog";
import { getNewArrivals, getProductsByCategory } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Collections />
      <NewArrivals />
      <Editorial />
      <Accessories />
      <Services />
    </>
  );
}

/** Full-bleed campaign image, capped to the first viewport on large screens. */
function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="media media-hero scrim w-full lg:max-h-[calc(100svh-var(--header-h)-var(--announce-h))] lg:min-h-[36rem]">
        <Image
          src={hero.image}
          alt={hero.alt}
          fill
          preload
          sizes="100vw"
          className="object-[center_30%]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10 text-white">
        <div className="container-site pb-10 lg:pb-16">
          <p className="eyebrow">{hero.kicker}</p>
          <h1 id="hero-title" className="display mt-4 max-w-[12ch]">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-md text-body-lg text-white/85">{hero.body}</p>
          <Link href={hero.href} className="btn btn-on-media mt-8 w-full sm:w-auto">
            {hero.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section container-prose text-center">
      <p className="eyebrow text-muted">The house of Atelier</p>
      <p className="mt-6 text-[clamp(1.25rem,1rem+1vw,1.75rem)] leading-snug font-light">
        Considered clothing and leather goods, designed in our studio and finished by hand in small workshops.
      </p>
    </section>
  );
}

function Collections() {
  return (
    <section aria-labelledby="collections-title" className="pb-section">
      <h2 id="collections-title" className="sr-only">
        Shop by collection
      </h2>
      <ul className="grid grid-cols-1 gap-1 md:grid-cols-3">
        {collections.map((collection, index) => (
          <li key={collection.slug}>
            <Link href={`/${collection.slug}`} className="group relative block">
              <div className="media media-portrait scrim">
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  preload={index === 0}
                  sizes="(min-width: 48rem) 33vw, 100vw"
                  className="transition-transform duration-[var(--duration-slow)] ease-soft group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white lg:p-8">
                <p className="eyebrow text-white/80">{collection.kicker}</p>
                <p className="heading mt-2">{collection.title}</p>
                <span className="link-cta mt-4">Shop now</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function NewArrivals() {
  const newArrivals = await getNewArrivals();
  return (
    <section aria-labelledby="new-arrivals" className="section container-site pt-0">
      <SectionHeading id="new-arrivals" kicker="Just in" title="New arrivals" href="/new" cta="View all" />
      <div className="grid-products">
        {newArrivals.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}

/** Image + story, side by side from tablet up; text panel on the warm surface. */
function Editorial() {
  return (
    <section aria-labelledby="editorial-title" className="grid-split">
      <div className="media media-portrait md:aspect-auto md:min-h-[40rem]">
        <Image src={editorial.image} alt={editorial.alt} fill sizes="(min-width: 48rem) 50vw, 100vw" />
      </div>
      <div className="flex items-center bg-surface px-gutter py-16 md:px-12 lg:px-20">
        <div className="max-w-md">
          <p className="eyebrow text-muted">{editorial.kicker}</p>
          <h2 id="editorial-title" className="heading mt-4">
            {editorial.title}
          </h2>
          <p className="mt-6 text-body-lg text-ink-soft">{editorial.body}</p>
          <Link href={editorial.href} className="btn btn-secondary mt-10">
            {editorial.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Swipeable rail on small screens; all four visible from desktop. */
async function Accessories() {
  const accessories = await getProductsByCategory(["eyewear", "jewellery"], 4);
  return (
    <section aria-labelledby="accessories-title" className="section container-site">
      <SectionHeading id="accessories-title" kicker="Accessories" title="Finishing touches" href="/jewellery" cta="Shop jewellery" />
      <div className="rail -mx-gutter scroll-px-gutter px-gutter md:mx-0 md:scroll-px-0 md:px-0">
        {accessories.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            sizes="(min-width: 80rem) 25vw, (min-width: 48rem) 33vw, 72vw"
          />
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section aria-labelledby="services-title" className="border-t border-line">
      <div className="container-site section-tight">
        <h2 id="services-title" className="sr-only">
          Client services
        </h2>
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title}>
              <h3 className="label">{service.title}</h3>
              <p className="mt-3 max-w-xs text-body text-muted">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
