import type { Metadata } from 'next';
import { FloorSwatch } from '../../components/art/floor-looks';
import { ChalkLineDivider, SampleSatchelArt } from '../../components/art/showroom-art';
import { KraftTag } from '../../components/kraft-tag';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { MATERIAL_LABELS, MATERIALS, sampleFloors } from '../../content/floors';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Samples',
  description:
    'How free flooring samples work, what comes in the kraft sample satchel, and every timber, vinyl and carpet floor currently available to take home.',
  alternates: { canonical: absoluteUrl('/samples/') },
};

export default function SamplesPage() {
  const available = sampleFloors();

  return (
    <>
      <PageHead eyebrow="Take the floor home" title="Free flooring samples" art="samples">
        <p>
          See how each board and carpet square looks beside your walls and furniture in real
          morning, afternoon and lamp light.
        </p>
      </PageHead>

      {/* How samples work — 3 large numerals along a chalk line */}
      <section className="wrap pb-12" aria-labelledby="how-samples-work">
        <h2 id="how-samples-work" className="text-2xl text-ink sm:text-3xl">
          How samples work
        </h2>
        <ChalkLineDivider className="my-5" />
        <ol className="grid gap-8 md:grid-cols-3">
          <li>
            <p className="font-display text-5xl leading-none text-ochre">1</p>
            <h3 className="mt-3 font-display text-xl text-ink">Up to four free samples per request</h3>
            <p className="mt-2 text-sm text-muted">
              Mix timber boards, hybrid planks and carpet squares so you can compare tones side by
              side.
            </p>
          </li>
          <li>
            <p className="font-display text-5xl leading-none text-ochre">2</p>
            <h3 className="mt-3 font-display text-xl text-ink">Collect or have them posted</h3>
            <p className="mt-2 text-sm text-muted">
              Pick up a kraft satchel from the showroom, or include your postal address and we'll
              post them out.
            </p>
          </li>
          <li>
            <p className="font-display text-5xl leading-none text-ochre">3</p>
            <h3 className="mt-3 font-display text-xl text-ink">Keep them as long as you need</h3>
            <p className="mt-2 text-sm text-muted">
              Live with them for a week or a month; bring them out when we visit to measure.
            </p>
          </li>
        </ol>
      </section>

      {/* What's in the satchel */}
      <section
        className="bg-kraft-grain band-kraft py-16"
        aria-labelledby="satchel-heading"
      >
        <div className="wrap grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex justify-center">
            <SampleSatchelArt className="w-full max-w-sm" />
          </div>
          <div>
            <p className="eyebrow">Pack sizes</p>
            <h2 id="satchel-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
              What's in the satchel
            </h2>
            <div className="mt-5 rounded-[3px] border-2 border-ink bg-surface p-6">
              <p className="stencil text-xs font-bold text-ochre">Care &amp; sizing card</p>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="border-b border-line pb-3">
                  <dt className="font-display text-base text-ink">Timber and vinyl offcuts</dt>
                  <dd className="mt-1 text-muted">
                    Cut to about 200 × 150 mm so you can see grain movement, bevel depth and real
                    board thickness.
                  </dd>
                </div>
                <div className="border-b border-line pb-3">
                  <dt className="font-display text-base text-ink">Carpet squares</dt>
                  <dd className="mt-1 text-muted">
                    Overlocked swatches about 250 × 250 mm to feel the pile density underfoot.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-base text-ink">Printed care card</dt>
                  <dd className="mt-1 text-muted">
                    Everyday cleaning notes, floor protector tips and the guide price per m² for
                    each board in your pack.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Floors with samples — pencilled order slip */}
      <section className="wrap py-14" aria-labelledby="checklist-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Checklist · {available.length} available</p>
            <h2 id="checklist-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
              Floors with samples
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Copy up to four floor names below into your message on the Contact page.
          </p>
        </div>

        <div className="bg-lined-paper mt-8 rounded-[4px] border-2 border-ink p-6 sm:p-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {MATERIALS.map(mat => {
              const group = available.filter(f => f.material === mat);
              if (!group.length) return null;
              return (
                <div key={mat}>
                  <h3 className="stencil border-b-2 border-ink pb-2 text-base font-bold text-ochre">
                    {MATERIAL_LABELS[mat]} ({group.length})
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.map(floor => (
                      <li
                        key={floor.id}
                        className="flex items-center gap-3 rounded-[3px] border border-ink/25 bg-surface/90 p-2.5"
                      >
                        <FloorSwatch look={floor.look} idPrefix={`chk-${floor.id}`} />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-base leading-snug text-ink">
                            {floor.name}
                          </p>
                          <p className="text-xs text-muted">{floor.construction}</p>
                        </div>
                        <SiteLink
                          href={`/floors/#${floor.id}`}
                          className="text-link stencil shrink-0 text-[0.7rem] font-bold"
                        >
                          Specs
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Can't get a sample? stamped note */}
        <div className="mt-10 grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <KraftTag showString={false}>
            <p className="stencil text-xs font-bold text-ochre">Can't get a sample?</p>
            <h3 className="mt-1 font-display text-xl text-ink">
              Recycled and one-off batches are showroom-only
            </h3>
            <p className="mt-2 text-sm text-ink/90">
              Reclaimed timber varies from pack to pack in grain, nail holes and width. Rather than
              posting an unrepresentative offcut, we keep full boards from the current batch on the
              showroom floor for you to inspect in person.
            </p>
          </KraftTag>

          <div className="flex flex-col items-start gap-3 md:items-end md:text-right">
            <h3 className="font-display text-2xl text-ink">Ready to choose your four?</h3>
            <p className="text-sm text-muted">
              Send the floor names through our enquiry form and let us know whether you'll
              collect or prefer post.
            </p>
            <SiteLink href="/contact/" className="button mt-2">
              Ask for samples
            </SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
