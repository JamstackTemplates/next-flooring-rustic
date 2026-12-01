import type { ReactNode } from 'react';
import { ChalkLineDivider, PageHeadArt } from './art/showroom-art';
import { FloorPlanSketch } from './art/section-decor';

/** Inner page header: left-aligned Bevan title over a snapped ochre chalk line and right cropped art. */
export function PageHead({
  eyebrow,
  title,
  art,
  children,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  art?: 'floors' | 'rooms' | 'samples' | 'measure' | 'contact';
  children?: ReactNode;
  id?: string;
}) {
  return (
    <header className="deco-host overflow-x-clip">
      {/* Pencilled floor plan sketched faintly behind every inner page title */}
      <FloorPlanSketch className="-right-28 -top-6 hidden w-[42rem] text-ink opacity-[0.06] md:block" />
      <div className="wrap grid items-end gap-6 pt-[clamp(2.25rem,5vw,3.75rem)] pb-[clamp(1.5rem,3vw,2.25rem)] md:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1
            id={id}
            className="mt-2 max-w-[20ch] text-[clamp(2.2rem,5.2vw,3.75rem)] leading-[1.08] text-ink"
          >
            {title}
          </h1>
          <ChalkLineDivider className="mt-4 max-w-xl" />
          {children ? (
            <div className="mt-4 max-w-(--measure) text-[clamp(1.05rem,1.45vw,1.18rem)] text-muted">
              {children}
            </div>
          ) : null}
        </div>
        {art ? (
          <div className="no-print hidden justify-self-end md:block">
            <PageHeadArt variant={art} />
          </div>
        ) : null}
      </div>
    </header>
  );
}
