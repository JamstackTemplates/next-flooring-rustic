import type { Metadata } from 'next';
import { ShowroomIcon } from '../../components/art/showroom-art';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { KraftTag } from '../../components/kraft-tag';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { business, formatAddress, phoneHref } from '../../content/business';
import { groupedHours } from '../../lib/hours';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const addressLine = formatAddress(business.address);
  const tel = phoneHref(business.phone);
  const hourRows = groupedHours(business.hours);

  return (
    <>
      <PageHead eyebrow="Contact" title={business.enquiries.title} art="contact">
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="wrap grid items-start gap-10 pb-16 md:grid-cols-[0.92fr_1.15fr]">
        {/* Left (and first on 390px): Kraft swing tag with contact details & useful-to-include */}
        <aside aria-label="Contact details and enquiry checklist">
          <KraftTag>
            <div className="space-y-4">
              <div>
                <p className="stencil text-xs font-bold text-ochre">Email</p>
                <div className="mt-1 flex items-center gap-2">
                  <ShowroomIcon name="mail" className="h-4 w-4 shrink-0 text-ochre" />
                  <a
                    className="kraft-link wrap-anywhere font-semibold"
                    href={`mailto:${business.email}`}
                  >
                    {business.email}
                  </a>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </div>

              {business.phone && tel ? (
                <div className="border-t border-ink/20 pt-3">
                  <p className="stencil text-xs font-bold text-ochre">Phone</p>
                  <div className="mt-1 flex items-center gap-2">
                    <ShowroomIcon name="phone" className="h-4 w-4 shrink-0 text-ochre" />
                    <a className="kraft-link font-semibold" href={tel}>
                      {business.phone}
                    </a>
                  </div>
                </div>
              ) : null}

              {addressLine ? (
                <div className="border-t border-ink/20 pt-3">
                  <p className="stencil text-xs font-bold text-ochre">Showroom</p>
                  <div className="mt-1 flex items-start gap-2">
                    <ShowroomIcon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-ochre" />
                    <p className="text-sm font-medium text-ink">{addressLine}</p>
                  </div>
                </div>
              ) : null}

              {hourRows.length > 0 ? (
                <div className="border-t border-ink/20 pt-3 text-sm">
                  <div className="mb-2">
                    <OpenBadge hours={business.hours} />
                  </div>
                  <dl className="space-y-1">
                    {hourRows.map(row => (
                      <div key={row.days} className="flex flex-wrap justify-between gap-2">
                        <dt className="font-medium">{row.days}</dt>
                        <dd>{row.times}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              <div className="border-t border-ink/20 pt-4">
                <h2 className="font-display text-lg text-ink">Useful to include in your message</h2>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-ink/90">
                  {business.enquiries.usefulToInclude.map(tip => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </KraftTag>
        </aside>

        {/* Right: Hosted Jamstacks form or email fallback in a raised limewash panel */}
        <section aria-label="Enquiry form" className="overflow-hidden rounded-[4px] border-2 border-ink bg-surface shadow-sm">
          <div className="skirting-rule" aria-hidden="true" />
          <div className="p-6 sm:p-8">
            <p className="eyebrow">Measure &amp; sample enquiry</p>
            <h2 className="mt-1 font-display text-2xl text-ink">Send your enquiry</h2>
            <p className="mt-2 text-sm text-muted">
              Use this form for on-site measure requests, free sample packs or product questions.
              Measure visits, samples and quotes are enquiries until we reply.
            </p>

            <div className="mt-6">
              {hosted ? (
                <JamstacksSupportForm
                  siteId={site.jamstacksSite}
                  embedUrl={site.jamstacksEmbedUrl}
                  email={business.email}
                />
              ) : (
                <div className="rounded-[3px] border-2 border-line bg-bg p-6">
                  <h3 className="font-display text-xl text-ink">Write to us directly</h3>
                  <p className="mt-2 text-sm text-muted">
                    The online enquiry form is not connected yet. Please email{' '}
                    <a className="text-link wrap-anywhere font-semibold" href={`mailto:${business.email}`}>
                      {business.email}
                    </a>{' '}
                    using the checklist alongside — it reaches the showroom just the same.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
