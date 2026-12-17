import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/content';

// Short plain-text summary for AI assistants (llmstxt.org). Cheap to have.
export const GET: APIRoute = () =>
  new Response(
    `# ${site.name}

> ${site.tagline}

- Adresse: ${site.address.street}, ${site.address.zip} ${site.address.city}
- Telefon: ${site.phone}
- E-Mail: ${site.email}
- Einzugsgebiet: ${site.areaServed.join(', ')}

## Leistungen
${services.map((s) => `- [${s.title}](${site.url}/leistungen/${s.slug}): ${s.summary}`).join('\n')}

## Kontakt
- [Kontakt](${site.url}/kontakt)
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
