'use client';

import { useState } from 'react';
import { SiteLink } from './site-link';

const NAV_ITEMS = [
  { href: '/floors/', label: 'Floors' },
  { href: '/rooms/', label: 'Rooms' },
  { href: '/samples/', label: 'Samples' },
  { href: '/measure/', label: 'Measure' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        onClick={() => setOpen(prev => !prev)}
        className="stencil inline-flex min-h-11 items-center gap-2 rounded-ui border-2 border-ink bg-surface px-3 py-1.5 text-sm font-bold text-ink"
      >
        <span>{open ? 'Close' : 'Menu'}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 stroke-current" strokeWidth="2.2">
          {open ? (
            <path d="M4 4l12 12M16 4L4 16" strokeLinecap="round" />
          ) : (
            <path d="M3 5h14M3 10h14M3 15h14" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-menu-panel"
          className="bg-kraft-grain absolute inset-x-0 top-full z-50 border-b-2 border-ink shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="wrap grid gap-2 py-5">
            {NAV_ITEMS.map(item => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="page"
                onClick={() => setOpen(false)}
                className="stencil block rounded-ui px-3 py-2.5 text-base font-bold text-ink hover:bg-surface/60"
              >
                {item.label}
              </SiteLink>
            ))}
            <div className="pt-2">
              <SiteLink
                href="/contact/"
                onClick={() => setOpen(false)}
                className="button w-full"
              >
                Request a measure
              </SiteLink>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
