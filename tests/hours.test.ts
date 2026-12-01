import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DAYS,
  openingLabel,
  parseOpeningHours,
  showroomOpeningLabel,
  validateHours,
  type OpeningHours,
} from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day =>
  day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' },
);
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(
      () => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))),
      /Tuesday/,
    );
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))),
    /Tuesday/,
  );
});

const showroomHours = parseOpeningHours('Mo-Fr 08:00–17:00; Sa 09:00–13:00');
const melbourne = (iso: string) =>
  showroomOpeningLabel(showroomHours, 'Australia/Melbourne', new Date(iso));

test('showroom weekday boundaries (07:59, 08:00, 16:59, 17:00), Saturday 13:00 and Sunday closed', () => {
  // Wednesday 2026-06-17 in Melbourne (AEST = UTC+10)
  assert.deepEqual(melbourne('2026-06-16T21:59:00Z'), {
    label: 'Showroom closed · opens 8:00 am today',
    isOpen: false,
  });
  assert.deepEqual(melbourne('2026-06-16T22:00:00Z'), {
    label: 'Showroom open now · closes 5:00 pm',
    isOpen: true,
  });
  assert.deepEqual(melbourne('2026-06-17T06:59:00Z'), {
    label: 'Showroom open now · closes 5:00 pm',
    isOpen: true,
  });
  assert.deepEqual(melbourne('2026-06-17T07:00:00Z'), {
    label: 'Showroom closed · opens 8:00 am Thursday',
    isOpen: false,
  });

  // Saturday 2026-06-20 in Melbourne (AEST = UTC+10): 09:00–13:00
  assert.deepEqual(melbourne('2026-06-20T02:59:00Z'), {
    label: 'Showroom open now · closes 1:00 pm',
    isOpen: true,
  });
  assert.deepEqual(melbourne('2026-06-20T03:00:00Z'), {
    label: 'Showroom closed · opens 8:00 am Monday',
    isOpen: false,
  });

  // Sunday 2026-06-21 closed
  assert.deepEqual(melbourne('2026-06-21T01:00:00Z'), {
    label: 'Showroom closed · opens 8:00 am Monday',
    isOpen: false,
  });
});

test('Melbourne DST transitions (first Sunday of April and first Sunday of October)', () => {
  // April 2026: DST ends Sunday 2026-04-05 (AEDT UTC+11 -> AEST UTC+10)
  // Saturday 2026-04-04 09:00 AEDT = 2026-04-03T22:00Z
  assert.equal(melbourne('2026-04-03T21:59:00Z').isOpen, false);
  assert.equal(melbourne('2026-04-03T22:00:00Z').isOpen, true);
  // Monday 2026-04-06 08:00 AEST = 2026-04-05T22:00Z
  assert.equal(melbourne('2026-04-05T21:59:00Z').isOpen, false);
  assert.equal(melbourne('2026-04-05T22:00:00Z').isOpen, true);

  // October 2026: DST starts Sunday 2026-10-04 (AEST UTC+10 -> AEDT UTC+11)
  // Saturday 2026-10-03 09:00 AEST = 2026-10-02T23:00Z
  assert.equal(melbourne('2026-10-02T22:59:00Z').isOpen, false);
  assert.equal(melbourne('2026-10-02T23:00:00Z').isOpen, true);
  // Monday 2026-10-05 08:00 AEDT = 2026-10-04T21:00Z
  assert.equal(melbourne('2026-10-04T20:59:00Z').isOpen, false);
  assert.equal(melbourne('2026-10-04T21:00:00Z').isOpen, true);
});
