import { DarkModeToggle } from 'jamstacks';
import { MobileNav } from './mobile-nav';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

const NAV_ITEMS = [
  { href: '/floors/', label: 'Floors' },
  { href: '/rooms/', label: 'Rooms' },
  { href: '/samples/', label: 'Samples' },
  { href: '/measure/', label: 'Measure' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-40 bg-surface/95 backdrop-blur-xs">
      <div className="wrap flex min-h-20 flex-nowrap items-center justify-between gap-x-3 py-3 md:gap-x-4">
        <SiteLink href="/" className="min-w-0 flex-1 no-underline hover:no-underline md:flex-none md:max-w-xs lg:max-w-sm">
          <Wordmark />
        </SiteLink>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3 md:gap-5">
          <nav aria-label="Main" className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.map(item => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="page"
                className="stencil text-[0.9rem] font-bold text-ink hover:text-accent-ink"
              >
                {item.label}
              </SiteLink>
            ))}
          </nav>

          <SiteLink href="/contact/" className="button hidden md:inline-flex">
            Request a measure
          </SiteLink>

          <DarkModeToggle />
          <MobileNav />
        </div>
      </div>
      {/* Timber peg-rail rule along the bottom edge */}
      <div className="peg-rail-bar" aria-hidden="true" />
    </header>
  );
}
