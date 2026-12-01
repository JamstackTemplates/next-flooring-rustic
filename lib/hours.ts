/** Optional weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];
export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}
const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

/**
 * Parse a compact weekly schedule like "Mo-Fr 08:00–17:00; Sa 09:00–13:00" into 7 OpeningHours records.
 * Blank string returns [] so optional hours hide cleanly.
 */
export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const codes = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const rawEntry of schedule.split(';')) {
    const entry = rawEntry.trim();
    if (!entry) continue;
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry);
    if (!match) throw new Error(`Invalid opening hours: ${entry}`);
    const [, start, end, opens, closes] = match;
    const first = codes.indexOf(start);
    const last = codes.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}

/** Format 24-hour HH:MM into 12-hour clock like "8:00 am" or "5:00 pm". */
export function formatClock12(value: string): string {
  const hour24 = Number(value.slice(0, 2));
  const min = value.slice(3, 5);
  const period = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${min} ${period}`;
}

function zonedClock(timeZone: string, now: Date): { index: number; current: number } | null {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    return null;
  }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return null;
  return { index, current: Number(part('hour')) * 60 + Number(part('minute')) };
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  const fallback = 'See opening hours';
  if (!timeZone) return fallback;
  validateHours(hours);
  const local = zonedClock(timeZone, now);
  if (!local) return fallback;
  const today = hours.find(entry => entry.day === DAYS[local.index])!;
  if (today.opens && today.closes && local.current >= minutes(today.opens) && local.current < minutes(today.closes)) {
    return `Open now · until ${today.closes}`;
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(local.index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || local.current < minutes(entry.opens))) {
      return `Closed · opens ${offset === 0 ? 'today' : day} at ${entry.opens}`;
    }
  }
  return 'Closed · see opening hours';
}

/**
 * Showroom open-now line in 12-hour format, e.g.
 * "Showroom open now · closes 5:00 pm" / "Showroom closed · opens 9:00 am Saturday".
 * Static/no-JS fallback is "Showroom hours".
 */
export function showroomOpeningLabel(
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
): { label: string; isOpen: boolean } {
  const fallback = { label: 'Showroom hours', isOpen: false };
  if (!timeZone || hours.length !== 7) return fallback;
  validateHours(hours);
  const local = zonedClock(timeZone, now);
  if (!local) return fallback;
  const today = hours.find(entry => entry.day === DAYS[local.index])!;
  if (today.opens && today.closes && local.current >= minutes(today.opens) && local.current < minutes(today.closes)) {
    return { label: `Showroom open now · closes ${formatClock12(today.closes)}`, isOpen: true };
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(local.index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || local.current < minutes(entry.opens))) {
      const when = offset === 0 ? 'today' : day;
      return { label: `Showroom closed · opens ${formatClock12(entry.opens)} ${when}`, isOpen: false };
    }
  }
  return { label: 'Showroom closed · see opening hours', isOpen: false };
}

export interface HoursRow {
  days: string;
  times: string;
}

/** Group consecutive weekdays with matching hours for compact display. */
export function groupedHours(hours: readonly OpeningHours[]): HoursRow[] {
  if (!hours.length) return [];
  const rows: HoursRow[] = [];
  let start = 0;
  while (start < hours.length) {
    const first = hours[start];
    let end = start;
    while (
      end + 1 < hours.length &&
      hours[end + 1].opens === first.opens &&
      hours[end + 1].closes === first.closes
    ) {
      end += 1;
    }
    const dayRange = start === end ? first.day : `${first.day}–${hours[end].day}`;
    const times =
      first.opens && first.closes
        ? `${formatClock12(first.opens)} – ${formatClock12(first.closes)}`
        : 'Closed';
    rows.push({ days: dayRange, times });
    start = end + 1;
  }
  return rows;
}
