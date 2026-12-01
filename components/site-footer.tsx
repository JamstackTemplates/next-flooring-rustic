import { business, formatAddress, phoneHref } from '../content/business';
import { groupedHours } from '../lib/hours';
import { site } from '../lib/site';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

export function SiteFooter() {
  const addressLine = formatAddress(business.address);
  const tel = phoneHref(business.phone);
  const hourRows = groupedHours(business.hours);

  return (
    <footer className="mt-16">
      <div className="skirting-rule" aria-hidden="true" />
      <div className="bg-timber-boards py-12 text-timber-band-ink">
        <div className="wrap grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          {/* Brand & nav */}
          <div className="space-y-5">
            <SiteLink href="/" className="inline-block no-underline hover:no-underline">
              <Wordmark inverted />
            </SiteLink>
            {business.serviceArea ? (
              <p className="max-w-sm text-sm text-timber-band-muted">
                {business.serviceArea}
              </p>
            ) : null}
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              <SiteLink href="/floors/" className="stencil text-sm text-timber-band-ink hover:text-[#E3A666]">Floors</SiteLink>
              <SiteLink href="/rooms/" className="stencil text-sm text-timber-band-ink hover:text-[#E3A666]">Rooms</SiteLink>
              <SiteLink href="/samples/" className="stencil text-sm text-timber-band-ink hover:text-[#E3A666]">Samples</SiteLink>
              <SiteLink href="/measure/" className="stencil text-sm text-timber-band-ink hover:text-[#E3A666]">Measure</SiteLink>
              <SiteLink href="/contact/" className="stencil text-sm text-timber-band-ink hover:text-[#E3A666]">Contact</SiteLink>
            </nav>
          </div>

          {/* Pinned kraft tag: Showroom & contact */}
          <div className="bg-kraft-grain kraft-tag-card relative rounded-[3px] border-2 border-ink p-5 text-ink">
            <span
              aria-hidden="true"
              className="mx-auto mb-3 block h-3.5 w-3.5 rounded-full border-2 border-ink bg-timber-band"
            />
            <p className="stencil text-xs font-bold text-ochre">Showroom &amp; enquiries</p>
            <dl className="mt-3 space-y-2 text-sm">
              {addressLine ? (
                <div>
                  <dt className="sr-only">Address</dt>
                  <dd className="font-medium">{addressLine}</dd>
                </div>
              ) : null}
              {business.phone && tel ? (
                <div>
                  <dt className="sr-only">Phone</dt>
                  <dd>
                    <a className="kraft-link font-medium" href={tel}>{business.phone}</a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a className="kraft-link wrap-anywhere font-medium" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Pinned kraft tag: Showroom hours (hidden cleanly when blank) */}
          {hourRows.length > 0 ? (
            <div className="bg-kraft-grain kraft-tag-card relative rounded-[3px] border-2 border-ink p-5 text-ink">
              <span
                aria-hidden="true"
                className="mx-auto mb-3 block h-3.5 w-3.5 rounded-full border-2 border-ink bg-timber-band"
              />
              <p className="stencil text-xs font-bold text-ochre">Showroom hours</p>
              <dl className="mt-3 space-y-1.5 text-sm">
                {hourRows.map(row => (
                  <div key={row.days} className="flex flex-wrap justify-between gap-x-3">
                    <dt className="font-semibold">{row.days}</dt>
                    <dd>{row.times}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>

        <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-timber-band-line pt-6 text-xs text-timber-band-muted">
          <p>{site.name} · Guide prices include GST; written quotes follow an on-site measure.</p>
          <span title="Made with love by jamstacks.net">
            with <span role="img" aria-label="love">❤️</span>{' '}
            <a className="text-timber-band-ink no-underline hover:underline" href="https://jamstacks.net">
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
