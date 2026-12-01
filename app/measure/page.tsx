import type { Metadata } from 'next';
import {
  ChalkLineDivider,
  ShowroomIcon,
  TapeMeasureStrip,
} from '../../components/art/showroom-art';
import { KraftTag } from '../../components/kraft-tag';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Measure',
  description:
    'What happens during an on-site flooring measure, how to prepare before we arrive, our service area and answers to common measure-day questions.',
  alternates: { canonical: absoluteUrl('/measure/') },
};

const STEPS = [
  {
    mark: '01 · Enquiry',
    title: 'Send an enquiry',
    body: 'Tell us the rooms, rough size and floors you like. We reply with available days and times to arrange the visit.',
  },
  {
    mark: '02 · Visit',
    title: 'We visit and measure',
    body: 'Allow about 45 minutes. We check the subfloor, test slab moisture, measure doorways and stairs, and bring sample boards into your light.',
  },
  {
    mark: '03 · Written quote',
    title: 'Your written quote',
    body: 'We send an itemised written quote within three working days of the visit, listing boards, underlay, subfloor preparation, trims and old-floor removal.',
  },
  {
    mark: '04 · Installation',
    title: 'Install days',
    body: 'Arranged together once you accept the quote. Our own crew lays the floor and moves furniture back within reason.',
  },
] as const;

const FAQS = [
  {
    q: 'Is the measure free?',
    a: 'Yes, an on-site measure and written quote are free within our regular service area.',
  },
  {
    q: 'Do I have to decide on the day?',
    a: 'No. Take your time with the written quote and your take-home samples; nothing goes ahead until you ask us to proceed.',
  },
  {
    q: 'Can you lift old floors?',
    a: 'Yes. We can lift and dispose of old carpet, vinyl or floating floors, and we itemise that work clearly in your quote.',
  },
  {
    q: 'Do you lay over concrete slabs?',
    a: 'Yes, after a moisture test. Where a slab reads damp or uneven, we quote a moisture barrier and levelling compound before laying.',
  },
] as const;

export default function MeasurePage() {
  return (
    <>
      <PageHead eyebrow="On-site measure" title="How measure day works" art="measure">
        <p>
          Every floor behaves differently depending on the subfloor, light and doorways beneath it.
          Measuring in person keeps your quote accurate from the start.
        </p>
      </PageHead>

      {/* Four steps along a vertical tape measure */}
      <section className="wrap pb-14" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="sr-only">
          Four steps from enquiry to install
        </h2>
        <div className="grid grid-cols-[auto_1fr] gap-5 sm:gap-8">
          <div className="pt-2">
            <TapeMeasureStrip orientation="vertical" className="h-full min-h-[26rem]" />
          </div>

          <ol className="space-y-8">
            {STEPS.map(step => (
              <li
                key={step.title}
                className="rounded-[3px] border-2 border-ink bg-surface p-6 shadow-xs"
              >
                <p className="eyebrow">{step.mark}</p>
                <h3 className="mt-1 font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-2 max-w-2xl text-base text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Before we arrive & service area */}
      <section
        className="bg-kraft-grain band-kraft py-16"
        aria-labelledby="before-arrive-heading"
      >
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow">Carpenter's checklist</p>
            <h2 id="before-arrive-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
              Before we arrive
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink/90">
              No need to empty rooms for the measure. Four small things help us get clean readings:
            </p>
            <ul className="mt-6 space-y-3 rounded-[3px] border-2 border-ink bg-surface p-6 text-sm text-ink">
              <li className="flex items-start gap-3">
                <ShowroomIcon name="tape" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                <span>Clear access to doorways, corners and stairs we need to measure.</span>
              </li>
              <li className="flex items-start gap-3">
                <ShowroomIcon name="knee-pads" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                <span>Note any heavy furniture (pianos, bookcases, pool tables) that will stay in the room.</span>
              </li>
              <li className="flex items-start gap-3">
                <ShowroomIcon name="moisture-meter" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                <span>Settle pets comfortably out of the way while we run the laser and moisture meter.</span>
              </li>
              <li className="flex items-start gap-3">
                <ShowroomIcon name="trowel" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                <span>Point out any old floor you want lifted so we can check what is underneath.</span>
              </li>
            </ul>
          </div>

          {business.serviceArea ? (
            <KraftTag className="lg:mt-8">
              <div className="flex items-center gap-2 text-ochre">
                <ShowroomIcon name="pin" className="h-5 w-5" />
                <p className="stencil text-xs font-bold">Service area</p>
              </div>
              <h3 className="mt-2 font-display text-2xl text-ink">Where we measure and lay</h3>
              <p className="mt-2 text-sm text-ink/90">{business.serviceArea}</p>
              <p className="mt-3 text-xs italic text-muted">
                Just outside the usual radius? Mention your town in your enquiry and we'll let
                you know when our crew is next out your way.
              </p>
            </KraftTag>
          ) : null}
        </div>
      </section>

      {/* Measure questions — native <details> on lined paper */}
      <section className="wrap py-14" aria-labelledby="faq-heading">
        <p className="eyebrow">Common questions</p>
        <h2 id="faq-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
          Measure questions
        </h2>

        <div className="bg-lined-paper mt-6 divide-y-2 divide-ink/20 rounded-[4px] border-2 border-ink">
          {FAQS.map(item => (
            <details key={item.q} className="group p-5 sm:p-6">
              <summary className="stencil flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-ink">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="font-display text-xl text-ochre transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent band-juniper band-closing deco-host py-14 text-on-accent">
        <div className="deco deco-chevrons text-white opacity-[0.09]" aria-hidden="true" />
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <ChalkLineDivider className="mb-3 max-w-xs opacity-75" />
            <h2 className="text-3xl text-on-accent">Ready to arrange a measure visit?</h2>
            <p className="mt-2 max-w-xl text-on-accent/90">
              Send your room details and preferred days; we'll reply to arrange a time.
            </p>
          </div>
          <SiteLink href="/contact/" className="button button-on-juniper shrink-0">
            Request an on-site measure
          </SiteLink>
        </div>
      </section>
    </>
  );
}
