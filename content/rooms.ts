import { floors, ROOM_TYPES, type Floor, type RoomType } from './floors.ts';

export const LAY_PATTERNS = ['straight', 'herringbone', 'tile-offset', 'broadloom'] as const;
export type LayPattern = (typeof LAY_PATTERNS)[number];

export const LAY_PATTERN_LABELS: Record<LayPattern, string> = {
  straight: 'Straight plank',
  herringbone: 'Herringbone',
  'tile-offset': 'Offset tile',
  broadloom: 'Broadloom',
};

export interface RoomInstall {
  /** URL-safe, unique identifier. */
  id: string;
  /** Short title shown on the pinned room tag. */
  title: string;
  /** Room category used for filtering and floor suitability checks. */
  roomType: RoomType;
  /** ID of the floor laid in this room (must exist in content/floors.ts). */
  floorId: string;
  /** Floor area in square metres (1–200). */
  areaSqm: number;
  /** How the floor was laid in the room. */
  layPattern: LayPattern;
  /** Install duration in days on site (1–10). */
  daysOnSite: number;
  /** One-sentence caption about the finished room. */
  caption: string;
  /** Featured on the Home page (exactly three rooms must be true). */
  featured: boolean;
}

export const rooms: RoomInstall[] = [
  {
    id: 'sunroom-spotted-gum',
    title: 'North-facing sunroom',
    roomType: 'living',
    floorId: 'spotted-gum-solid',
    areaSqm: 32,
    layPattern: 'straight',
    daysOnSite: 3,
    caption: 'Secret-nailed over yellow-tongue joists and finished in low-sheen oil to handle afternoon sun.',
    featured: true,
  },
  {
    id: 'hallway-oak-herringbone',
    title: 'Long hallway in herringbone',
    roomType: 'hall-stairs',
    floorId: 'european-oak-herringbone',
    areaSqm: 14,
    layPattern: 'herringbone',
    daysOnSite: 2,
    caption: 'Set out from a snapped centre chalk line with a neat two-plank border against the skirting.',
    featured: true,
  },
  {
    id: 'family-kitchen-hybrid',
    title: 'Family kitchen and meals',
    roomType: 'kitchen',
    floorId: 'coastal-oak-hybrid',
    areaSqm: 41,
    layPattern: 'straight',
    daysOnSite: 1,
    caption: 'Laid continuously from the pantry past the island bench with flush timber-look end trims.',
    featured: true,
  },
  {
    id: 'ensuite-bluestone',
    title: 'Ensuite and laundry',
    roomType: 'wet',
    floorId: 'bluestone-tile-hybrid',
    areaSqm: 11,
    layPattern: 'tile-offset',
    daysOnSite: 1,
    caption: 'Waterproof rigid tiles laid in a half-bond offset over a levelled and moisture-tested slab.',
    featured: false,
  },
  {
    id: 'main-bedroom-wool-loop',
    title: 'Main bedroom',
    roomType: 'bedroom',
    floorId: 'oatmeal-wool-loop',
    areaSqm: 18,
    layPattern: 'broadloom',
    daysOnSite: 1,
    caption: 'Power-stretched over 10 mm high-density underlay with a single tucked join inside the robe.',
    featured: false,
  },
  {
    id: 'staircase-charcoal-twist',
    title: 'Staircase and landing',
    roomType: 'hall-stairs',
    floorId: 'charcoal-nylon-twist',
    areaSqm: 9,
    layPattern: 'broadloom',
    daysOnSite: 1,
    caption: 'Wrapped tightly across fourteen bullnose treads and the upper landing for quiet footing.',
    featured: false,
  },
  {
    id: 'garage-studio-smoked-oak',
    title: 'Converted garage studio',
    roomType: 'living',
    floorId: 'smoked-oak-wide',
    areaSqm: 26,
    layPattern: 'straight',
    daysOnSite: 2,
    caption: 'Direct-stuck over a primed moisture barrier to turn a bare concrete slab into a warm workspace.',
    featured: false,
  },
];

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROOM_TYPE_SET = new Set<string>(ROOM_TYPES);
const LAY_PATTERN_SET = new Set<string>(LAY_PATTERNS);

/** Validate finished rooms against the floor catalogue; throws with the offending room id. */
export function validateRooms(
  list: readonly RoomInstall[] = rooms,
  floorList: readonly Floor[] = floors,
): void {
  if (!list.length) throw new Error('rooms: collection must not be empty');
  const seen = new Set<string>();
  const byId = new Map(floorList.map(f => [f.id, f]));
  let featuredCount = 0;

  for (const room of list) {
    const id = room.id?.trim();
    if (!id || !URL_SAFE_ID.test(id)) {
      throw new Error(`rooms(${room.id || 'missing-id'}): id must be URL-safe lowercase kebab-case`);
    }
    if (seen.has(id)) throw new Error(`rooms(${id}): duplicate room id`);
    seen.add(id);

    if (!room.title?.trim()) throw new Error(`rooms(${id}): title is required`);
    if (!ROOM_TYPE_SET.has(room.roomType)) {
      throw new Error(`rooms(${id}): invalid roomType "${room.roomType}"`);
    }
    if (!LAY_PATTERN_SET.has(room.layPattern)) {
      throw new Error(`rooms(${id}): invalid layPattern "${room.layPattern}"`);
    }

    const floor = byId.get(room.floorId);
    if (!floor) {
      throw new Error(`rooms(${id}): floorId "${room.floorId}" does not exist in floors`);
    }
    if (!floor.suitedTo.includes(room.roomType)) {
      throw new Error(
        `rooms(${id}): floor "${room.floorId}" is not suited to roomType "${room.roomType}"`,
      );
    }

    if (!Number.isInteger(room.areaSqm) || room.areaSqm < 1 || room.areaSqm > 200) {
      throw new Error(`rooms(${id}): areaSqm must be an integer between 1 and 200`);
    }
    if (!Number.isInteger(room.daysOnSite) || room.daysOnSite < 1 || room.daysOnSite > 10) {
      throw new Error(`rooms(${id}): daysOnSite must be an integer between 1 and 10`);
    }
    if (!room.caption?.trim()) throw new Error(`rooms(${id}): caption is required`);
    if (room.featured) featuredCount += 1;
  }

  if (featuredCount !== 3) {
    throw new Error(`rooms: expected exactly 3 featured rooms, found ${featuredCount}`);
  }
}

export function featuredRooms(list: readonly RoomInstall[] = rooms): RoomInstall[] {
  return list.filter(r => r.featured);
}
