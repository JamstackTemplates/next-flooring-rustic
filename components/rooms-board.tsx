'use client';

import { useState } from 'react';
import { ROOM_TYPE_LABELS, ROOM_TYPES, type Floor, type RoomType } from '../content/floors';
import { LAY_PATTERN_LABELS, type RoomInstall } from '../content/rooms';
import { RoomDrawingArt } from './art/showroom-art';
import { KraftTag } from './kraft-tag';
import { SiteLink } from './site-link';

type RoomFilter = 'all' | RoomType;

const ROTATIONS = ['-rotate-[0.8deg]', 'rotate-[0.9deg]', '-rotate-[0.5deg]', 'rotate-[0.6deg]'];

export function RoomsBoard({
  rooms,
  floors,
}: {
  rooms: readonly RoomInstall[];
  floors: readonly Floor[];
}) {
  const [filter, setFilter] = useState<RoomFilter>('all');
  const floorMap = new Map(floors.map(f => [f.id, f]));

  const visible = rooms.filter(room => filter === 'all' || room.roomType === filter);

  return (
    <div>
      {/* Room-type filter chips */}
      <div className="wrap pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter finished rooms by room type">
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`stencil rounded-ui border-2 px-3 py-1.5 text-xs font-bold transition-colors ${
                filter === 'all'
                  ? 'border-ink bg-accent text-on-accent'
                  : 'border-line bg-surface text-ink hover:border-ink'
              }`}
            >
              All
            </button>
            {ROOM_TYPES.map(type => (
              <button
                key={type}
                type="button"
                aria-pressed={filter === type}
                onClick={() => setFilter(type)}
                className={`stencil rounded-ui border-2 px-3 py-1.5 text-xs font-bold transition-colors ${
                  filter === type
                    ? 'border-ink bg-accent text-on-accent'
                    : 'border-line bg-surface text-ink hover:border-ink'
                }`}
              >
                {ROOM_TYPE_LABELS[type]}
              </button>
            ))}
          </div>
          <p className="stencil text-xs font-bold text-muted" aria-live="polite">
            {visible.length} {visible.length === 1 ? 'room' : 'rooms'}
          </p>
        </div>
      </div>

      {/* Pale timber site board with pinned room drawings */}
      <section className="bg-site-board band-boards border-b-2 border-ink pt-16 pb-14" aria-label="Finished rooms board">
        <div className="wrap grid gap-8 md:grid-cols-12">
          {visible.map((room, idx) => {
            const floor = floorMap.get(room.floorId);
            if (!floor) return null;
            // Balanced asymmetric pinboard spans on desktop (7+5, 5+7, 7+5, ...)
            const isLastOdd = idx === visible.length - 1 && visible.length % 2 === 1;
            const spanClass = isLastOdd
              ? 'md:col-span-8 md:col-start-3'
              : idx % 4 === 0 || idx % 4 === 3
                ? 'md:col-span-7'
                : 'md:col-span-5';
            const rotClass = ROTATIONS[idx % ROTATIONS.length];

            return (
              <article
                key={room.id}
                className={`${spanClass} flex flex-col`}
              >
                <div className={`${rotClass} relative rounded-[3px] border-2 border-ink bg-surface p-2.5 shadow-md transition-transform`}>
                  {/* Drawing pin at top centre */}
                  <span
                    aria-hidden="true"
                    className="mx-auto -mt-4 mb-2 block h-4 w-4 rounded-full border-2 border-ink bg-ochre shadow-xs"
                  />
                  <RoomDrawingArt
                    roomType={room.roomType}
                    look={floor.look}
                    layPattern={room.layPattern}
                    idPrefix={`board-${room.id}`}
                    title={room.title}
                    boardWidthMm={floor.widthMm}
                    boardLengthMm={floor.lengthMm}
                  />
                </div>

                <KraftTag className="mx-2 -mt-2 sm:mx-4" showString={false}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="stencil text-[0.7rem] font-bold text-ochre">
                      {ROOM_TYPE_LABELS[room.roomType]} · {room.areaSqm} m²
                    </p>
                    <p className="stencil text-[0.7rem] font-bold text-muted">
                      {LAY_PATTERN_LABELS[room.layPattern]} · {room.daysOnSite}{' '}
                      {room.daysOnSite === 1 ? 'day' : 'days'} on site
                    </p>
                  </div>
                  <h2 className="mt-1 font-display text-2xl leading-snug text-ink">{room.title}</h2>
                  <p className="mt-2 text-sm text-ink/90">{room.caption}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 pt-3 text-sm">
                    <SiteLink href={`/floors/#${floor.id}`} className="kraft-link font-semibold">
                      Floor laid: {floor.name}
                    </SiteLink>
                    <SiteLink href="/contact/" className="stencil text-xs font-bold text-ink hover:text-accent-ink">
                      Ask for this floor →
                    </SiteLink>
                  </div>
                </KraftTag>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
