# Juniper & Joist Flooring (`next-flooring-rustic`)

A self-contained static Next.js website for a rustic flooring showroom supplying and installing timber, vinyl and carpet floors. Designed with limewashed plaster walls, a timber peg rail of sample boards that re-lays a drawn showroom room, kraft swing tags with guide prices per m² including GST, a finished-rooms site board, a free-sample satchel guide, a tape-measure walk through measure day, showroom hours with an open-now line, map, and an optional hosted Jamstacks enquiry form.

All business details in this template are fictitious sample data for the Jamstacks gallery.

## Local preview and checks

Requires Node 24+ and npm.

```sh
npm ci
npm run dev      # local development preview
npm run check    # unit tests + typecheck + static export build
npm start        # serve the static export in out/
```

For a GitHub Pages project-path preview:

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: peg-rail floor swap hero, materials with computed "from" prices, featured finished rooms, free-sample rules, measure-day steps, showroom details & map, HomeAndConstructionBusiness JSON-LD |
| `/floors/` | Full 12-floor range on a peg rail, sticky material & "Samples available" filter, hanging sample boards with kraft tags, underfoot cutaway diagrams, guide-price note |
| `/rooms/` | Finished installs pinned to a timber site board, filterable by room type |
| `/samples/` | Free sample rules, satchel dimensions & care card, live checklist of floors with `sampleAvailable: true` |
| `/measure/` | Four measure-day steps along a tape measure, "Before we arrive" checklist, service area, expandable measure FAQ |
| `/contact/` | Showroom details, open-now line, message checklist, and hosted Jamstacks enquiry form (with visible email fallback) |
| `/404.html` | Lifted-plank static error page with links to Home, Floors and Contact |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Public business name (`name`), meta description, hostname (`domain`), IANA `timeZone` (`Australia/Melbourne`), and Jamstacks integration (`siteId`, `cdnUrl`). Do not add business data here; the Jamstacks provisioner owns this file's shape. |
| `content/business.ts` | Public email, phone, showroom address, service area, seven weekday `OpeningHours` records, price range, and Contact enquiry copy. Blank phone, address, hours or service area hide their rows cleanly. |
| `content/floors.ts` | The 12-floor range (`id`, `name`, `material`, `construction`, dimensions, wear layer or carpet pile/roll width, `suitedTo`, `supplyPerSqm`, `installedFromPerSqm`, `sampleAvailable`, `stock`, `look`, `note`) plus validation and helpers. |
| `content/rooms.ts` | Finished installs (`id`, `title`, `roomType`, `floorId`, `areaSqm`, `layPattern`, `daysOnSite`, `caption`, `featured`) validated against `content/floors.ts`. |
| `app/**/page.tsx` | Page-specific headings, introductions, prose and calls to action written verbatim in page order. |
| `app/tailwind.input.css` | Light ("limewash and juniper") and dark ("after-hours showroom") colour tokens, `@theme inline` mappings, plaster/kraft/wood textures, `--jamstacks-*` variables, reduced-motion and print rules. |
| `components/art/` | Inline SVG floor look patterns (`floor-looks.tsx`) and bespoke showroom illustrations & icons (`showroom-art.tsx`), containing no business-specific text. |
| `lib/structured-data.ts` | `HomeAndConstructionBusiness` JSON-LD derived from `site.config.json` and `content/business.ts`. |
| `app/sitemap.ts` | Static sitemap listing all public routes. |

### Frequent owner edits

- **Update guide prices:** Edit `supplyPerSqm` or `installedFromPerSqm` in `content/floors.ts`. Home's "Three ways underfoot" "from" prices recompute automatically from the lowest `installedFromPerSqm` per material.
- **Toggle take-home samples:** Change `sampleAvailable` (`true` / `false`) on any floor in `content/floors.ts`. This updates both the "Sample available" stamp on `/floors/` and the checklist on `/samples/`.
- **Update stock / lead times:** Set `stock` to `'in-stock'` or `{ indentWeeks: 3 }` (1–12 weeks) in `content/floors.ts`.
- **Add a finished room:** Append an entry to `content/rooms.ts` referencing a valid `floorId` whose `suitedTo` includes the room's `roomType`. Keep exactly three rooms flagged `featured: true`.
- **Rename the business:** Change `name` in `site.config.json`; the wordmark, footer, `<title>`, Open Graph alt text and JSON-LD all read it automatically.

## Typography and licences

All fonts are self-hosted via npm (`@fontsource`) under the SIL Open Font License 1.1 (OFL-1.1):

- Display headings and wordmark: **Bevan** (`@fontsource/bevan`)
- Body copy and italics: **Lora Variable** (`@fontsource-variable/lora`)
- Crate marks, tag labels and navigation: **Stardos Stencil** (`@fontsource/stardos-stencil`)

## Contact contract and configuration

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap render only on `/contact/` when `JAMSTACKS_SITE` (or `site.config.json` `jamstacks.siteId`) is configured. Without an ID, Contact shows a direct email fallback and emits no embed request. Public email is always visible. Navigation to and from `/contact/` uses full-document loads via `SiteLink`. All enquiries are phrased as requests; nothing is booked or confirmed until the business replies.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config `timeZone` |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for root/custom domain |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

## Gallery assets

`jamstacks/` holds source-gallery publishing metadata and light/dark captures only. Customer websites can delete `jamstacks/` (and `plan/` / `.claude/skills/` after review) without affecting builds, tests or deployments. Gallery metadata is verified separately with `node --test jamstacks/config.test.mjs`.
