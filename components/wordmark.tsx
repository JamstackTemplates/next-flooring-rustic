import { site } from '../lib/site';
import { BoardEndMark } from './art/showroom-art';

/**
 * Wordmark set in Bevan; if config.name contains "&" or "and",
 * that conjunction is set in Lora italic ochre. Never shrinks below 1.25rem.
 */
export function Wordmark({
  name = site.name,
  inverted = false,
}: {
  name?: string;
  inverted?: boolean;
}) {
  const parts = name.split(/(\s+&\s+|\s+and\s+)/i);
  const textClass = inverted ? 'text-timber-band-ink' : 'text-ink';
  const ampClass = inverted ? 'text-[#E3A666]' : 'text-ochre';

  return (
    <span className={`inline-flex items-center gap-2.5 leading-snug ${textClass}`}>
      <BoardEndMark className="h-9 w-9 shrink-0" />
      <span className="font-display text-[1.25rem] leading-[1.15] tracking-tight sm:text-[1.35rem]">
        {parts.map((part, index) => {
          const isConj = /^\s*(?:&|and)\s*$/i.test(part);
          if (isConj) {
            return (
              <em key={index} className={`font-serif italic font-semibold ${ampClass}`}>
                {part}
              </em>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </span>
    </span>
  );
}
