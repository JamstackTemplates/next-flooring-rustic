'use client';

import { useEffect, useState } from 'react';
import { showroomOpeningLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Neutral static output ("Showroom hours"); browser refreshes in the configured zone every minute. */
export function OpenBadge({ hours }: { hours: readonly OpeningHours[] }) {
  const [status, setStatus] = useState<{ label: string; isOpen: boolean | null }>({
    label: 'Showroom hours',
    isOpen: null,
  });

  useEffect(() => {
    if (hours.length !== 7) return;
    const update = () => setStatus(showroomOpeningLabel(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (hours.length !== 7) return null;

  return (
    <span className="inline-flex items-center gap-2 font-medium">
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full border border-ink ${
          status.isOpen === true
            ? 'bg-accent'
            : status.isOpen === false
              ? 'bg-ochre'
              : 'bg-line'
        }`}
      />
      <span>{status.label}</span>
    </span>
  );
}
