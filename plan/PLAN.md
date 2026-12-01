# Website plan

This repository already contains the GitHub template files. To build this website, tell the coding
agent **`Implement plan/PLAN.md`**. The agent should read the
[build instructions](PROMPT_TEMPLATE.md) in this folder and the root [AGENTS.md](../AGENTS.md), then
implement the brief below.

## Business and audience

- Business and website purpose — Juniper & Joist Flooring supplies and installs timber, vinyl and
  carpet floors from a small showroom with its own install crews. It serves homeowners renovating
  or building, landlords refreshing rentals, and small builders who need a floor supplied and laid.
  This is a **sample for the Jamstacks gallery**: the business, people and contact details are
  fictitious.
- Visitor priority — The home page answers "What will this floor look like in my room, and how do I
  get it measured and priced?" on the first screen. The single primary action is
  **Request an on-site measure**, which goes to Contact. Ordering free samples is the secondary
  action and goes to `/samples/`.
- Business details (all stored once in `content/business.ts`):
  - Email: `hello@next-flooring-rustic.jamstacks.net` (public, always visible on Contact)
  - Phone: `(03) 5400 2718`
  - Showroom address: `41 Mitchell Street, Bendigo VIC 3550`, Australia
  - Service area: `Bendigo and towns within about 60 km of the showroom` (measures and installs)
  - Showroom hours: Monday–Friday 08:00–17:00, Saturday 09:00–13:00, Sunday closed. Same-day
    intervals only; no overnight hours.
  - Time zone: `Australia/Melbourne` (set `timeZone` in `site.config.json`)
  - Currency: AUD, all prices per square metre including GST
- Public metadata:
  - Meta description: "Timber, vinyl and carpet floors shown in finished rooms. Free samples to
    take home and an on-site measure before you're quoted."
  - Domain: `next-flooring-rustic.jamstacks.net`
  - schema.org type: `HomeAndConstructionBusiness` with `address`, `telephone`, `email`,
    `openingHoursSpecification`, `areaServed` and `priceRange` derived from content
  - Template ID: `next-flooring-rustic` (type `flooring`, style `rustic`)
  - Gallery name: `Juniper & Joist Flooring`
  - Gallery description: "A rustic flooring-showroom theme: a peg rail of sample boards that
    re-lays the floor of a drawn room in timber, vinyl or carpet, floors hung as sample boards with
    kraft swing tags and guide prices per m², a material and samples filter, finished rooms pinned
    to a site board, a free-sample satchel guide, a tape-measure walk through measure day, showroom
    hours with an open-now line, map and a Jamstacks contact component for measure and sample
    enquiries."

## Pages and content

Navigation, in order: **Floors**, **Rooms**, **Samples**, **Measure**, **Contact**. The header
also carries a compact "Request a measure" button (to Contact) from 768px up.

- Home (`/`)
  - Hero headline (single plain string, the only child of `Hero.Heading`):
    "See the floor in your room before a single board goes down."
  - Hero introduction (single string): "Timber, vinyl and carpet, chosen from samples you can take
    home and laid by our own crew after we've measured every room."
  - Primary action: "Request an on-site measure" → `/contact/`. Secondary: "Order free samples"
    → `/samples/`.
  - Sections in order:
    1. Hero with the signature peg-rail floor swap (see Design).
    2. "Three ways underfoot": timber, vinyl and carpet, each with one sentence, a guide
       "from" price per m² computed from the floors collection, and a link to its filtered
       section on `/floors/`.
    3. "Laid and lived in": three featured finished rooms from the rooms collection (flagged
       `featured`), linking to `/rooms/`.
    4. "Take the floor home": how free samples work in three short rules, linking to
       `/samples/`.
    5. "Measure day": the four measure-day steps in brief, linking to `/measure/`.
    6. "Find the showroom": address, hours with open-now line, phone, map and the location
       sentences (the only place on Home the town or landmark is named).
    7. Closing band: "Every quote starts with a tape measure." with the primary action.
- Floors (`/floors/`, nav "Floors")
  - Purpose: the full range with guide prices, specs and sample availability.
  - Sections: page head; filter bar (All, Timber, Vinyl, Carpet, plus a "Samples available"
    toggle); one section per material (`#timber`, `#vinyl`, `#carpet`) listing its floors;
    "What's under the floor" cutaway explaining subfloor, moisture barrier, underlay and floor by
    material; guide-price note ("Guide prices per m² including GST. Your quote follows the
    measure and covers preparation, trims and removal of old floors."); CTA to Contact.
- Rooms (`/rooms/`, nav "Rooms")
  - Purpose: finished installs, each showing which floor was used and how it was laid.
  - Sections: page head; room-type filter (All, Living, Kitchen, Bedroom, Wet areas, Hallways and
    stairs); the site board of rooms; "Ask for this floor" CTA to Contact.
- Samples (`/samples/`, nav "Samples")
  - Purpose: explain free samples and help visitors name the ones they want in their enquiry.
  - Sections: page head; "How samples work" (three numbered rules: up to four free samples per
    request, collect from the showroom or have them posted, keep them as long as you need);
    "What's in the satchel" (sample sizes: timber and vinyl offcuts about 200 × 150 mm, carpet
    squares about 250 × 250 mm, with a care card); "Floors with samples" checklist of every
    floor where `sampleAvailable` is true, grouped by material, showing the floor name to copy
    into the message; "Can't get a sample?" note that recycled and one-off batches are shown in
    the showroom only; CTA "Ask for samples" → `/contact/`.
- Measure (`/measure/`, nav "Measure")
  - Purpose: what an on-site measure involves and what happens after.
  - Sections: page head; the four steps along a tape measure:
    1. "Send an enquiry" — tell us the rooms, rough size and floors you like.
    2. "We visit and measure" — about 45 minutes; we check subfloor, moisture, doorways and
       stairs and bring samples.
    3. "Your written quote" — itemised within three working days of the visit.
    4. "Install days" — scheduled together once you accept the quote; we move furniture back
       within reason.
    "Before we arrive" checklist (clear access, note which furniture stays, pets settled, any old
    floor you want lifted); service area (from `content/business.ts`); "Measure questions" as
    expandable `<details>` (Is the measure free? Free within the service area. Do I have to
    decide on the day? No. Can you lift old floors? Yes, priced in the quote. Do you lay over
    concrete slabs? Yes, after a moisture test.); CTA to Contact.
- Contact (`/contact/`, nav "Contact") — see Contact below.
- 404 — "That board's been lifted." with links to Home, Floors and Contact.
- Core content (typed files in `content/`, validated in tests):
  - `content/floors.ts` — the range. Fields:
    - `id` (URL-safe, unique), `name`, `material` (`timber` | `vinyl` | `carpet`),
      `construction` (string), `finish` (one sentence describing colour and surface)
    - `widthMm`, `lengthMm` (optional; omitted for random-length and broadloom), `thicknessMm`
    - `wearLayerMm` (timber and vinyl only), `pileWeightGsm` and `rollWidthM` (carpet only)
    - `suitedTo`: array of `living` | `kitchen` | `bedroom` | `wet` | `hall-stairs`
    - `supplyPerSqm` and `installedFromPerSqm` (AUD integers, 10–500, installed ≥ supply)
    - `sampleAvailable` (boolean), `stock` (`in-stock` or `{ indentWeeks: number }`, 1–12)
    - `look`: key of an art pattern defined in the floor-art component (validated against the
      pattern list), `note`: one sentence shown on its tag
    - Entries:

      | id | name | material | construction | size (mm) | wear / pile | supply | installed from | sample | stock | look |
      | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
      | `spotted-gum-solid` | Spotted Gum | timber | Solid hardwood | 130 w, 19 t | — | 112 | 168 | yes | in stock | `gum-warm` |
      | `blackbutt-engineered` | Blackbutt | timber | Engineered | 180 w, 14 t | 4 mm wear | 89 | 129 | yes | in stock | `blackbutt-pale` |
      | `european-oak-herringbone` | European Oak Herringbone | timber | Engineered blocks | 90 × 600, 15 t | 4 mm wear | 134 | 205 | yes | indent 3 wks | `oak-herringbone` |
      | `smoked-oak-wide` | Smoked Oak Wide Board | timber | Engineered | 240 w, 15 t | 4 mm wear | 118 | 165 | yes | indent 4 wks | `oak-smoked` |
      | `recycled-messmate` | Recycled Messmate | timber | Solid, reclaimed | mixed 85–135 w, 19 t | — | 145 | 215 | no | in stock | `messmate-reclaimed` |
      | `coastal-oak-hybrid` | Coastal Oak Hybrid | vinyl | Hybrid rigid core, waterproof | 228 × 1520, 6.5 t | 0.55 mm wear | 49 | 79 | yes | in stock | `vinyl-oak-light` |
      | `grey-ash-glue-down` | Grey Ash Plank | vinyl | Glue-down LVP | 180 × 1220, 2.5 t | 0.5 mm wear | 39 | 69 | yes | in stock | `vinyl-ash-grey` |
      | `bluestone-tile-hybrid` | Bluestone Tile | vinyl | Hybrid tile, waterproof | 305 × 610, 6.5 t | 0.55 mm wear | 55 | 89 | yes | in stock | `vinyl-stone` |
      | `honey-herringbone-click` | Honey Herringbone | vinyl | Hybrid click herringbone | 120 × 600, 6 t | 0.5 mm wear | 62 | 98 | yes | indent 2 wks | `vinyl-herringbone` |
      | `oatmeal-wool-loop` | Oatmeal Wool Loop | carpet | 100% wool loop pile | 3.66 m roll | 1400 g/m² | 95 | 128 | yes | in stock | `carpet-loop` |
      | `charcoal-nylon-twist` | Charcoal Twist | carpet | Solution-dyed nylon twist | 3.66 m roll | 1100 g/m² | 68 | 96 | yes | in stock | `carpet-twist` |
      | `sandstone-wool-blend` | Sandstone Velour | carpet | 80/20 wool-blend cut pile | 4 m roll | 1250 g/m² | 82 | 112 | yes | indent 2 wks | `carpet-cut` |

    - Notes (one per floor, written in the file), e.g. Spotted Gum: "Hard-wearing Australian
      hardwood with a lively grain that hides everyday scuffs." Recycled Messmate: "Reclaimed
      boards with nail holes and character; see the current batch in the showroom."
    - `suitedTo` must be sensible: timber never `wet`; hybrids include `wet`; carpet never
      `kitchen` or `wet`.
  - `content/rooms.ts` — finished rooms. Fields: `id`, `title`, `roomType` (same values as
    `suitedTo`), `floorId` (must reference a floor whose `suitedTo` includes the room type),
    `areaSqm` (1–200), `layPattern` (`straight` | `herringbone` | `tile-offset` | `broadloom`),
    `daysOnSite` (1–10), `caption` (one sentence), `featured` (boolean, exactly three true).
    Entries:

    | id | title | roomType | floorId | m² | lay | days | featured |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | `sunroom-spotted-gum` | North-facing sunroom | living | `spotted-gum-solid` | 32 | straight | 3 | yes |
    | `hallway-oak-herringbone` | Long hallway in herringbone | hall-stairs | `european-oak-herringbone` | 14 | herringbone | 2 | yes |
    | `family-kitchen-hybrid` | Family kitchen and meals | kitchen | `coastal-oak-hybrid` | 41 | straight | 1 | yes |
    | `ensuite-bluestone` | Ensuite and laundry | wet | `bluestone-tile-hybrid` | 11 | tile-offset | 1 | no |
    | `main-bedroom-wool-loop` | Main bedroom | bedroom | `oatmeal-wool-loop` | 18 | broadloom | 1 | no |
    | `staircase-charcoal-twist` | Staircase and landing | hall-stairs | `charcoal-nylon-twist` | 9 | broadloom | 1 | no |
    | `garage-studio-smoked-oak` | Converted garage studio | living | `smoked-oak-wide` | 26 | straight | 2 | no |

  - `content/business.ts` — name, email, phone, address (street, locality, region, postcode,
    country), service area, opening hours (seven records), price range string and the enquiry
    copy.
  - Most frequent owner edits: a floor's `supplyPerSqm` / `installedFromPerSqm`, toggling
    `sampleAvailable`, changing `stock` between in stock and an indent lead time, and adding a
    new room to `content/rooms.ts`.
- Contact (`/contact/`)
  - Page head: "Request an on-site measure"; introduction: "Tell us about the rooms and the floors
    you like. We'll reply to arrange a time to measure; nothing is booked until we confirm it."
  - The enquiry form is for measure requests, sample requests and product questions.
  - The hosted form has name, email and message only. A "Useful to include in your message" list
    beside it: the rooms and rough size in m²; the floors you're considering (names from the Floors
    page); your suburb or town; what's on the floor now and whether it needs lifting; days and
    times that suit a visit; for samples, up to four floor names and whether you'll collect them
    or need them posted (with a postal address).
  - The public email is always visible, with phone and showroom hours beside the form.
  - Wording rule: measure visits, samples, quotes and installs are all **enquiries**. Copy says
    "request" and "we'll reply to confirm"; nothing says booked, scheduled, ordered or confirmed,
    and no prices are promised beyond "guide prices".

## Design and behavior

- Visual direction — **"Showroom peg rail and kraft swing tags"**: a country flooring showroom
  with limewashed plaster walls, sample boards hanging from a timber peg rail, brown kraft swing
  tags on string, stencilled crate marks, a carpenter's-pencil tally and a chalk line snapped
  across the subfloor.
  - Layout: wide, floor-led compositions. Sections are framed like rooms, with a skirting-board
    rule at the base of key sections and floor planks or carpet pile running out under the
    content. Asymmetric grids, oversized material names and full-bleed kraft and timber bands.
  - Type (npm, self-hosted, OFL):
    - Display: **Bevan** (`@fontsource/bevan`), a heavy slab, for headings and the wordmark.
    - Body: **Lora** (`@fontsource-variable/lora`), a warm book serif, for copy, with italic for
      the wordmark ampersand and captions.
    - Labels: **Stardos Stencil** (`@fontsource/stardos-stencil`) for crate marks, tag specs,
      filter chips and small caps labels only, never for paragraphs.
  - Light palette ("limewash and juniper"):
    - background limewash `#F3EEE4`, raised surface `#FBF8F2`, kraft `#D9C29C`, kraft deep
      `#BE9F6F`
    - ink `#2A241F`, muted ink `#655A4E`, rule/line `#CDBDA3`
    - primary juniper `#2E5B4F` (white text 7.7:1), primary hover `#244A40`
    - accent ochre `#A9611F` (tags, prices, chalk line), berry `#46607E` (links on kraft)
  - Dark palette ("after-hours showroom", lamp-lit smoked oak, not an inversion):
    - background smoked oak `#1C1814`, raised surface `#26201A`, kraft `#4A3A27`, kraft deep
      `#5C4831`
    - ink `#EEE4D3`, muted ink `#B5A691`, rule/line `#3D342A`
    - primary juniper `#3A7364` (white text 5.5:1), primary hover `#2F6658` (deeper on hover so white text stays above 4.5:1)
    - accent ochre `#D99A5A`, berry `#9DB4CF`
    - Textures stay: plaster grain and wood grain dim but remain visible; tags get a warm lamp
      glow edge.
  - Textures: SVG `feTurbulence` plaster grain on page backgrounds, a kraft fibre texture on tags
    and bands, wood-grain hatching on boards. Textures are CSS background images defined in
    `app/tailwind.input.css`, disabled in print.
  - Signature element — **the peg-rail floor swap**: a drawn room in one-point perspective with a
    peg rail of hanging sample boards and carpet swatches. Choosing a sample re-lays the room's
    floor in that material (planks lay in a quick back-to-front wave, carpet rolls out), and the
    kraft tag under the rail shows the floor's name, construction and "from" installed price,
    linking to its entry on `/floors/`. It appears in the Home hero and at the top of
    `/floors/` (with the full range on the rail there).
  - Wordmark: `config.name` set in Bevan; if the name contains "&" or "and", that word is set in
    Lora italic in ochre, otherwise the whole name is plain Bevan. Beside it a small drawn
    "board-end" mark (abstract growth rings, no letters). Wraps to two lines at narrow widths
    rather than shrinking below 1.25rem.
- Artwork — all inline SVG components, no photography or stock. Shared drawing style: 2px ink
  line (`currentColor`/ink token) with slightly irregular hand-drawn ends, flat fills from the
  palette, wood grain as fine 1px hatching and growth-ring arcs, carpet as stipple dots,
  plaster and kraft grain via one shared `feTurbulence` filter, ochre chalk-line accents. No
  business-specific text anywhere in the art; the only words drawn are generic ("SAMPLE",
  "No. 12", "m²", "FLOORS").
  - **Hero room** — one-point perspective living room: limewashed back wall with a window and
    long low bench, a skirting board, a floor that fills the bottom half with per-material
    patterns (straight planks, herringbone, tile-offset, carpet pile), and the peg rail across the
    upper wall holding five to eight hanging sample boards on twine. Floor patterns are driven
    by each floor's `look` key. The floor tag below the rail is live HTML, not art.
  - **Floor looks** — twelve pattern definitions keyed by `look` (gum-warm, blackbutt-pale,
    oak-herringbone, oak-smoked, messmate-reclaimed with nail holes, vinyl-oak-light,
    vinyl-ash-grey, vinyl-stone, vinyl-herringbone, carpet-loop, carpet-twist, carpet-cut). Used
    by the hero, sample boards, room drawings and the samples checklist.
  - **Sample board** — a hanging board or carpet square with a drilled hole, twine and a peg,
    filled with its look; used for every floor on `/floors/`.
  - **Kraft swing tag** — tag shape with reinforced eyelet and string, as a CSS/SVG frame around
    live HTML text (name, specs, prices, availability stamps).
  - **Underfoot cutaway** — a cross-section block for each material: concrete slab or timber
    joists, moisture barrier, underlay or foam, and the floor layer; layers labelled with
    live HTML beside the art.
  - **Room drawings** — six small one-point perspective rooms (living, kitchen, bedroom, wet
    area, hallway, staircase) whose floor uses the room's floor look and lay pattern.
  - **Dividers** — a snapped ochre chalk line with a chalk-dust puff; a tape-measure strip with
    cm ticks and generic numerals; a skirting-board-and-floor-edge rule for the bottom of bands.
  - **Sample satchel** — an open kraft satchel with three offcuts and a carpet square poking out
    and a blank care card.
  - **Icons** (24px, same line style): timber board, click vinyl plank, carpet pile, sample
    satchel, tape measure, knee pads, moisture meter, trowel, clock, pin, phone, mail.
  - **404 art** — a floor with one plank lifted and leaning against the wall, revealing joists and
    a single lost sample board underneath.
  - **OG image** (1200 × 630) — the peg rail of hanging sample boards over a herringbone floor in
    one-point perspective with a kraft swing tag that is blank or carries only "SAMPLE". No name,
    headline or contact details.
  - **Site icon** — the board-end growth-ring mark.
- Page compositions
  - Header: plaster-grain bar with a timber peg-rail rule along its bottom edge; wordmark left,
    nav centre-right in Stardos Stencil, "Request a measure" juniper button, theme toggle. Mobile:
    wordmark and a menu button; the menu drops down as a kraft panel.
  - Footer: a full-bleed floorboard band (wood grain) with a skirting rule on top; contact,
    hours and address on kraft tags pinned to the boards; nav; small print.
  - Page heads (all inner pages): left-aligned Bevan title over the snapped chalk line, a short
    intro, and on the right a cropped piece of the page's art (plank fan on Floors, room
    drawing on Rooms, satchel on Samples, tape measure on Measure, swing tag on Contact).
  - Home
    1. Hero — split composition: headline, introduction and both actions at left over limewash;
       the hero room fills the right two-thirds, bleeding off the right edge, with the floor
       running under the text column. 1440px: headline at about 5rem over three to four lines,
       peg rail of eight samples, tag beneath. 390px: wordmark header, headline at about 2.5rem,
       introduction, primary action full-width, secondary as a text link, then the room art at
       full width with the rail scrolling horizontally (five samples visible) and the tag below.
    2. Three ways underfoot — full-bleed kraft band; three oversized stencil words ("TIMBER",
       "VINYL", "CARPET") set as a staggered stack, each paired with a sample-board offcut, its
       sentence and the "from" price on a mini tag. Not a card grid.
    3. Laid and lived in — limewash; three room drawings pinned to a pale timber site board at
       slight rotations, each with a swing tag (title, floor name, m²); offset two-column with
       one large and two small.
    4. Take the floor home — split: the satchel art large on the left breaking out of the band,
       three numbered rules on the right with oversized Bevan numerals 1–3.
    5. Measure day — full-bleed dark timber band; a tape measure runs horizontally across (it
       turns vertical below 768px) with the four steps hung at tick marks.
    6. Find the showroom — two columns: a kraft tag "shop card" with address, phone, hours and
       open-now line; a framed map with the chalk-line divider; location sentences under the
       card.
    7. Closing band — juniper band with a chalk line snapped across, the closing line and the
       primary action in white.
  - Floors — page head; peg-rail floor swap with the full range; sticky filter bar of stencil
    chips; per material, boards hang from a long peg rail in a horizontal row (wrapping into two
    or three columns of hanging boards with tags below at 1440px, single column at 390px). Each
    tag shows name, construction, size, wear or pile, suited rooms as small icons, supply and
    installed-from price, "Sample available" stamp and stock ("In stock" or "About N weeks").
    Then the cutaway band (three cross-sections side by side on kraft), the price note on a
    pencilled paper slip, and the CTA band.
  - Rooms — page head; filter chips; site board: a full-width pale timber board with rooms pinned
    as an irregular masonry of drawings with tags, varied sizes; CTA band.
  - Samples — page head; rules as three large numerals along a chalk line; "What's in the
    satchel" with the satchel art and dimensions on a care card; the checklist styled as a
    pencilled order slip with each floor's mini swatch and name; "Can't get a sample?" as a
    small stamped note; CTA.
  - Measure — page head; vertical tape measure on the left at all widths with the four steps at
    ticks; "Before we arrive" as a carpenter's-pencil tally list on a kraft panel; service area
    on a pinned tag; FAQ as stencil-labelled `<details>` on lined paper; CTA.
  - Contact — two-column: left a kraft swing tag holding email (always visible), phone, address
    and hours plus the "Useful to include" list; right the hosted form (or email fallback) in a
    raised limewash panel with a skirting rule. 390px: tag first, then form.
  - 404 — the lifted-plank art large, the heading and three links as small tags on twine.
  - Print: plain serif on white, art and textures hidden except a small board-end mark, URLs
    after links.
- Design for replaceable copy
  - Hero headline and introduction are single strings as given above; the `Hero.Heading`
    component may style the final clause in ochre by splitting the string on its last comma or
    sentence; nothing is hand-split.
  - The name is read from `site.config.json` (`config.name`) everywhere: header, footer,
    `<title>`, metadata, OG alt text, structured data. No sign or label in the art carries it.
  - Email, phone, address, service area, hours and price range live once in
    `content/business.ts`; pages, footer, Contact, metadata and JSON-LD read them from there.
  - Location: the town and the landmark appear only in the "Find the showroom" block on Home
    and the address line. Those sentences: "Our showroom is on Mitchell Street in the centre of
    Bendigo, a short walk from Rosalind Park." and "Street parking is out front, with room to
    load sample boards." No custom streets map; the map uses the shared `GoogleMap` helper with
    the stored address.
  - Lengths: header, footer, tags and hero must hold a 12-character and a 45-character name, a
    headline half or double the demo's length, and a two-line address at 390px. Tags grow in
    height rather than truncating.
  - Blank phone, address, hours or service area hide their rows, the map and the open-now line
    cleanly with no stray labels or separators.
- Interactions
  - Peg-rail floor swap (client component): samples are buttons with `aria-pressed` in a
    labelled group, operable by arrow keys and Enter/Space; the live tag updates and is
    announced via a polite live region. The floor re-lays with a 400 ms wave; under reduced
    motion it swaps instantly. Without JavaScript the room shows the first featured floor and
    each sample is a link to `/floors/#<id>`.
  - Floors filter (client component): material chips and a "Samples available" toggle filter the
    rendered boards, update the URL hash (`#timber` etc.) and show a count ("8 floors"). Without
    JavaScript every material section renders in full and the chips are anchor links.
  - Rooms filter: same pattern as Floors; without JavaScript all rooms show.
  - Open-now line: computed in the browser from the seven `OpeningHours` records in
    `Australia/Melbourne`, refreshed every minute ("Showroom open now · closes 5:00 pm" /
    "Showroom closed · opens 9:00 am Saturday"). Static copy is neutral ("Showroom hours").
    Same-day intervals only.
  - Measure FAQ uses native `<details>`; no JavaScript needed.
  - Hover: sample boards swing slightly on their pegs and tags lift; all motion disabled under
    `prefers-reduced-motion`.
- Acceptance criteria
  - Visual:
    - The first screen at 390px shows the wordmark, the headline, the primary action and at least
      the top of the hero room with the peg rail; at 1440px the full room and rail sit beside the
      headline without scrolling.
    - The peg-rail floor swap appears on Home and on `/floors/`, and choosing a timber, a vinyl
      and a carpet sample visibly re-lays the floor in screenshots.
    - No two consecutive Home sections share a layout or background treatment.
    - The header, footer, every page head, Contact and the 404 use the themed type, textures and
      art; nothing could pass for the neutral starter.
    - Floors are shown as hanging sample boards with kraft tags and rooms as pinned drawings, not
      as uniform cards.
    - Dark mode keeps the plaster and wood textures, kraft tags and art with the same character,
      and juniper buttons keep white text in both modes.
    - No artwork, the OG image or any generated image contains the business name, slogan, address,
      phone or other business-specific text.
    - Changing the name in `site.config.json` to a 45-character name, the headline to a much
      shorter or longer string, and blanking the phone updates every visible occurrence and the
      layout holds at 390px and 1440px.
  - Brief-specific:
    - Floors validation: unique URL-safe IDs; `material` is one of the three; prices are integers
      10–500 with installed ≥ supply; timber and vinyl have `wearLayerMm` or are solid timber,
      carpet has `pileWeightGsm` and `rollWidthM` and no wear layer; indent weeks 1–12; `look` is
      a known pattern; `suitedTo` rules (timber not wet, carpet not kitchen or wet) hold. Failures
      name the floor id.
    - Rooms validation: unique IDs; `floorId` exists and that floor suits the room type; area and
      days in range; exactly three `featured`. Failures name the room id.
    - Home's "from" prices equal the lowest `installedFromPerSqm` per material.
    - The Samples checklist lists exactly the floors with `sampleAvailable: true`.
    - Hours: tests for open/closed at 07:59, 08:00, 16:59 and 17:00 on a weekday, Saturday 13:00
      closing, Sunday closed, and both Melbourne DST transitions (first Sunday of April and first
      Sunday of October).
    - Wording: no page or content string says a measure, sample or install is "booked",
      "confirmed" or "ordered"; Contact says nothing is booked until the business confirms.
    - Owner edit, end to end: setting `sampleAvailable: false` on Coastal Oak Hybrid removes its
      "Sample available" stamp on `/floors/` and its line on `/samples/` after a rebuild, and
      changing Spotted Gum's `installedFromPerSqm` updates its tag and, if lowest, the Home
      "from" price.
