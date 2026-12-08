import Link from "next/link";
import { navigation } from "@/lib/catalog";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/icons";

export function AnnouncementBar() {
  return (
    <div className="theme-inverse flex h-announce items-center justify-center px-gutter">
      <p className="eyebrow truncate">
        <span className="sm:hidden">Complimentary shipping &amp; returns</span>
        <span className="hidden sm:inline">Complimentary express shipping and returns on every order</span>
      </p>
    </div>
  );
}

export function Wordmark() {
  return (
    <Link href="/" aria-label="Atelier — home" className="block text-lg font-medium tracking-[0.42em] uppercase lg:text-xl">
      Atelier
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container-site header-grid">
        {/* Left: mobile menu + search / desktop navigation */}
        <div className="flex h-full items-center">
          <details className="group lg:hidden">
            <summary className="btn-icon -ml-3 list-none [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <MenuIcon className="group-open:hidden" />
              <CloseIcon className="hidden group-open:block" />
            </summary>
            <nav
              aria-label="Main"
              className="absolute inset-x-0 top-full h-[calc(100svh-var(--header-h))] overflow-y-auto border-t border-line bg-paper"
            >
              <ul className="container-site divide-y divide-line">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="label flex h-14 items-center">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="container-site mt-8 flex flex-col gap-4">
                <Link href="/account" className="link-cta self-start">Sign in</Link>
                <Link href="/contact" className="link-cta self-start">Contact us</Link>
              </div>
            </nav>
          </details>
          <Link href="/search" aria-label="Search" className="btn-icon lg:hidden">
            <SearchIcon />
          </Link>

          <nav aria-label="Main" className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-7">
              {navigation.map((item) => (
                <li key={item.href} className="h-full">
                  <Link href={item.href} className="link-nav">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Wordmark />

        {/* Right: utilities */}
        <div className="-mr-3 flex items-center justify-end">
          <Link href="/search" aria-label="Search" className="btn-icon hidden lg:inline-flex">
            <SearchIcon />
          </Link>
          <Link href="/account" aria-label="Account" className="btn-icon hidden sm:inline-flex">
            <UserIcon />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className="btn-icon hidden sm:inline-flex">
            <HeartIcon />
          </Link>
          <Link href="/bag" aria-label="Shopping bag, 0 items" className="btn-icon relative">
            <BagIcon />
            <span className="absolute top-2 right-1.5 grid size-4 place-items-center rounded-full bg-ink text-[0.625rem] leading-none text-paper">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
