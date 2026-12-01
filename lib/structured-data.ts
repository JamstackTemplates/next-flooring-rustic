import { business, formatAddress } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** HomeAndConstructionBusiness JSON-LD derived from site config and business content. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const hasAddress = Boolean(formatAddress(business.address));
  const openDays = business.hours.filter(h => h.opens && h.closes);

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: site.name,
    ...(site.description ? { description: site.description } : {}),
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(hasAddress
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: business.address.street,
            addressLocality: business.address.locality,
            addressRegion: business.address.region,
            postalCode: business.address.postcode,
            addressCountry: business.address.country,
          },
        }
      : {}),
    ...(business.serviceArea ? { areaServed: business.serviceArea } : {}),
    ...(business.priceRange ? { priceRange: business.priceRange } : {}),
    ...(openDays.length
      ? {
          openingHoursSpecification: openDays.map(entry => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: entry.day,
            opens: entry.opens,
            closes: entry.closes,
          })),
        }
      : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
