'use client';

import { useEffect, useState } from 'react';
import {
  formatFloorSize,
  formatFloorWear,
  formatStock,
  MATERIAL_LABELS,
  MATERIALS,
  ROOM_TYPE_LABELS,
  type Floor,
  type Material,
} from '../content/floors';
import { SampleBoardArt, ShowroomIcon } from './art/showroom-art';
import { KraftTag } from './kraft-tag';
import { SiteLink } from './site-link';

const MATERIAL_INTROS: Record<Material, string> = {
  timber: 'Solid Australian hardwoods and engineered oak boards sanded or pre-finished for decades of wear.',
  vinyl: 'Waterproof hybrid planks, stone-look tiles and direct-stick vinyl suited to busy kitchens and wet rooms.',
  carpet: 'Pure wool loops, wool-blend velours and stain-resistant twists laid over high-density underlay.',
};

type FilterValue = 'all' | Material;

export function FloorsCatalogue({ items }: { items: readonly Floor[] }) {
  const [material, setMaterial] = useState<FilterValue>('all');
  const [samplesOnly, setSamplesOnly] = useState(false);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash === 'timber' || hash === 'vinyl' || hash === 'carpet') {
        setMaterial(hash);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  function chooseMaterial(next: FilterValue) {
    setMaterial(next);
    if (typeof window !== 'undefined') {
      const url = next === 'all' ? window.location.pathname : `${window.location.pathname}#${next}`;
      window.history.replaceState(null, '', url);
    }
  }

  const visibleFloors = items.filter(floor => {
    if (material !== 'all' && floor.material !== material) return false;
    if (samplesOnly && !floor.sampleAvailable) return false;
    return true;
  });

  const sectionsToShow = MATERIALS.filter(m => material === 'all' || material === m);

  return (
    <div>
      {/* Sticky stencil filter bar */}
      <div className="sticky top-0 z-30 border-y-2 border-ink bg-surface/95 py-3 backdrop-blur-xs">
        <div className="wrap flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter floors by material">
            <a
              href="#all-floors"
              onClick={e => {
                e.preventDefault();
                chooseMaterial('all');
              }}
              aria-current={material === 'all' ? 'true' : undefined}
              className={`stencil rounded-ui border-2 px-3 py-1.5 text-xs font-bold no-underline transition-colors ${
                material === 'all'
                  ? 'border-ink bg-accent text-on-accent'
                  : 'border-line bg-bg text-ink hover:border-ink'
              }`}
            >
              All
            </a>
            {MATERIALS.map(mat => (
              <a
                key={mat}
                href={`#${mat}`}
                onClick={e => {
                  e.preventDefault();
                  chooseMaterial(mat);
                }}
                aria-current={material === mat ? 'true' : undefined}
                className={`stencil rounded-ui border-2 px-3 py-1.5 text-xs font-bold no-underline transition-colors ${
                  material === mat
                    ? 'border-ink bg-accent text-on-accent'
                    : 'border-line bg-bg text-ink hover:border-ink'
                }`}
              >
                {MATERIAL_LABELS[mat]}
              </a>
            ))}

            <button
              type="button"
              aria-pressed={samplesOnly}
              onClick={() => setSamplesOnly(prev => !prev)}
              className={`stencil ml-1 inline-flex items-center gap-2 rounded-ui border-2 px-3 py-1.5 text-xs font-bold transition-colors ${
                samplesOnly
                  ? 'border-ink bg-ochre text-on-accent'
                  : 'border-line bg-kraft/60 text-ink hover:border-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 rounded-full border border-current ${
                  samplesOnly ? 'bg-on-accent' : 'bg-transparent'
                }`}
              />
              Samples available
            </button>
          </div>

          <p className="stencil text-xs font-bold text-muted" aria-live="polite">
            {visibleFloors.length} {visibleFloors.length === 1 ? 'floor' : 'floors'}
          </p>
        </div>
      </div>

      {/* Hanging sample board sections per material */}
      <div id="all-floors" className="wrap space-y-16 py-12">
        {sectionsToShow.map(mat => {
          const matFloors = visibleFloors.filter(f => f.material === mat);
          if (!matFloors.length) return null;

          return (
            <section key={mat} id={mat} aria-labelledby={`heading-${mat}`}>
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="eyebrow">{matFloors.length} {matFloors.length === 1 ? 'board' : 'boards'} on the rail</p>
                  <h2 id={`heading-${mat}`} className="mt-1 text-3xl text-ink sm:text-4xl">
                    {MATERIAL_LABELS[mat]}
                  </h2>
                </div>
                <p className="max-w-xl text-sm text-muted">{MATERIAL_INTROS[mat]}</p>
              </div>

              {/* Long timber peg rail across the section */}
              <div className="peg-rail-bar mb-2 rounded-[2px]" aria-hidden="true" />

              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {matFloors.map(floor => (
                  <article
                    key={floor.id}
                    id={floor.id}
                    className="flex scroll-mt-24 flex-col items-center"
                  >
                    {/* Hanging sample board */}
                    <div className="board-hang -mt-3 w-36">
                      <SampleBoardArt
                        look={floor.look}
                        material={floor.material}
                        idPrefix={`cat-${floor.id}`}
                      />
                    </div>

                    {/* Kraft swing tag beneath the board */}
                    <KraftTag className="w-full flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="stencil text-[0.7rem] font-bold text-ochre">
                            {floor.construction}
                          </p>
                          <h3 className="mt-0.5 font-display text-xl leading-snug text-ink">
                            {floor.name}
                          </h3>
                        </div>
                        <span className="stencil rounded-[2px] border border-ink/60 bg-surface/75 px-2 py-0.5 text-[0.68rem] font-bold text-ink">
                          {formatStock(floor.stock)}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink/90">{floor.finish}</p>
                      <p className="mt-2 text-sm italic text-muted">{floor.note}</p>

                      {/* Specs */}
                      <dl className="mt-4 grid grid-cols-2 gap-2 border-y border-ink/20 py-3 text-xs">
                        <div>
                          <dt className="stencil text-[0.65rem] text-muted">Size</dt>
                          <dd className="mt-0.5 font-semibold text-ink">{formatFloorSize(floor)}</dd>
                        </div>
                        <div>
                          <dt className="stencil text-[0.65rem] text-muted">
                            {floor.material === 'carpet' ? 'Pile' : 'Wear layer'}
                          </dt>
                          <dd className="mt-0.5 font-semibold text-ink">{formatFloorWear(floor)}</dd>
                        </div>
                      </dl>

                      {/* Suited rooms icons */}
                      <div className="mt-3">
                        <p className="stencil text-[0.65rem] text-muted">Suited rooms</p>
                        <ul className="mt-1.5 flex flex-wrap gap-1.5">
                          {floor.suitedTo.map(room => (
                            <li
                              key={room}
                              className="inline-flex items-center gap-1 rounded-[2px] border border-ink/25 bg-surface/65 px-2 py-0.5 text-[0.72rem] text-ink"
                            >
                              <ShowroomIcon name={room} className="h-3.5 w-3.5 text-ochre" />
                              <span>{ROOM_TYPE_LABELS[room]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Prices */}
                      <div className="mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-ink/20 pt-3">
                        <div>
                          <p className="stencil text-[0.65rem] text-muted">Supply only</p>
                          <p className="font-display text-base text-ink">
                            ${floor.supplyPerSqm}
                            <span className="font-serif text-xs font-normal text-muted">/m²</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="stencil text-[0.65rem] text-muted">Installed from</p>
                          <p className="font-display text-xl text-ochre">
                            ${floor.installedFromPerSqm}
                            <span className="font-serif text-xs font-normal text-ink">/m²</span>
                          </p>
                        </div>
                      </div>

                      {/* Sample availability stamp & enquiry link */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
                        {floor.sampleAvailable ? (
                          <span className="stencil inline-flex items-center gap-1.5 rounded-[2px] border-2 border-accent bg-accent/10 px-2 py-0.5 text-[0.68rem] font-bold text-accent-ink">
                            Sample available
                          </span>
                        ) : (
                          <span className="stencil text-[0.68rem] font-bold text-muted">
                            Showroom batch only
                          </span>
                        )}
                        <SiteLink href="/contact/" className="kraft-link stencil text-xs font-bold">
                          Ask about this floor
                        </SiteLink>
                      </div>
                    </KraftTag>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
