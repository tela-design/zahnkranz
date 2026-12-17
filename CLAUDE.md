# Client website (Astro starter kit)

Static marketing site for a small business, mostly Swiss (de-CH). Astro 7 + Tailwind 4, no backend.
Keep it simple: only build what the brief needs. Reuse before you write.

## Commands
- `npm run dev` (use `astro dev --background` when starting it yourself) · `npm run build` · `npm run preview`
- `npm run check` — launch gate on `dist/`: placeholders, titles, descriptions, H1, alt, canonical, secrets
- `npm run audit:deps` — dependency vulnerabilities

## Where things live
- `client/` — brief, brand, SEO plan, decisions. Read these first on every task.
- `src/data/site.ts` — NAP, hours, CTA, nav, analytics, form, motion switches. Single source of truth.
- `src/data/content.ts` — services (each → `/leistungen/<slug>`), FAQs, reviews, team.
- `src/content/case-studies/*.md` — case studies → `/referenzen/<slug>`.
- `src/styles/global.css` — design tokens (`@theme`). The only place brand colours/fonts/radii are set.
- `src/styles/motion.css` + `public/transitions.css` — optional animation module.
- `src/lib/schema.ts` — JSON-LD. `src/lib/headers.ts` — security headers/CSP written at build.
- Components: Header, Footer, Breadcrumbs, StickyCta, CtaBanner, ContactForm, Map, Faq, Reviews, Team, OpeningHours, Toast, CookieBanner, Analytics, Icon, Seo.

## Skills (in order of a project)
`/new-client` → `/research` → `/design` → build pages → `/review` → `/launch`. After the project: `/retro`.
Animations: `/motion`.

## Models (automatic)
The main session runs on Sonnet (`.claude/settings.json`) and builds. Judgment and bulk work go to subagents in `.claude/agents/`, each pinned to a model:
| Agent | Model | When |
|---|---|---|
| `researcher` | Sonnet | `/research` runs inside it |
| `art-director` | Opus, high effort | design direction and redesigns (called by `/design`) |
| `seo-bulk` | Haiku | many alt texts, titles, descriptions, FAQ drafts at once |
| `reviewer` | Sonnet, high effort, read-only | `/review` runs inside it |
`/retro` switches to Opus for its turn. If Sonnet fails the same bug twice, hand that bug to a subagent on Opus instead of retrying.

## Rules
**Content**
- Never invent facts, reviews, numbers, clients, awards, team members. Missing → `[PLATZHALTER]` + note in `client/decisions.md`.
- Swiss German spelling: «ss», never «ß». Guillemets «…» for quotes. CHF, 1'000.
- Every page: one H1 with the main keyword, unique title (≤ 60) and description (120–155), breadcrumbs (except home).
- Every image: Astro `<Image>`/`<Picture>`, meaningful German alt text describing the image (decorative: `alt=""`), explicit width/height. Hero image `loading="eager" fetchpriority="high"`; everything else lazy (default).
- Link internally: every service page links to other services and contact; footer lists all services.

**Code**
- Tailwind utilities with the tokens (`bg-accent`, `text-muted`, `rounded-md` …). No hard-coded colours outside `global.css`.
- No inline `style=""` and no inline `<script>` (CSP blocks them). Scripts go in `<script>` blocks that Astro bundles.
- Escape user content: never `set:html` with anything a visitor typed. Use `textContent` in scripts.
- No new dependency unless it clearly earns its place. Ask first.
- Accessibility: semantic HTML, visible focus, labels on every input, colour contrast ≥ 4.5:1, works with keyboard, respects reduced motion.
- No horizontal scroll at 320 px. Check 375, 768, 1280 px.

**Security**
- Secrets never in the repo or frontend. `.env` is git-ignored; only `PUBLIC_` variables reach the browser and must be safe to publish.
- Third-party scripts/endpoints must be added to the CSP in `src/lib/headers.ts`, or they will be blocked.
- Forms: client validation + honeypot + time trap + provider spam filter. Thank-you page `/danke` is noindex.

**Third parties and privacy (Swiss revDSG / GDPR)**
- Default analytics: Plausible or Umami (no cookies, no banner). GA4 only if the client insists; it brings the consent banner.
- Google Maps is click-to-load only. No embeds that set cookies before consent.

## More languages (only when the brief asks)
Add `i18n: { defaultLocale: 'de', locales: ['de', 'fr'], routing: { prefixDefaultLocale: false } }` to `astro.config.mjs`, put translated pages under `src/pages/fr/`, add `<link rel="alternate" hreflang="…">` for every language version (+ `x-default`) in `Seo.astro`, and a language switch in the header. Translate titles/descriptions/slugs properly; research keywords per language.

## Definition of done
`npm run build` passes · `npm run check` passes (or only known placeholders remain, listed for the client) · checked in the browser at mobile, tablet, desktop · forms tested · `/review` findings fixed or listed.
