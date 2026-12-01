import type { ReactNode } from 'react';
import { FloorPlanSketch } from './art/section-decor';
import { SiteLink } from './site-link';

/**
 * Split a single-string headline so its final clause (after the last comma, or final words
 * if no comma) can be accented in ochre without hand-splitting in page.tsx.
 */
function splitFinalClause(text: string): [string, string] {
  const trimmed = text.trim();
  const lastComma = trimmed.lastIndexOf(',');
  if (lastComma > 0 && lastComma < trimmed.length - 4) {
    return [trimmed.slice(0, lastComma + 1), trimmed.slice(lastComma + 1)];
  }
  const words = trimmed.split(/\s+/);
  if (words.length >= 6) {
    const cut = words.length - 4;
    return [`${words.slice(0, cut).join(' ')} `, words.slice(cut).join(' ')];
  }
  return [trimmed, ''];
}

function HeroSection({
  children,
  visual,
}: {
  children: ReactNode;
  visual: ReactNode;
}) {
  return (
    <section className="deco-host overflow-x-clip pt-6 pb-16 lg:pt-10 lg:pb-24">
      {/* Pencilled measure-day plan behind the headline, boards running out under the room */}
      <FloorPlanSketch className="-left-10 -top-4 w-[min(52rem,120%)] text-ink opacity-[0.07] lg:left-[-4rem] lg:top-2 lg:w-[46rem]" />
      <div className="deco floor-runout opacity-60" aria-hidden="true" />
      <div className="wrap grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] lg:gap-10">
        <div className="min-w-0">{children}</div>
        <div className="min-w-0 lg:-mr-6 xl:-mr-10">{visual}</div>
      </div>
    </section>
  );
}

function Heading({ children }: { children: string }) {
  const [lead, accent] = splitFinalClause(children);
  return (
    <h1 className="font-display text-[clamp(2.35rem,4.6vw,4.5rem)] leading-[1.03] tracking-tight text-ink">
      {lead}
      {accent ? <span className="text-ochre">{accent}</span> : null}
    </h1>
  );
}

function Introduction({ children }: { children: string }) {
  return (
    <p className="mt-5 max-w-[38ch] text-[clamp(1.06rem,1.35vw,1.2rem)] leading-relaxed text-muted">
      {children}
    </p>
  );
}

function Actions({
  primaryLabel,
  secondaryLabel,
}: {
  primaryLabel: string;
  secondaryLabel: string;
}) {
  return (
    <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
      <SiteLink href="/contact/" className="button w-full sm:w-auto">
        {primaryLabel}
      </SiteLink>
      <SiteLink
        href="/samples/"
        className="text-link stencil text-sm font-bold tracking-wider"
      >
        {secondaryLabel}
      </SiteLink>
    </div>
  );
}

export const Hero = Object.assign(HeroSection, {
  Heading,
  Introduction,
  Actions,
});
