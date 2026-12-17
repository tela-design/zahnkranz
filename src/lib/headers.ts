// Writes dist/_headers (read by Netlify and Cloudflare Pages) with security
// headers. The CSP only allows the third parties this site actually uses.
import { writeFileSync } from 'node:fs';
import type { AstroIntegration } from 'astro';
import { site } from '../data/site';

const ANALYTICS: Record<string, { script: string[]; connect: string[]; img?: string[] }> = {
  none: { script: [], connect: [] },
  plausible: { script: ['https://plausible.io'], connect: ['https://plausible.io'] },
  umami: { script: ['https://cloud.umami.is'], connect: ['https://cloud.umami.is', 'https://api-gateway.umami.dev'] },
  ga4: {
    script: ['https://www.googletagmanager.com'],
    connect: ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com'],
    img: ['https://*.google-analytics.com', 'https://www.googletagmanager.com'],
  },
};

export function securityHeaders(): AstroIntegration {
  return {
    name: 'security-headers',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const a = ANALYTICS[site.analytics.provider];
        const form = new URL(site.form.endpoint).origin;
        const csp = [
          "default-src 'self'",
          `script-src 'self' ${a.script.join(' ')}`,
          "style-src 'self'",
          `img-src 'self' data: ${(a.img ?? []).join(' ')}`,
          "font-src 'self'",
          `connect-src 'self' ${form} ${a.connect.join(' ')}`,
          'frame-src https://www.google.com', // click-to-load map
          `form-action 'self' ${form}`,
          "frame-ancestors 'none'",
          "base-uri 'self'",
          "object-src 'none'",
          'upgrade-insecure-requests',
        ].map((d) => d.replace(/\s+/g, ' ').trim()).join('; ');

        const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;
        writeFileSync(new URL('_headers', dir), headers);
      },
    },
  };
}
