import type { Metadata } from 'next';
import {
  ChalkLineDivider,
  RoomDrawingArt,
  SampleBoardArt,
  SampleSatchelArt,
  ShowroomIcon,
  TapeMeasureStrip,
} from '../components/art/showroom-art';
import {
  ChalkSnap,
  CrateMarks,
  FloorPlanSketch,
  OffcutOutlines,
} from '../components/art/section-decor';
import { GoogleMap } from '../components/google-map';
import { Hero } from '../components/home-hero';
import { KraftTag } from '../components/kraft-tag';
import { OpenBadge } from '../components/open-badge';
import { PegRailSwap } from '../components/peg-rail-swap';
import { SiteLink } from '../components/site-link';
import {
  business,
  formatAddress,
  headline,
  introduction,
  mapQueryAddress,
  phoneHref,
} from '../content/business';
import { floorById, floors, lowestInstalledPrice } from '../content/floors';
import { featuredRooms } from '../content/rooms';
import { groupedHours } from '../lib/hours';
import { mapDirectionsUrl } from '../lib/maps';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

// Eight sample boards spanning timber, vinyl and carpet for the hero peg rail.
const HERO_FLOOR_IDS = [
  'spotted-gum-solid',
  'european-oak-herringbone',
  'blackbutt-engineered',
  'smoked-oak-wide',
  'coastal-oak-hybrid',
  'bluestone-tile-hybrid',
  'oatmeal-wool-loop',
  'charcoal-nylon-twist',
];

export default function HomePage() {
  const heroFloors = HERO_FLOOR_IDS.map(id => floorById(id)).filter(
    (f): f is NonNullable<typeof f> => Boolean(f),
  );
  const timberFrom = lowestInstalledPrice('timber');
  const vinylFrom = lowestInstalledPrice('vinyl');
  const carpetFrom = lowestInstalledPrice('carpet');
  const featured = featuredRooms();
  const addressLine = formatAddress(business.address);
  const mapQuery = mapQueryAddress();
  const tel = phoneHref(business.phone);
  const hourRows = groupedHours(business.hours);
  const showShowroom = Boolean(addressLine || (business.phone && tel) || hourRows.length > 0);

  return (
    <>
      {/* 1. Hero with signature peg-rail floor swap */}
      <Hero visual={<PegRailSwap items={heroFloors} prefix="home-hero" />}>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>{introduction}</Hero.Introduction>
        <Hero.Actions
          primaryLabel="Request an on-site measure"
          secondaryLabel="Order free samples"
        />
      </Hero>

      {/* 2. Three ways underfoot — full-bleed kraft band with staggered oversized stencil words */}
      <section className="bg-kraft-grain band-kraft deco-host py-16 lg:py-24" aria-labelledby="three-ways-heading">
        <CrateMarks className="right-[-2rem] top-10 hidden w-[34rem] -rotate-6 text-ink opacity-[0.07] md:block lg:right-[4%]" />
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Materials</p>
              <h2 id="three-ways-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
                Three ways underfoot
              </h2>
            </div>
            <SiteLink href="/floors/" className="kraft-link stencil text-sm font-bold">
              Browse all twelve floors →
            </SiteLink>
          </div>

          <div className="mt-10 space-y-8">
            {/* Timber */}
            <div className="grid items-center gap-6 border-t-2 border-ink/30 pt-8 md:grid-cols-[auto_1fr_auto] lg:mr-16">
              <div className="board-hang w-24 shrink-0">
                <SampleBoardArt look="gum-warm" material="timber" idPrefix="home-mat-timber" compact />
              </div>
              <div>
                <p className="stencil text-[clamp(2.4rem,5.5vw,4.4rem)] leading-none font-bold text-ink">
                  TIMBER
                </p>
                <p className="mt-2 max-w-xl text-base text-ink/90">
                  Solid Australian hardwoods and engineered European oak with real grain that can be
                  lived on for decades.
                </p>
                <SiteLink href="/floors/#timber" className="kraft-link stencil mt-3 inline-block text-xs font-bold">
                  See timber boards →
                </SiteLink>
              </div>
              <div className="bg-surface rounded-[3px] border-2 border-ink px-4 py-3 text-left md:text-right">
                <p className="stencil text-[0.68rem] font-bold text-muted">Installed from</p>
                <p className="font-display text-2xl text-ochre">
                  ${timberFrom}
                  <span className="font-serif text-xs font-normal text-ink">/m²</span>
                </p>
              </div>
            </div>

            {/* Vinyl */}
            <div className="grid items-center gap-6 border-t-2 border-ink/30 pt-8 md:grid-cols-[auto_1fr_auto] lg:mx-8">
              <div className="board-hang w-24 shrink-0">
                <SampleBoardArt look="vinyl-oak-light" material="vinyl" idPrefix="home-mat-vinyl" compact />
              </div>
              <div>
                <p className="stencil text-[clamp(2.4rem,5.5vw,4.4rem)] leading-none font-bold text-ink">
                  VINYL
                </p>
                <p className="mt-2 max-w-xl text-base text-ink/90">
                  Waterproof hybrid planks, bluestone-look tiles and direct-stick vinyl built for
                  kitchens, laundries and busy halls.
                </p>
                <SiteLink href="/floors/#vinyl" className="kraft-link stencil mt-3 inline-block text-xs font-bold">
                  See vinyl &amp; hybrid →
                </SiteLink>
              </div>
              <div className="bg-surface rounded-[3px] border-2 border-ink px-4 py-3 text-left md:text-right">
                <p className="stencil text-[0.68rem] font-bold text-muted">Installed from</p>
                <p className="font-display text-2xl text-ochre">
                  ${vinylFrom}
                  <span className="font-serif text-xs font-normal text-ink">/m²</span>
                </p>
              </div>
            </div>

            {/* Carpet */}
            <div className="grid items-center gap-6 border-t-2 border-ink/30 pt-8 md:grid-cols-[auto_1fr_auto] lg:ml-16">
              <div className="board-hang w-24 shrink-0">
                <SampleBoardArt look="carpet-loop" material="carpet" idPrefix="home-mat-carpet" compact />
              </div>
              <div>
                <p className="stencil text-[clamp(2.4rem,5.5vw,4.4rem)] leading-none font-bold text-ink">
                  CARPET
                </p>
                <p className="mt-2 max-w-xl text-base text-ink/90">
                  Warm undyed wool loops, plush wool-blend velours and resilient nylon twists for
                  bedrooms and stairs.
                </p>
                <SiteLink href="/floors/#carpet" className="kraft-link stencil mt-3 inline-block text-xs font-bold">
                  See carpet range →
                </SiteLink>
              </div>
              <div className="bg-surface rounded-[3px] border-2 border-ink px-4 py-3 text-left md:text-right">
                <p className="stencil text-[0.68rem] font-bold text-muted">Installed from</p>
                <p className="font-display text-2xl text-ochre">
                  ${carpetFrom}
                  <span className="font-serif text-xs font-normal text-ink">/m²</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Laid and lived in — offset two-column pinned site board (1 large + 2 small) */}
      <section className="deco-host py-16 lg:py-24" aria-labelledby="laid-lived-heading">
        <div className="deco deco-chevrons text-ink opacity-[0.07]" aria-hidden="true" />
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Recent installs</p>
              <h2 id="laid-lived-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
                Laid and lived in
              </h2>
            </div>
            <SiteLink href="/rooms/" className="text-link stencil text-sm font-bold">
              See all finished rooms →
            </SiteLink>
          </div>

          <div className="bg-site-board timber-frame mt-8 p-5 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {featured.map((room, index) => {
                const floor = floorById(room.floorId);
                if (!floor) return null;
                const isLead = index === 0;
                return (
                  <article
                    key={room.id}
                    className={
                      isLead
                        ? 'lg:col-span-7 lg:row-span-2 flex flex-col justify-center'
                        : 'lg:col-span-5 flex flex-col'
                    }
                  >
                    <div
                      className={`relative rounded-[3px] border-2 border-ink bg-surface p-2 shadow-md ${
                        index === 0
                          ? '-rotate-[0.6deg]'
                          : index === 1
                            ? 'rotate-[0.9deg]'
                            : '-rotate-[0.8deg]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="mx-auto -mt-4 mb-1.5 block h-3.5 w-3.5 rounded-full border-2 border-ink bg-ochre"
                      />
                      <RoomDrawingArt
                        roomType={room.roomType}
                        look={floor.look}
                        layPattern={room.layPattern}
                        idPrefix={`home-rm-${room.id}`}
                        title={room.title}
                        boardWidthMm={floor.widthMm}
                        boardLengthMm={floor.lengthMm}
                      />
                    </div>
                    <KraftTag className="mx-2 -mt-2" showString={false}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl text-ink">{room.title}</h3>
                        <span className="stencil text-xs font-bold text-ochre">{room.areaSqm} m²</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-ink/90">{floor.name}</p>
                      {isLead ? <p className="mt-2 text-sm text-muted">{room.caption}</p> : null}
                    </KraftTag>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Take the floor home — split with satchel breaking out left & 3 Bevan numerals right */}
      <section className="band-bound bound-top deco-host overflow-x-clip bg-surface pt-20 pb-16 lg:pt-24 lg:pb-24" aria-labelledby="take-home-heading">
        <OffcutOutlines className="-right-16 bottom-6 hidden w-[30rem] text-ink opacity-[0.08] lg:block" />
        <div className="wrap grid items-center gap-10 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="flex justify-center lg:-my-8">
            <SampleSatchelArt className="w-full max-w-sm lg:max-w-md" />
          </div>

          <div>
            <p className="eyebrow">Free samples</p>
            <h2 id="take-home-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
              Take the floor home
            </h2>
            <p className="mt-3 max-w-xl text-base text-muted">
              Showroom lighting never matches your own rooms. Lay real offcuts beside your skirting
              and cabinets morning and evening before deciding.
            </p>

            <ol className="mt-7 space-y-5">
              <li className="grid grid-cols-[3rem_1fr] items-baseline gap-3 border-t border-line pt-4">
                <span className="font-display text-4xl leading-none text-ochre">1</span>
                <div>
                  <h3 className="font-display text-lg text-ink">Up to four free samples</h3>
                  <p className="mt-1 text-sm text-muted">
                    Pick any combination of timber boards, vinyl planks and carpet squares from the
                    range.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] items-baseline gap-3 border-t border-line pt-4">
                <span className="font-display text-4xl leading-none text-ochre">2</span>
                <div>
                  <h3 className="font-display text-lg text-ink">Collect or have them posted</h3>
                  <p className="mt-1 text-sm text-muted">
                    Drop by the showroom to pack a kraft satchel, or ask us to post them out to your
                    door.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] items-baseline gap-3 border-t border-line pt-4">
                <span className="font-display text-4xl leading-none text-ochre">3</span>
                <div>
                  <h3 className="font-display text-lg text-ink">Keep them as long as you need</h3>
                  <p className="mt-1 text-sm text-muted">
                    No deposit and no rush to return them; bring them out again on measure day.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-7">
              <SiteLink href="/samples/" className="button button-quiet">
                See which floors have samples
              </SiteLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Measure day — full-bleed dark timber band with tape measure */}
      <section className="bg-timber-boards band-boards band-ruler deco-host py-16 lg:py-24" aria-labelledby="measure-day-heading">
        <ChalkSnap className="inset-x-0 top-[18%] h-[60%] w-full text-[#E3A666] opacity-25" />
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="stencil text-xs font-bold tracking-[0.14em] text-[#E3A666]">
                How quoting works
              </p>
              <h2 id="measure-day-heading" className="mt-1 text-3xl text-timber-band-ink sm:text-4xl">
                Measure day
              </h2>
            </div>
            <SiteLink href="/measure/" className="stencil text-sm font-bold text-[#E3A666] underline">
              Read the full measure guide →
            </SiteLink>
          </div>

          <div className="mt-8 hidden md:block">
            <TapeMeasureStrip orientation="horizontal" />
          </div>

          <ol className="mt-6 grid gap-6 md:grid-cols-4">
            <li className="border-l-2 border-[#E3A666] pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
              <p className="stencil text-xs font-bold text-[#E3A666]">01 · Enquiry</p>
              <h3 className="mt-1 font-display text-xl text-timber-band-ink">Send an enquiry</h3>
              <p className="mt-2 text-sm text-timber-band-muted">
                Tell us the rooms, rough size and floors you like so we can bring the right boards.
              </p>
            </li>
            <li className="border-l-2 border-[#E3A666] pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
              <p className="stencil text-xs font-bold text-[#E3A666]">02 · On site</p>
              <h3 className="mt-1 font-display text-xl text-timber-band-ink">We visit and measure</h3>
              <p className="mt-2 text-sm text-timber-band-muted">
                About 45 minutes checking subfloor levels, moisture, doorways, stairs and light.
              </p>
            </li>
            <li className="border-l-2 border-[#E3A666] pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
              <p className="stencil text-xs font-bold text-[#E3A666]">03 · Quote</p>
              <h3 className="mt-1 font-display text-xl text-timber-band-ink">Your written quote</h3>
              <p className="mt-2 text-sm text-timber-band-muted">
                Itemised within three working days, covering preparation, trims and laying.
              </p>
            </li>
            <li className="border-l-2 border-[#E3A666] pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
              <p className="stencil text-xs font-bold text-[#E3A666]">04 · Laying</p>
              <h3 className="mt-1 font-display text-xl text-timber-band-ink">Install days</h3>
              <p className="mt-2 text-sm text-timber-band-muted">
                Arranged together once you accept the quote, laid by our own crew start to finish.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 6. Find the showroom — kraft shop card + framed map (only place town/landmark appear on Home) */}
      {showShowroom ? (
      <section className="deco-host overflow-x-clip py-16 lg:py-24" aria-labelledby="find-showroom-heading">
        <FloorPlanSketch className="-right-24 top-4 hidden w-[44rem] text-ink opacity-[0.06] lg:block" />
        <div className="wrap grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="min-w-0">
            <p className="eyebrow">Visit the showroom</p>
            <h2 id="find-showroom-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
              Find the showroom
            </h2>

            <KraftTag className="mt-6">
              {hourRows.length > 0 ? (
                <div className="mb-4 border-b border-ink/20 pb-3 text-sm">
                  <OpenBadge hours={business.hours} />
                </div>
              ) : null}

              <dl className="space-y-3 text-sm">
                {addressLine ? (
                  <div className="flex items-start gap-3">
                    <ShowroomIcon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                    <div>
                      <dt className="stencil text-[0.68rem] font-bold text-muted">Address</dt>
                      <dd className="font-semibold text-ink">{addressLine}</dd>
                    </div>
                  </div>
                ) : null}

                {business.phone && tel ? (
                  <div className="flex items-start gap-3">
                    <ShowroomIcon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                    <div>
                      <dt className="stencil text-[0.68rem] font-bold text-muted">Phone</dt>
                      <dd>
                        <a className="kraft-link font-semibold" href={tel}>
                          {business.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                ) : null}

                {hourRows.length > 0 ? (
                  <div className="flex items-start gap-3">
                    <ShowroomIcon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-ochre" />
                    <div className="w-full">
                      <dt className="stencil text-[0.68rem] font-bold text-muted">Showroom hours</dt>
                      <dd className="mt-1 space-y-1">
                        {hourRows.map(row => (
                          <div key={row.days} className="flex flex-wrap justify-between gap-2">
                            <span className="font-medium">{row.days}</span>
                            <span>{row.times}</span>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>
                ) : null}
              </dl>
            </KraftTag>

            {addressLine ? (
              <div className="mt-5 space-y-2 text-sm text-muted">
                <p>Our showroom is on Mitchell Street in the centre of Bendigo, a short walk from Rosalind Park.</p>
                <p>Street parking is out front, with room to load sample boards.</p>
              </div>
            ) : null}
          </div>

          {mapQuery ? (
            <div className="min-w-0">
              <ChalkLineDivider className="mb-4" />
              <div className="timber-frame bg-surface p-1">
                <GoogleMap
                  address={mapQuery}
                  title="Map showing the flooring showroom location"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                {business.serviceArea ? (
                  <p className="text-muted">Measures &amp; installs: {business.serviceArea}</p>
                ) : <span />}
                <a
                  href={mapDirectionsUrl(mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link stencil text-xs font-bold"
                >
                  Open directions →
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </section>
      ) : null}

      {/* 7. Closing band — juniper band with snapped chalk line and white CTA */}
      <section className="bg-accent band-juniper band-closing deco-host py-16 text-on-accent lg:py-20" aria-labelledby="closing-heading">
        <div className="deco deco-chevrons text-white opacity-[0.09]" aria-hidden="true" />
        <div className="wrap text-center">
          <div className="mx-auto max-w-md opacity-80">
            <ChalkLineDivider />
          </div>
          <h2 id="closing-heading" className="mx-auto mt-3 max-w-2xl text-3xl text-on-accent sm:text-5xl">
            Every quote starts with a tape measure.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-on-accent/90">
            Tell us which rooms you're re-laying and the floors that caught your eye. We'll
            reply to arrange a measure visit.
          </p>
          <div className="mt-7">
            <SiteLink href="/contact/" className="button button-on-juniper">
              Request an on-site measure
            </SiteLink>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
