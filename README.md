# Website starter kit

Astro + Tailwind starter for small-business websites (Swiss focus, German). Static, fast, secure, SEO-ready.

## New client in 5 steps
1. Copy this folder, rename it after the client, run `npm install`.
2. Open it with Claude Code and paste the intake or call notes. `/new-client` takes it from there.
3. `/research` (industry, keywords, competitors) → `client/seo-plan.md`.
4. `/design` (direction + tokens) → build the pages → `/review`.
5. `/launch` when `npm run check` passes. After the project: `/retro` to improve this kit.

## What's built in
- **Pages:** home, services (one page each), case studies, about/team, contact, thank-you, 404, Impressum, Datenschutz, AGB
- **SEO:** unique titles and descriptions, canonical, Open Graph, LocalBusiness/Service/FAQ/Breadcrumb schema, sitemap, robots.txt, llms.txt, breadcrumbs, internal links
- **Conversion:** CTA + phone above the fold, sticky mobile CTA, response-time promise, click-to-call/mail/directions, reviews, FAQ, CTA banners, thank-you page
- **Security:** strict CSP + security headers generated at build, no inline scripts, honeypot + time-trap spam protection, escaped content, secret scan, Dependabot
- **Privacy:** cookieless analytics by default, consent banner only for GA4, click-to-load map
- **Optional motion:** reveal on scroll, parallax, page transitions, custom cursor, intro, all CSS, all respect reduced motion
- **Launch gate:** `npm run check` fails while any placeholder, missing meta, duplicate title, missing alt or leaked secret remains

## Commands
| Command | |
|---|---|
| `npm run dev` | local dev server |
| `npm run build` | build to `dist/` |
| `npm run preview` | serve the build |
| `npm run check` | launch gate (after build) |
| `npm run audit:deps` | dependency vulnerabilities |
