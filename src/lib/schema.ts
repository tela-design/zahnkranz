// JSON-LD builders (schema.org). Google docs: developers.google.com/search/docs/appearance/structured-data
import { site } from '../data/site';
import type { Faq } from '../data/content';

const DAYS: Record<string, string> = {
  Mo: 'Monday', Di: 'Tuesday', Mi: 'Wednesday', Do: 'Thursday',
  Fr: 'Friday', Sa: 'Saturday', So: 'Sunday',
};

const abs = (path: string) => new URL(path, site.url).href;

export const businessId = `${site.url}/#business`;

// No aggregateRating here: Google ignores self-published review stars on
// LocalBusiness. Reviews belong on the Google Business Profile.
export function localBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    '@id': businessId,
    name: site.name,
    legalName: site.legalName,
    description: site.tagline,
    url: site.url,
    telephone: site.phoneHref,
    email: site.email,
    image: abs(site.ogImage),
    logo: abs('/favicon.svg'),
    priceRange: site.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.zip,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => DAYS[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.social.map((s) => s.url),
  };
}

export function website() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: site.lang,
    publisher: { '@id': businessId },
  };
}

export function service(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: abs(path),
    provider: { '@id': businessId },
    areaServed: site.areaServed.map((n) => ({ '@type': 'Place', name: n })),
  };
}

export function faqPage(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbs(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: abs(c.href),
    })),
  };
}
