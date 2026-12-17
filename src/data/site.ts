// Single source of truth for the client. Name, address, phone (NAP) must be
// identical everywhere: website, Google Business Profile, directories.
// DEMO: Zahnkranz is a fictional business. All data below is invented.

export const site = {
  demo: true, // shows the "fictional business" notice on every page
  url: 'https://zahnkranz-velo.ch',
  lang: 'de-CH',
  name: 'Zahnkranz',
  legalName: 'Zahnkranz Velowerkstatt GmbH',
  tagline: 'Velowerkstatt in Winterthur. Faire Fixpreise, schnelle Termine, Abholservice in der ganzen Stadt.',
  schemaType: 'BicycleStore',
  priceRange: 'CHF 25–220',

  phone: '052 000 12 34',
  phoneHref: '+41520001234',
  email: 'werkstatt@zahnkranz-velo.ch',
  address: {
    street: 'Werkstattgasse 7',
    zip: '8400',
    city: 'Winterthur',
    region: 'ZH',
    country: 'CH',
  },
  geo: { lat: 47.4988, lng: 8.7237 },
  areaServed: ['Winterthur', 'Seuzach', 'Wiesendangen', 'Elsau'],
  hours: [
    { days: ['Mo', 'Di', 'Mi', 'Do', 'Fr'], opens: '08:00', closes: '18:30' },
    { days: ['Sa'], opens: '09:00', closes: '16:00' },
  ],
  responseTime: 'Wir melden uns innerhalb von 2 Stunden während der Öffnungszeiten',
  social: [] as { label: string; url: string }[],
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Werkstattgasse%207%2C%208400%20Winterthur',

  cta: { label: 'Termin anfragen', href: '/kontakt' },
  nav: [
    { label: 'Leistungen', href: '/leistungen' },
    { label: 'Projekte', href: '/referenzen' },
    { label: 'Über uns', href: '/ueber-uns' },
    { label: 'Kontakt', href: '/kontakt' },
  ],

  ogImage: '/og.png',

  form: { endpoint: 'https://formspree.io/f/demo-zahnkranz' },

  analytics: {
    provider: 'none' as 'none' | 'plausible' | 'umami' | 'ga4',
    id: '',
  },

  motion: {
    reveal: true, // brand.md: one orchestrated moment (hero explodes) + a few section reveals
    parallax: false,
    pageTransitions: false,
    cursor: false,
    intro: false,
  },
};

export type Site = typeof site;
