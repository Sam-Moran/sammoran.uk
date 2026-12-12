import { site } from './site';

// Tells search engines that this name, job and these profiles are one person.
export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: 'https://sammoran.uk/',
  jobTitle: site.role,
  worksFor: { '@type': 'Organization', name: 'Kraken', url: 'https://www.kraken.tech/' },
  sameAs: [site.linkedin, site.github],
} as const;
