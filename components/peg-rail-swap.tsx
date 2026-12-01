'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { MATERIAL_LABELS, type Floor } from '../content/floors';
import { documentHref } from '../lib/paths';
import { HeroRoomSvg, SampleBoardArt } from './art/showroom-art';
import { SiteLink } from './site-link';

export function PegRailSwap({
  items,
  prefix = 'peg',
  heading = 'Try a sample board in the room',
}: {
  items: readonly Floor[];
  prefix?: string;
  heading?: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [waveKey, setWaveKey] = useState(0);
  const [jsReady, setJsReady] = useState(false);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setJsReady(true);
  }, []);

  const active = items[selectedIndex] ?? items[0];

  function selectFloor(index: number) {
    const clamped = ((index % items.length) + items.length) % items.length;
    setSelectedIndex(clamped);
    setWaveKey(prev => prev + 1);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % items.length;
      selectFloor(next);
      buttonRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index - 1 + items.length) % items.length;
      selectFloor(prev);
      buttonRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectFloor(0);
      buttonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = items.length - 1;
      selectFloor(last);
      buttonRefs.current[last]?.focus();
    }
  }

  return (
    <div className="relative min-w-0 max-w-full">
      {/* Timber peg rail holding sample boards */}
      <div className="relative z-10 overflow-hidden rounded-t-[4px] border-2 border-b-0 border-ink bg-surface/90 pt-3 pb-2">
        <div className="flex items-center justify-between gap-2 px-3 pb-2">
          <p className="stencil text-[0.72rem] font-bold text-muted">{heading}</p>
          <span className="stencil text-[0.72rem] font-bold text-ochre">
            {MATERIAL_LABELS[active.material]}
          </span>
        </div>

        {/* Horizontal timber rail behind the pegs */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="peg-rail-bar pointer-events-none absolute inset-x-0 top-1.5 z-0"
          />
          <div
            role="group"
            aria-label="Floor sample boards on the peg rail"
            className="relative z-10 flex gap-2 overflow-x-auto px-3 pb-1.5 pt-0.5 sm:gap-2.5"
          >
            {items.map((floor, index) => {
              const isSelected = index === selectedIndex;
              const boardContent = (
                <>
                  <span className="block w-[54px] sm:w-[58px]">
                    <SampleBoardArt
                      look={floor.look}
                      material={floor.material}
                      idPrefix={`${prefix}-rail-${index}`}
                      compact
                    />
                  </span>
                  <span className="mt-1 block max-w-[66px] text-center font-stencil text-[0.62rem] leading-tight tracking-wide text-ink">
                    {floor.name}
                  </span>
                </>
              );

              if (!jsReady) {
                return (
                  <a
                    key={floor.id}
                    href={documentHref(`/floors/#${floor.id}`)}
                    className={`board-hang flex shrink-0 flex-col items-center rounded-[3px] px-1 pt-0.5 pb-1 no-underline ${
                      isSelected ? 'bg-kraft/70 ring-2 ring-ochre' : 'hover:bg-kraft/40'
                    }`}
                  >
                    {boardContent}
                  </a>
                );
              }

              return (
                <button
                  key={floor.id}
                  ref={el => {
                    buttonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectFloor(index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  className={`board-hang flex shrink-0 flex-col items-center rounded-[3px] px-1 pt-0.5 pb-1 text-left ${
                    isSelected
                      ? 'bg-kraft/80 ring-2 ring-ochre'
                      : 'bg-transparent hover:bg-kraft/40'
                  }`}
                >
                  {boardContent}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Drawn one-point perspective showroom room */}
      <div className="overflow-hidden border-2 border-ink bg-bg">
        <HeroRoomSvg
          look={active.look}
          material={active.material}
          waveKey={waveKey}
          prefix={prefix}
        />
      </div>

      {/* Kraft swing tag beneath the room showing active floor */}
      <div className="relative z-10 -mt-3 flex justify-end px-3 sm:px-5">
        <div
          className="bg-kraft-grain kraft-tag-card flex flex-wrap items-center justify-between gap-x-5 gap-y-2 rounded-[3px] border-2 border-ink px-4 py-3 text-ink shadow-md sm:min-w-[21rem]"
          aria-live="polite"
        >
          <div>
            <p className="stencil text-[0.7rem] font-bold text-ochre">
              {MATERIAL_LABELS[active.material]} · {active.construction}
            </p>
            <p className="font-display text-lg leading-tight text-ink">{active.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="stencil text-[0.68rem] text-muted">Installed from</p>
              <p className="font-display text-lg leading-none text-ochre">
                ${active.installedFromPerSqm}
                <span className="font-serif text-xs font-normal text-ink">/m²</span>
              </p>
            </div>
            <SiteLink
              href={`/floors/#${active.id}`}
              className="kraft-link stencil text-xs font-bold whitespace-nowrap"
            >
              See specs →
            </SiteLink>
          </div>
        </div>
      </div>
    </div>
  );
}
