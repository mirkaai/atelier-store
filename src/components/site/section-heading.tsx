import Link from "next/link";

/** Eyebrow + heading on the left, optional CTA link on the right. */
export function SectionHeading({
  id,
  kicker,
  title,
  href,
  cta,
}: {
  id: string;
  kicker: string;
  title: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 lg:mb-12">
      <div>
        <p className="eyebrow text-muted">{kicker}</p>
        <h2 id={id} className="heading mt-3">
          {title}
        </h2>
      </div>
      {href && cta && (
        <Link href={href} className="link-cta shrink-0">
          {cta}
        </Link>
      )}
    </div>
  );
}
