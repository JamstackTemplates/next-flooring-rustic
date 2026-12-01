import type { ReactNode } from 'react';

/**
 * Kraft swing tag with reinforced eyelet and twine string, framing live HTML content.
 * Grows cleanly in height without truncating text.
 */
export function KraftTag({
  children,
  className = '',
  showString = true,
}: {
  children: ReactNode;
  className?: string;
  showString?: boolean;
}) {
  return (
    <div className={`relative ${showString ? 'pt-3' : ''} ${className}`}>
      {showString ? (
        <span
          aria-hidden="true"
          className="mx-auto block h-3 w-0.5 bg-ink/80"
        />
      ) : null}
      <div className="bg-kraft-grain kraft-tag-card relative rounded-[3px] border-2 border-ink p-4 text-ink">
        {/* Reinforced kraft eyelet */}
        <span
          aria-hidden="true"
          className="mx-auto mb-3 flex h-4 w-4 items-center justify-center rounded-full border-2 border-ink bg-bg"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ochre/70" />
        </span>
        {children}
      </div>
    </div>
  );
}
