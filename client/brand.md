# Brand and design direction

Filled by `/design` (art-director, 2026-11-24). The tokens here are mirrored in `src/styles/global.css`.

**Direction in one line: «Werkstattzeichnung».** The site looks like a mechanic's technical drawing sheet: cool steel-grey ground, white "sheets", precise ink line work, and one orange part per drawing, the part that gets fixed. It comes from the subject's own world (exploded diagrams in service manuals, job tickets, sprocket geometry), not from a lifestyle-bike aesthetic.

## Subject, audience, primary job of the site

- **Subject:** a three-mechanic bike workshop in Winterthur (EFZ, Bosch and Shimano Steps service partner, since 2014). Fast, prices upfront, pick-up within the city.
- **Audience:** commuters with a broken bike (stressed, on a phone, want "when" and "how much"); e-bike owners, often 50+ (want a competent specialist, calm and readable); road/gravel riders (bikefitting).
- **Primary job:** get a service request (form) or a phone call. Every screen answers: what does it cost, when do I get it back, how do I reach you.

## Palette (one accent, one cool grey family)

| Token | Name | Hex | Use |
|---|---|---|---|
| `--color-bg` | Stahlblech | `#EDF0F1` | page ground (cool steel grey) |
| `--color-surface` | Zeichenblatt | `#FFFFFF` | "sheets": panels, price list, form, drawing fills that hide lines behind parts |
| `--color-fg` | Tusche | `#151A1E` | text, SVG line work (`currentColor`), dark footer band |
| `--color-muted` | Graphit | `#4A555D` | secondary text, captions, callout labels |
| `--color-border` | Haarlinie | `#BCC6CC` | dividers, sheet edges, input borders |
| `--color-line` (extra) | Hilfslinie | `#7F8C94` | SVG construction/dimension/centre lines only, never text (3.0:1, decorative) |
| `--color-accent` | Signalorange | `#BF3A0A` | primary buttons, active nav, focus ring, the one highlighted part in each drawing, links |
| `--color-accent-fg` | | `#FFFFFF` | text on accent |
| `--color-success` | | `#17703A` | form success |
| `--color-error` | | `#A3192B` | form errors (crimson, kept clearly redder/darker than the orange) |

Measured WCAG ratios (node script, relative luminance):
- fg on bg 15.30 · fg on surface 17.52
- muted on bg **6.67** · muted on surface **7.64**
- white on accent **5.49** · accent as link text on bg **4.79** · on surface 5.49
- white on success **6.15** · white on error **7.69** · error text on bg 6.71 · success text on bg 5.37
- Do **not** put orange text on the dark Tusche band (3.19:1). On dark: white text; orange only as button fill (button keeps white label).

Rule: orange appears at most once per viewport-ish area as a fill (the primary button) plus the one highlighted part in a drawing. No orange headings, no orange words in headlines, no gradients.

## Type (one family, roles by width axis)

- **Archivo Variable**, package `@fontsource-variable/archivo` (v5.3.0, verified on npm), licence **SIL OFL 1.1**. Import the width-axis file: `import '@fontsource-variable/archivo/wdth.css'` (axes wght 100–900, wdth 62–125%). Family name: `"Archivo Variable"`.
- One family on purpose: its width axis gives three clearly different voices from one file, and the wide/condensed contrast is exactly the look of stamped frame decals and parts tables. No second family, no monospace.

| Role | Size | Weight | Width (`font-stretch`) | Notes |
|---|---|---|---|---|
| H1 | `clamp(2.25rem, 1.2rem + 4.2vw, 4.25rem)` | 800 | 112% (≥ 768 px), 100% below | line-height 1.02, letter-spacing -0.01em, `hyphens: auto` (lang de-CH) |
| H2 | `clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)` | 760 | 110% (≥ 768 px), 100% below | line-height 1.1 |
| H3 | 1.25rem | 650 | 100% | |
| Body | 1.0625rem (17 px) | 400 | 100% | line-height 1.6, max 65ch |
| Labels, callouts, prices, table heads | 0.875–1rem | 600 | 75% (condensed) | sentence case, `font-variant-numeric: tabular-nums` for prices |

Prices are always set big enough to read at arm's length: price figures in lists 1.25rem/700/condensed.

## Layout concept

Left-aligned on a visible drawing grid: content sits on white sheets laid on the steel ground, each sheet framed by a hairline border with small corner crop marks, and every service gets its own hand-drawn part; the page reads like flipping through a workshop manual where the prices are printed right on the drawing.

Alignment: everything left-aligned to the container's left edge (no centred hero, no centred section headings). Container 72rem. Sheets alternate drawing left/right on desktop, stack drawing-first on mobile.

```
┌──────────────────────────────────────────────────────────────────────┐
│ [sprocket] Zahnkranz     Leistungen Projekte Über uns Kontakt         │
│                                   052 … (tel)   [Termin anfragen]     │  header, sticky on scroll-up
├──────────────────────────────────────────────────────────────────────┤
│ HERO  (steel ground)                                                  │
│ ┌───────────────────────────┐  ┌──────────────────────────────────┐  │
│ │ H1 Velowerkstatt Winter-  │  │   EXPLODED DRIVETRAIN DRAWING    │  │
│ │ thur: schnell repariert,  │  │  ①──── Service ab CHF 89         │  │
│ │ Preis vorher bekannt.     │  │      ②──── Platten ab CHF 25     │  │
│ │ Lead (1–2 lines)          │  │  ③──── E-Bike-Service ab CHF 139 │  │
│ │ [Termin anfragen] [Tel]   │  │      ④──── Abholen CHF 25        │  │
│ │ Express: vor 10 Uhr       │  │  (orange = part on hover/focus)  │  │
│ │ gebracht, heute zurück.   │  └──────────────────────────────────┘  │
│ └───────────────────────────┘  mobile: drawing below CTA, callouts   │
│                                 become a 4-row legend list            │
├──────────────────────────────────────────────────────────────────────┤
│ PREISLISTE (white sheet, full width)                                  │
│  Basis-Service ............................................ CHF 89    │
│  Gesamt-Service ........................................... CHF 169   │
│  E-Bike-Service ........................................ ab CHF 139   │
│  Platten inkl. Schlauch ................................. ab CHF 25   │
│  Bikefitting (90 Min.) .................................... CHF 220   │
│  Abhol- und Bringservice Winterthur ........................ CHF 25   │
│  note: Kostenvoranschlag before extra work · link to services         │
├──────────────────────────────────────────────────────────────────────┤
│ LEISTUNGEN  4 sheets, alternating                                     │
│ ┌ sheet ─────────────────────────────────────────────────────────┐   │
│ │ [drawing: chain+sprocket] │ H3 Velo-Service & Reparatur          │   │
│ │                           │ 2 lines · price · Mehr zum Service   │   │
│ └────────────────────────────────────────────────────────────────┘   │
│ ┌ sheet ─────────────────────────────────────────────────────────┐   │
│ │ H3 E-Bike-Service ...     │ [drawing: mid-drive motor]           │   │
│ └────────────────────────────────────────────────────────────────┘   │
│   (Bikefitting: frame geometry · Abholservice: route drawing)        │
├──────────────────────────────────────────────────────────────────────┤
│ SO LÄUFT'S  (real sequence, 4 steps on one horizontal line,          │
│  joined by a chain-link line; vertical on mobile)                    │
│  1 Anfragen → 2 Bringen oder abholen lassen → 3 Reparatur mit        │
│  Preis vorher → 4 Zurück, meist am selben/nächsten Tag              │
├──────────────────────────────────────────────────────────────────────┤
│ WERKSTATT / VERTRAUEN  (text left, team right)                       │
│  EFZ-Mechaniker, Bosch + Shimano Steps Servicepartner, seit 2014,    │
│  written as sentences, partner marks as plain text badges            │
│  Team (3) ·  link Über uns                                           │
├──────────────────────────────────────────────────────────────────────┤
│ REVIEWS (placeholder until real ones exist)  ·  FAQ (5–6)            │
├──────────────────────────────────────────────────────────────────────┤
│ KONTAKT  «Auftragsschein»                                            │
│ ┌ sheet with perforated left edge ──────┐  Öffnungszeiten            │
│ │ Name · Telefon · Velo/E-Bike · Was    │  Mo–Fr 08:00–18:30         │
│ │ ist kaputt? · Abholen? [ ]            │  Sa 09:00–16:00            │
│ │ [Termin anfragen]                     │  Adresse · Karte (click)   │
│ └───────────────────────────────────────┘                            │
├──────────────────────────────────────────────────────────────────────┤
│ FOOTER (Tusche band): title-block grid like a drawing's Schriftfeld: │
│  Zahnkranz Velowerkstatt GmbH | Adresse | Tel | Leistungen | Recht   │
└──────────────────────────────────────────────────────────────────────┘
Sticky CTA on mobile: [Anrufen] [Termin anfragen]. Demo notice stays visible.
```

Mobile (375 px): H1, lead, both CTAs and the phone number above the fold; drawing follows. Header shows logo + phone icon + menu.

## Shape rule

Precision, not softness: everything is nearly square, like machined parts and paper sheets.
- Buttons **4 px** (`--radius-full` is the kit's button radius; set to `0.25rem`, so `.btn` turns square without touching component CSS).
- Inputs **2 px** (`--radius-sm`).
- Sheets / panels / images **4 px** (`--radius-md`). No shadows on sheets; a 1 px Haarlinie border plus 8 px corner crop marks (two short lines per corner, `--color-line`).
- True circles (position bubbles, status dots, sprocket badge): `rounded-circle` (`--radius-circle: 50%`). Note for the builder: because `--radius-full` is 4 px, `rounded-full` is **not** a circle in this project.
- Stroke widths in drawings: 1.75 px main outlines, 1 px secondary, 1 px dash-dot centre lines (`stroke-dasharray="14 3 2 3"`), all with `vector-effect="non-scaling-stroke"`.

## The one memorable thing

**The exploded drawing that is also the price list.** The hero shows a hand-drawn exploded view of a rear drivetrain. Its position callouts (numbered bubbles with leader lines, as in a real service manual, so the numbering is a genuine convention) carry the services and prices: «① Service ab CHF 89», «② Platten ab CHF 25 inkl. Schlauch», «③ E-Bike-Service ab CHF 139», «④ Abholen und Bringen CHF 25». Hover or keyboard focus on a callout turns its part orange and the callout links to the service page. It sells the client's key promise (price upfront) in the first second and nobody else in the market has it.

Everything around it stays quiet: no other decorative device competes in the hero.

## Motion

Switch on **`reveal` only** in `src/data/site.ts` (`motion.reveal: true`), everything else stays off.
- Why reveal: one orchestrated moment fits a "precise machine" brand. On load, the hero parts move from assembled to their exploded positions (8–16 px along the axis, ≤ 700 ms, `--ease-out`, staggered 40 ms), scoped to `html[data-motion~="reveal"]` and `prefers-reduced-motion: no-preference`, so one switch controls all motion. Sections below use the kit's `data-reveal` sparingly (service sheets and the steps line only).
- Not parallax (adds nothing to line art, costs smoothness on old phones), not pageTransitions (multi-page browsing is short: service → contact), not cursor (gimmick, ignores touch users and older e-bike owners), not intro (delays the phone number for stressed commuters).

## Voice

- **Direct, competent, warm** with a little workshop humour. Formal «Sie». Swiss German spelling («ss», «Velo», CHF 1'000, «…»).
- Use: Velo, E-Bike, Platten, Service, «Preis vorher», «heute zurück», «wir holen es ab», «Kostenvoranschlag», concrete times (vor 10 Uhr, 18:30), districts by name.
- Avoid: «Fahrrad», «Premium», «Leidenschaft», «Ihr Partner für …», «Rundum-sorglos», «Bike» except in E-Bike/Bikefitting, superlatives without proof, ß.
- Humour lives in small places (404 page, empty states, form success: «Danke. Wir melden uns, bevor die Kette kalt ist.»), never in prices or terms.
- Buttons: «Termin anfragen» (always this label for the main action), «Anrufen», «Abholung anfragen», «Bikefitting buchen».

## Imagery

No photos. All imagery is **hand-coded inline SVG line drawings in the style of a service-manual technical drawing**: ink outlines in `currentColor` (Tusche), white fills (`--color-surface`) so parts overlap cleanly, grey construction lines (`--color-line`), and exactly **one orange part** per drawing (the part that service touches). Isometric is not needed; use flat side/front elevations and one shared diagonal explosion axis. Build-time geometry only: compute sprocket teeth in the Astro component frontmatter (a tiny `sprocketPath(teeth, rOuter, rRoot)` helper that returns a `d` string from polar points), no runtime JS. Decorative drawings get `aria-hidden="true"`; the hero callouts are real HTML links positioned over the SVG (or a `<ul>` legend on mobile), so prices are readable text, not SVG text.

Motifs (all primitives: `circle`, `rect`, `line`, `path`, `polyline`):
1. **Hero – exploded rear drivetrain.** Along a dash-dot diagonal axis: 4 cassette sprockets (generated tooth paths, 11/15/21/28 teeth, concentric bolt circles), a short chain segment (alternating rounded rects + circles for pins), the derailleur cage with two pulley wheels (small sprockets), the quick-release axle (long rect + end caps) and a tyre/tube arc section for the Platten callout. Position bubbles ①–④ with leader lines ending in a dot on the part. Highlighted part on hover/focus: fill orange at low opacity + orange outline.
2. **Velo-Service & Reparatur – chain on sprocket, with spanner.** Side elevation of one 28-tooth sprocket with a chain wrapped over the top half (links following the pitch circle), a flat open-ended spanner crossing at 30°. Orange: the chain.
3. **E-Bike-Service – mid-drive motor.** Rounded-polygon motor housing with bolt circles, chainring on the spindle (generated sprocket, 38 teeth), cable leaving to a battery drawn as a long rounded rect with 5 cell segments. Orange: the motor housing outline (diagnosis/software update). No lightning bolt.
4. **Bikefitting – frame geometry sheet.** Diamond frame as straight lines (seat tube, top tube, down tube, stays), two wheels as circles, saddle and bar as short paths, plus dimension lines with arrowheads (saddle height, reach, stack) and an angle arc at the seat tube. Orange: the saddle-height dimension line. Labels in HTML, not SVG text.
5. **Abhol- und Bringservice – route sheet.** An abstract street grid of Winterthur (a few orthogonal and diagonal lines, the rail line as a double line with ties, not a real map), a dashed route from a house pin to the Zahnkranz sprocket mark, small compass tick. Orange: the route line.
- **Logo mark / favicon:** a 12-tooth sprocket (same helper) with a «Z» cut-out in the hub; also used small as the list bullet in the price list header and the 404 illustration (a sprocket missing one tooth).
- UI icons: Lucide paths from `Icon.astro` only (phone, clock, map-pin, check). No emoji.

## Self-review against the brief and the avoid-list

Changed during review, and why:
- **Pill buttons → 4 px squared.** Pills read as generic SaaS; machined parts and paper sheets are square.
- **Swiss-red accent → Signalorange #BF3A0A.** Red collided with the error colour and is what every Swiss trades site uses; orange is the colour of workshop signal tags. Darkened from a brighter orange until it passed 4.5:1 as link text on the grey ground (4.79).
- **Blueprint (white lines on blue) rejected.** Clichéd, poor long-text contrast, and too cold for 50+ e-bike owners; ink on white sheets keeps the technical idea but stays calm and readable.
- **Dropped a «seit 2014 · 3 Mechaniker · EFZ» stat row** (big-number hero is on the avoid-list); the facts go into the trust section as sentences.
- **Dropped a monospace font for part numbers** (monospace as decoration); Archivo's condensed width does that job.
- **Capped heading width at 100% below 768 px** and enabled hyphenation, because long German compounds («Velowerkstatt», «Abhol- und Bringservice») overflow at 320 px when expanded.
- Kept numbering only where it is real: drawing position callouts and the 4-step process. No ALL-CAPS eyebrows, no coloured headline word, no arrows on every link.
