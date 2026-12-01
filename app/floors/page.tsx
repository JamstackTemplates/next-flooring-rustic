import type { Metadata } from 'next';
import { ChalkLineDivider, UnderfootCutawayArt } from '../../components/art/showroom-art';
import { FloorsCatalogue } from '../../components/floors-catalogue';
import { PageHead } from '../../components/page-head';
import { PegRailSwap } from '../../components/peg-rail-swap';
import { SiteLink } from '../../components/site-link';
import { floors } from '../../content/floors';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Floors',
  description:
    'Timber, vinyl and carpet floors hung as showroom sample boards with guide prices per m² including GST, specifications and sample availability.',
  alternates: { canonical: absoluteUrl('/floors/') },
};

export default function FloorsPage() {
  return (
    <>
      <PageHead eyebrow="The range" title="Timber, vinyl and carpet floors" art="floors">
        <p>
          Every board in our showroom hangs with its guide price per square metre, room suitability
          and current stock status.
        </p>
      </PageHead>

      {/* Peg-rail floor swap with the full 12-floor range */}
      <section className="wrap pb-12" aria-label="Full-range peg-rail floor preview">
        <PegRailSwap
          items={floors}
          prefix="floors-rail"
          heading="Try any of the twelve floors in the room"
        />
      </section>

      {/* Sticky filter bar & hanging sample boards by material */}
      <FloorsCatalogue items={floors} />

      {/* What's under the floor cutaway band */}
      <section
        className="bg-kraft-grain band-kraft py-16 lg:py-24"
        aria-labelledby="underfoot-heading"
      >
        <div className="wrap">
          <p className="eyebrow">Cross-sections</p>
          <h2 id="underfoot-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
            What's under the floor
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink/90">
            A floor only sits quietly when the layers beneath it are right. Here is what goes down
            before the boards or carpet are laid.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="rounded-[3px] border-2 border-ink bg-surface p-5">
              <p className="stencil text-xs font-bold text-ochre">Timber</p>
              <h3 className="mt-1 font-display text-2xl text-ink">Solid &amp; engineered boards</h3>
              <div className="my-4">
                <UnderfootCutawayArt material="timber" />
              </div>
              <ol className="space-y-2 text-sm text-ink/90">
                <li>
                  <strong className="stencil text-xs text-ochre">Top:</strong> Solid hardwood or
                  engineered oak board, secret-nailed or direct-stuck.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Middle:</strong> Acoustic underlay
                  or flexible timber adhesive bed.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Barrier:</strong> Two-coat moisture
                  membrane over concrete slabs.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Base:</strong> Levelled yellow-tongue
                  over timber joists or ground slab.
                </li>
              </ol>
            </div>

            <div className="rounded-[3px] border-2 border-ink bg-surface p-5">
              <p className="stencil text-xs font-bold text-ochre">Vinyl</p>
              <h3 className="mt-1 font-display text-2xl text-ink">Hybrid planks &amp; tiles</h3>
              <div className="my-4">
                <UnderfootCutawayArt material="vinyl" />
              </div>
              <ol className="space-y-2 text-sm text-ink/90">
                <li>
                  <strong className="stencil text-xs text-ochre">Top:</strong> Waterproof rigid core
                  plank or stone-look hybrid tile.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Middle:</strong> Integrated
                  acoustic foam pad or hard-set vinyl adhesive.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Barrier:</strong> Plastic builder's
                  film or damp-proof primer where needed.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Base:</strong> Feather-finished
                  concrete slab or sanded ply underlay.
                </li>
              </ol>
            </div>

            <div className="rounded-[3px] border-2 border-ink bg-surface p-5">
              <p className="stencil text-xs font-bold text-ochre">Carpet</p>
              <h3 className="mt-1 font-display text-2xl text-ink">Wool &amp; twist broadloom</h3>
              <div className="my-4">
                <UnderfootCutawayArt material="carpet" />
              </div>
              <ol className="space-y-2 text-sm text-ink/90">
                <li>
                  <strong className="stencil text-xs text-ochre">Top:</strong> Wool loop, wool-blend
                  velour or nylon twist, power-stretched.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Middle:</strong> 10 mm high-density
                  foam or rubber underlay for warmth and bounce.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Edge:</strong> Perimeter smooth-edge
                  grippers and doorway trims.
                </li>
                <li>
                  <strong className="stencil text-xs text-ochre">Base:</strong> Clean, swept timber
                  floorboards or dry concrete slab.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Guide-price note on a pencilled paper slip */}
      <section className="wrap py-12" aria-label="Guide price note">
        <div className="bg-lined-paper mx-auto max-w-3xl rounded-[3px] border-2 border-ink p-6 sm:p-8">
          <p className="eyebrow">Guide prices</p>
          <p className="mt-2 text-lg leading-relaxed text-ink">
            Guide prices per m² including GST. Your quote follows the measure and covers
            preparation, trims and removal of old floors.
          </p>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-accent band-juniper band-closing deco-host py-14 text-on-accent">
        <div className="deco deco-chevrons text-white opacity-[0.09]" aria-hidden="true" />
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <ChalkLineDivider className="mb-3 max-w-xs opacity-75" />
            <h2 className="text-3xl text-on-accent">Shortlisted two or three boards?</h2>
            <p className="mt-2 max-w-xl text-on-accent/90">
              Send us their names and we'll bring full-size boards along when we visit to
              measure.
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
