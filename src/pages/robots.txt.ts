import type { APIRoute } from 'astro';
import { site } from '../data/site';

// AI crawlers are allowed on purpose: being cited by ChatGPT, Perplexity and
// Google AI Overviews is a growing source of local leads.
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *
Allow: /
Disallow: /danke

Sitemap: ${site.url}/sitemap-index.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
