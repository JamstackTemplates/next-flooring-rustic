export const MATERIALS = ['timber', 'vinyl', 'carpet'] as const;
export type Material = (typeof MATERIALS)[number];

export const ROOM_TYPES = ['living', 'kitchen', 'bedroom', 'wet', 'hall-stairs'] as const;
export type RoomType = (typeof ROOM_TYPES)[number];

export const FLOOR_LOOKS = [
  'gum-warm',
  'blackbutt-pale',
  'oak-herringbone',
  'oak-smoked',
  'messmate-reclaimed',
  'vinyl-oak-light',
  'vinyl-ash-grey',
  'vinyl-stone',
  'vinyl-herringbone',
  'carpet-loop',
  'carpet-twist',
  'carpet-cut',
] as const;
export type FloorLook = (typeof FLOOR_LOOKS)[number];

export type StockStatus = 'in-stock' | { indentWeeks: number };

export interface Floor {
  /** URL-safe, unique identifier used for anchors and room references. */
  id: string;
  /** Display name shown on sample tags and checklists. */
  name: string;
  /** Material family: timber, vinyl or carpet. */
  material: Material;
  /** Construction summary, e.g. Solid hardwood, Engineered, Hybrid rigid core. */
  construction: string;
  /** One sentence describing colour and surface finish. */
  finish: string;
  /** Board or tile width in mm (omitted for broadloom carpet or mixed reclaimed widths). */
  widthMm?: number;
  /** Mixed width label when boards vary, e.g. "mixed 85–135". */
  widthRangeMm?: string;
  /** Board or tile length in mm (omitted for random-length timber and broadloom carpet). */
  lengthMm?: number;
  /** Total board/plank thickness in mm (omitted for broadloom carpet). */
  thicknessMm?: number;
  /** Wear layer thickness in mm (engineered timber and vinyl only; omitted for solid timber and carpet). */
  wearLayerMm?: number;
  /** Carpet pile weight in g/m² (carpet only). */
  pileWeightGsm?: number;
  /** Carpet roll width in metres (carpet only). */
  rollWidthM?: number;
  /** Room types this floor is suited to. Timber never suits wet; carpet never suits kitchen or wet. */
  suitedTo: RoomType[];
  /** Supply-only guide price per m² in AUD (integer, 10–500, including GST). */
  supplyPerSqm: number;
  /** Installed-from guide price per m² in AUD (integer, 10–500, >= supplyPerSqm, including GST). */
  installedFromPerSqm: number;
  /** Whether take-home samples are available for this floor. */
  sampleAvailable: boolean;
  /** Stock availability: 'in-stock' or { indentWeeks: 1..12 }. */
  stock: StockStatus;
  /** Key of the SVG pattern used in the hero room, sample boards and room drawings. */
  look: FloorLook;
  /** One-sentence showroom note printed on the floor's kraft tag. */
  note: string;
}

export const MATERIAL_LABELS: Record<Material, string> = {
  timber: 'Timber',
  vinyl: 'Vinyl',
  carpet: 'Carpet',
};

export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  living: 'Living',
  kitchen: 'Kitchen',
  bedroom: 'Bedroom',
  wet: 'Wet areas',
  'hall-stairs': 'Hallways and stairs',
};

export const floors: Floor[] = [
  {
    id: 'spotted-gum-solid',
    name: 'Spotted Gum',
    material: 'timber',
    construction: 'Solid hardwood',
    finish: 'Warm honey-brown to chestnut tones with a matte hardwax oil finish.',
    widthMm: 130,
    thicknessMm: 19,
    suitedTo: ['living', 'kitchen', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 112,
    installedFromPerSqm: 168,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'gum-warm',
    note: 'Hard-wearing Australian hardwood with a lively grain that hides everyday scuffs.',
  },
  {
    id: 'blackbutt-engineered',
    name: 'Blackbutt',
    material: 'timber',
    construction: 'Engineered',
    finish: 'Pale straw-blonde Australian boards with a low-sheen brushed matte coat.',
    widthMm: 180,
    thicknessMm: 14,
    wearLayerMm: 4,
    suitedTo: ['living', 'kitchen', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 89,
    installedFromPerSqm: 129,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'blackbutt-pale',
    note: 'Bright coastal timber on a stable multi-ply core that sits flat over slabs.',
  },
  {
    id: 'european-oak-herringbone',
    name: 'European Oak Herringbone',
    material: 'timber',
    construction: 'Engineered blocks',
    finish: 'Mid-warm natural oak with wire-brushed grain and micro-bevelled edges.',
    widthMm: 90,
    lengthMm: 600,
    thicknessMm: 15,
    wearLayerMm: 4,
    suitedTo: ['living', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 134,
    installedFromPerSqm: 205,
    sampleAvailable: true,
    stock: { indentWeeks: 3 },
    look: 'oak-herringbone',
    note: 'Precision tongue-and-groove blocks that bring quiet rhythm to entries and halls.',
  },
  {
    id: 'smoked-oak-wide',
    name: 'Smoked Oak Wide Board',
    material: 'timber',
    construction: 'Engineered',
    finish: 'Deep fumed umber oak with a dry-oil satin sheen and generous plank width.',
    widthMm: 240,
    thicknessMm: 15,
    wearLayerMm: 4,
    suitedTo: ['living', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 118,
    installedFromPerSqm: 165,
    sampleAvailable: true,
    stock: { indentWeeks: 4 },
    look: 'oak-smoked',
    note: 'Wide-format smoked boards that anchor open rooms and pair cleanly with limewash.',
  },
  {
    id: 'recycled-messmate',
    name: 'Recycled Messmate',
    material: 'timber',
    construction: 'Solid, reclaimed',
    finish: 'Weathered golden-brown salvaged boards with gum veins and natural patina.',
    widthRangeMm: 'mixed 85–135',
    thicknessMm: 19,
    suitedTo: ['living', 'kitchen', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 145,
    installedFromPerSqm: 215,
    sampleAvailable: false,
    stock: 'in-stock',
    look: 'messmate-reclaimed',
    note: 'Reclaimed boards with nail holes and character; see the current batch in the showroom.',
  },
  {
    id: 'coastal-oak-hybrid',
    name: 'Coastal Oak Hybrid',
    material: 'vinyl',
    construction: 'Hybrid rigid core, waterproof',
    finish: 'Light weathered oak plank with subtle embossed grain and matte finish.',
    widthMm: 228,
    lengthMm: 1520,
    thicknessMm: 6.5,
    wearLayerMm: 0.55,
    suitedTo: ['living', 'kitchen', 'bedroom', 'wet', 'hall-stairs'],
    supplyPerSqm: 49,
    installedFromPerSqm: 79,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'vinyl-oak-light',
    note: 'Waterproof click-lock planks with built-in acoustic backing for busy kitchens.',
  },
  {
    id: 'grey-ash-glue-down',
    name: 'Grey Ash Plank',
    material: 'vinyl',
    construction: 'Glue-down LVP',
    finish: 'Soft driftwood-grey ash look with a quiet, slip-resistant matte texture.',
    widthMm: 180,
    lengthMm: 1220,
    thicknessMm: 2.5,
    wearLayerMm: 0.5,
    suitedTo: ['living', 'kitchen', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 39,
    installedFromPerSqm: 69,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'vinyl-ash-grey',
    note: 'Low-profile direct-stick vinyl suited to rentals and rooms with tight door clearances.',
  },
  {
    id: 'bluestone-tile-hybrid',
    name: 'Bluestone Tile',
    material: 'vinyl',
    construction: 'Hybrid tile, waterproof',
    finish: 'Charcoal-slate stone look with fine mineral speckle and micro-grout bevel.',
    widthMm: 305,
    lengthMm: 610,
    thicknessMm: 6.5,
    wearLayerMm: 0.55,
    suitedTo: ['kitchen', 'wet', 'hall-stairs'],
    supplyPerSqm: 55,
    installedFromPerSqm: 89,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'vinyl-stone',
    note: 'Warmer underfoot than ceramic tile and sealed against laundry and ensuite splashes.',
  },
  {
    id: 'honey-herringbone-click',
    name: 'Honey Herringbone',
    material: 'vinyl',
    construction: 'Hybrid click herringbone',
    finish: 'Warm amber-oak herringbone planks with natural knot detail and low sheen.',
    widthMm: 120,
    lengthMm: 600,
    thicknessMm: 6,
    wearLayerMm: 0.5,
    suitedTo: ['living', 'kitchen', 'bedroom', 'wet', 'hall-stairs'],
    supplyPerSqm: 62,
    installedFromPerSqm: 98,
    sampleAvailable: true,
    stock: { indentWeeks: 2 },
    look: 'vinyl-herringbone',
    note: 'Classic herringbone pattern in a waterproof rigid plank that clicks together cleanly.',
  },
  {
    id: 'oatmeal-wool-loop',
    name: 'Oatmeal Wool Loop',
    material: 'carpet',
    construction: '100% wool loop pile',
    finish: 'Heathered raw-oatmeal textured loop in undyed New Zealand wool.',
    pileWeightGsm: 1400,
    rollWidthM: 3.66,
    suitedTo: ['living', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 95,
    installedFromPerSqm: 128,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'carpet-loop',
    note: 'Springy, naturally insulating wool loop that keeps bedrooms warm through winter.',
  },
  {
    id: 'charcoal-nylon-twist',
    name: 'Charcoal Twist',
    material: 'carpet',
    construction: 'Solution-dyed nylon twist',
    finish: 'Deep charcoal-slate flecked cut twist with high stain and fade resistance.',
    pileWeightGsm: 1100,
    rollWidthM: 3.66,
    suitedTo: ['living', 'bedroom', 'hall-stairs'],
    supplyPerSqm: 68,
    installedFromPerSqm: 96,
    sampleAvailable: true,
    stock: 'in-stock',
    look: 'carpet-twist',
    note: 'Dense, hard-wearing twist built for staircases, landings and family hallways.',
  },
  {
    id: 'sandstone-wool-blend',
    name: 'Sandstone Velour',
    material: 'carpet',
    construction: '80/20 wool-blend cut pile',
    finish: 'Warm sandstone-biscuit velvety cut pile with a soft matte finish.',
    pileWeightGsm: 1250,
    rollWidthM: 4,
    suitedTo: ['living', 'bedroom'],
    supplyPerSqm: 82,
    installedFromPerSqm: 112,
    sampleAvailable: true,
    stock: { indentWeeks: 2 },
    look: 'carpet-cut',
    note: 'Plush wool-nylon blend that pairs softness underfoot with steady resilience.',
  },
];

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOOK_SET = new Set<string>(FLOOR_LOOKS);
const MATERIAL_SET = new Set<string>(MATERIALS);
const ROOM_TYPE_SET = new Set<string>(ROOM_TYPES);

/** Validate a floors collection; throws with the offending floor id on failure. */
export function validateFloors(list: readonly Floor[] = floors): void {
  if (!list.length) throw new Error('floors: collection must not be empty');
  const seen = new Set<string>();
  for (const floor of list) {
    const id = floor.id?.trim();
    if (!id || !URL_SAFE_ID.test(id)) {
      throw new Error(`floors(${floor.id || 'missing-id'}): id must be URL-safe lowercase kebab-case`);
    }
    if (seen.has(id)) throw new Error(`floors(${id}): duplicate floor id`);
    seen.add(id);

    if (!floor.name?.trim()) throw new Error(`floors(${id}): name is required`);
    if (!MATERIAL_SET.has(floor.material)) {
      throw new Error(`floors(${id}): material must be timber, vinyl or carpet`);
    }
    if (!floor.construction?.trim()) throw new Error(`floors(${id}): construction is required`);
    if (!floor.finish?.trim()) throw new Error(`floors(${id}): finish is required`);
    if (!floor.note?.trim()) throw new Error(`floors(${id}): note is required`);

    for (const [label, price] of [
      ['supplyPerSqm', floor.supplyPerSqm],
      ['installedFromPerSqm', floor.installedFromPerSqm],
    ] as const) {
      if (!Number.isInteger(price) || price < 10 || price > 500) {
        throw new Error(`floors(${id}): ${label} must be an integer between 10 and 500`);
      }
    }
    if (floor.installedFromPerSqm < floor.supplyPerSqm) {
      throw new Error(`floors(${id}): installedFromPerSqm must be >= supplyPerSqm`);
    }

    if (floor.material === 'carpet') {
      if (floor.wearLayerMm !== undefined) {
        throw new Error(`floors(${id}): carpet must not specify wearLayerMm`);
      }
      if (!floor.pileWeightGsm || floor.pileWeightGsm <= 0) {
        throw new Error(`floors(${id}): carpet requires positive pileWeightGsm`);
      }
      if (!floor.rollWidthM || floor.rollWidthM <= 0) {
        throw new Error(`floors(${id}): carpet requires positive rollWidthM`);
      }
    } else {
      if (floor.pileWeightGsm !== undefined || floor.rollWidthM !== undefined) {
        throw new Error(`floors(${id}): ${floor.material} must not specify carpet pile/roll fields`);
      }
      const isSolidTimber =
        floor.material === 'timber' && floor.construction.toLowerCase().includes('solid');
      if (!isSolidTimber && (!floor.wearLayerMm || floor.wearLayerMm <= 0)) {
        throw new Error(`floors(${id}): engineered timber and vinyl require wearLayerMm`);
      }
      if (!floor.thicknessMm || floor.thicknessMm <= 0) {
        throw new Error(`floors(${id}): ${floor.material} requires thicknessMm`);
      }
    }

    if (floor.stock !== 'in-stock') {
      const weeks = floor.stock?.indentWeeks;
      if (!Number.isInteger(weeks) || weeks < 1 || weeks > 12) {
        throw new Error(`floors(${id}): indentWeeks must be an integer between 1 and 12`);
      }
    }

    if (!LOOK_SET.has(floor.look)) {
      throw new Error(`floors(${id}): unknown floor look "${floor.look}"`);
    }

    if (!floor.suitedTo.length) {
      throw new Error(`floors(${id}): suitedTo must list at least one room type`);
    }
    for (const room of floor.suitedTo) {
      if (!ROOM_TYPE_SET.has(room)) {
        throw new Error(`floors(${id}): invalid suitedTo room type "${room}"`);
      }
    }
    if (floor.material === 'timber' && floor.suitedTo.includes('wet')) {
      throw new Error(`floors(${id}): timber cannot be suited to wet areas`);
    }
    if (floor.material === 'carpet' && (floor.suitedTo.includes('kitchen') || floor.suitedTo.includes('wet'))) {
      throw new Error(`floors(${id}): carpet cannot be suited to kitchen or wet areas`);
    }
  }
}

/** Lowest installedFromPerSqm for a given material. */
export function lowestInstalledPrice(material: Material, list: readonly Floor[] = floors): number {
  const prices = list.filter(f => f.material === material).map(f => f.installedFromPerSqm);
  if (!prices.length) throw new Error(`No floors found for material ${material}`);
  return Math.min(...prices);
}

/** Floors that currently have take-home samples available. */
export function sampleFloors(list: readonly Floor[] = floors): Floor[] {
  return list.filter(f => f.sampleAvailable);
}

/** Look up a floor by its ID. */
export function floorById(id: string, list: readonly Floor[] = floors): Floor | undefined {
  return list.find(f => f.id === id);
}

/** Format board/roll size spec for tag display. */
export function formatFloorSize(floor: Floor): string {
  if (floor.material === 'carpet') {
    return `${floor.rollWidthM} m roll`;
  }
  const widthPart = floor.widthRangeMm
    ? `${floor.widthRangeMm} mm w`
    : floor.lengthMm
      ? `${floor.widthMm} × ${floor.lengthMm} mm`
      : `${floor.widthMm} mm w`;
  return `${widthPart}, ${floor.thicknessMm} mm t`;
}

/** Format wear layer or pile weight spec for tag display. */
export function formatFloorWear(floor: Floor): string {
  if (floor.material === 'carpet' && floor.pileWeightGsm) {
    return `${floor.pileWeightGsm} g/m² pile`;
  }
  if (floor.wearLayerMm) {
    return `${floor.wearLayerMm} mm wear layer`;
  }
  return 'Full solid depth';
}

/** Format stock status for tag display. */
export function formatStock(stock: StockStatus): string {
  return stock === 'in-stock' ? 'In stock' : `About ${stock.indentWeeks} weeks`;
}
