import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { business, formatAddress, headline, introduction } from '../content/business.ts';
import {
  floors,
  lowestInstalledPrice,
  sampleFloors,
  validateFloors,
  type Floor,
} from '../content/floors.ts';
import { featuredRooms, rooms, validateRooms, type RoomInstall } from '../content/rooms.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const rootDir = fileURLToPath(new URL('../', import.meta.url));

test('business content has actionable required fields and valid hours', () => {
  assert.ok(headline.trim(), 'headline: required');
  assert.ok(introduction.trim(), 'introduction: required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 4, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
  if (business.hours.length > 0) {
    assert.doesNotThrow(() => validateHours(business.hours));
  }
});

test('structured data emits HomeAndConstructionBusiness with escaped JSON-LD', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema.email, business.email);
  if (business.phone) assert.equal(schema.telephone, business.phone);
  else assert.equal(schema.telephone, undefined);
  if (business.serviceArea) assert.equal(schema.areaServed, business.serviceArea);
  else assert.equal(schema.areaServed, undefined);
  assert.equal(schema.priceRange, business.priceRange);
  if (formatAddress(business.address)) assert.equal(schema.address?.['@type'], 'PostalAddress');
  else assert.equal(schema.address, undefined);

  const dangerous = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(dangerous);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), dangerous);
});

test('floors collection passes validation and reports floor id on every failure mode', () => {
  assert.doesNotThrow(() => validateFloors(floors));
  assert.equal(floors.length, 12);

  const mutate = (id: string, patch: Partial<Floor>): Floor[] =>
    floors.map(f => (f.id === id ? { ...f, ...patch } : f));

  // Duplicate ID
  assert.throws(
    () => validateFloors([...floors, { ...floors[0] }]),
    /spotted-gum-solid/,
  );
  // Unsafe ID
  assert.throws(
    () => validateFloors(mutate('spotted-gum-solid', { id: 'Bad ID!' })),
    /Bad ID!/,
  );
  // Price bounds & installed >= supply
  assert.throws(
    () => validateFloors(mutate('blackbutt-engineered', { supplyPerSqm: 5 })),
    /blackbutt-engineered/,
  );
  assert.throws(
    () => validateFloors(mutate('blackbutt-engineered', { installedFromPerSqm: 80 })),
    /blackbutt-engineered/,
  );
  // Engineered timber & vinyl require wearLayerMm
  assert.throws(
    () => validateFloors(mutate('coastal-oak-hybrid', { wearLayerMm: undefined })),
    /coastal-oak-hybrid/,
  );
  // Carpet requires pile/roll and forbids wearLayerMm
  assert.throws(
    () => validateFloors(mutate('oatmeal-wool-loop', { wearLayerMm: 2 })),
    /oatmeal-wool-loop/,
  );
  assert.throws(
    () => validateFloors(mutate('oatmeal-wool-loop', { pileWeightGsm: undefined })),
    /oatmeal-wool-loop/,
  );
  // Indent weeks 1..12
  assert.throws(
    () => validateFloors(mutate('smoked-oak-wide', { stock: { indentWeeks: 15 } })),
    /smoked-oak-wide/,
  );
  // Unknown look
  assert.throws(
    () => validateFloors(mutate('grey-ash-glue-down', { look: 'not-a-look' as Floor['look'] })),
    /grey-ash-glue-down/,
  );
  // Suited-to rules: timber never wet, carpet never kitchen or wet
  assert.throws(
    () => validateFloors(mutate('spotted-gum-solid', { suitedTo: ['living', 'wet'] })),
    /spotted-gum-solid/,
  );
  assert.throws(
    () => validateFloors(mutate('charcoal-nylon-twist', { suitedTo: ['bedroom', 'kitchen'] })),
    /charcoal-nylon-twist/,
  );
  assert.throws(
    () => validateFloors(mutate('sandstone-wool-blend', { suitedTo: ['bedroom', 'wet'] })),
    /sandstone-wool-blend/,
  );
});

test('rooms collection passes validation and reports room id on failure', () => {
  assert.doesNotThrow(() => validateRooms(rooms, floors));
  assert.equal(featuredRooms(rooms).length, 3);

  const mutate = (id: string, patch: Partial<RoomInstall>): RoomInstall[] =>
    rooms.map(r => (r.id === id ? { ...r, ...patch } : r));

  // Missing floorId
  assert.throws(
    () => validateRooms(mutate('sunroom-spotted-gum', { floorId: 'unknown-floor' }), floors),
    /sunroom-spotted-gum/,
  );
  // Floor not suited to roomType
  assert.throws(
    () => validateRooms(mutate('ensuite-bluestone', { floorId: 'spotted-gum-solid' }), floors),
    /ensuite-bluestone/,
  );
  // Area & days range
  assert.throws(
    () => validateRooms(mutate('main-bedroom-wool-loop', { areaSqm: 250 }), floors),
    /main-bedroom-wool-loop/,
  );
  assert.throws(
    () => validateRooms(mutate('staircase-charcoal-twist', { daysOnSite: 0 }), floors),
    /staircase-charcoal-twist/,
  );
  // Featured count must be 3
  assert.throws(
    () => validateRooms(mutate('sunroom-spotted-gum', { featured: false }), floors),
    /3 featured rooms/,
  );
});

test('home from prices and samples checklist derive directly from floors', () => {
  assert.equal(lowestInstalledPrice('timber'), 129);
  assert.equal(lowestInstalledPrice('vinyl'), 69);
  assert.equal(lowestInstalledPrice('carpet'), 96);

  const samples = sampleFloors();
  assert.equal(samples.length, 11);
  assert.ok(!samples.some(f => f.id === 'recycled-messmate'));
  assert.ok(samples.every(f => f.sampleAvailable));
});

test('enquiry wording never implies a measure, sample or install is booked, confirmed or ordered', () => {
  assert.match(business.enquiries.introduction, /nothing is booked until we confirm it/i);

  function collectFiles(dir: string): string[] {
    const out: string[] = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) out.push(...collectFiles(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
    }
    return out;
  }

  const files = [...collectFiles(join(rootDir, 'app')), ...collectFiles(join(rootDir, 'content'))];
  for (const file of files) {
    const raw = readFileSync(file, 'utf8')
      .replace(/nothing is booked until we confirm it/gi, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*/g, '');
    assert.doesNotMatch(
      raw,
      /\b(booked|confirmed|ordered)\b/i,
      `Unexpected commitment wording in ${file}`,
    );
  }
});
