import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

// Bindable business literals for Jamstacks template setup.
// Keep each value as a single JSON-quoted string literal so setup.json can rewrite it cleanly.
export const headline: string = "See the floor in your room before a single board goes down.";
export const introduction: string = "Timber, vinyl and carpet, chosen from samples you can take home and laid by our own crew after we've measured every room.";
export const publicEmail: string = "hello@next-flooring-rustic.jamstacks.net";
export const publicPhone: string = "(03) 5400 2718";
export const serviceArea: string = "Bendigo and towns within about 60 km of the showroom";
export const mapAddress: string = "41 Mitchell Street, Bendigo, VIC, 3550, AU";
export const openingSchedule: string = "Mo-Fr 08:00–17:00; Sa 09:00–13:00";

export interface PostalAddress {
  /** Street number and name; leave blank to hide the address and map. */
  street: string;
  /** Suburb or town. */
  locality: string;
  /** State or region code. */
  region: string;
  /** Postal code. */
  postcode: string;
  /** Two-letter ISO country code. */
  country: string;
}

export interface Business {
  /** Public contact address, always visible on Contact and never a private destination. */
  email: string;
  /** Public showroom phone number; leave blank to hide phone rows. */
  phone: string;
  /** Showroom street address derived from mapAddress; blank hides address and map. */
  address: PostalAddress;
  /** Area covered for on-site measures and installations; leave blank to hide. */
  serviceArea: string;
  /** Seven weekday showroom opening-hours records derived from openingSchedule; empty hides hours. */
  hours: OpeningHours[];
  /** General guide price range used in structured data. */
  priceRange: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Contact introduction; measure visits and quotes are enquiries until confirmed. */
    introduction: string;
    /** Suggestions for the visitor's message, not extra form inputs. */
    usefulToInclude: string[];
  };
}

/** Parse a comma-joined mapAddress into PostalAddress parts; blank returns empty fields. */
export function parseAddress(raw: string): PostalAddress {
  const parts = raw
    .split(',')
    .map(p => p.trim())
    .filter(Boolean);
  if (!parts.length) {
    return { street: '', locality: '', region: '', postcode: '', country: '' };
  }
  let country = '';
  if (parts.length >= 2 && /^[A-Z]{2}$/.test(parts[parts.length - 1])) {
    country = parts.pop()!;
  }
  if (parts.length === 1) {
    return { street: parts[0], locality: '', region: '', postcode: '', country };
  }
  if (parts.length === 2) {
    return { street: parts[0], locality: parts[1], region: '', postcode: '', country };
  }
  if (parts.length === 3) {
    return { street: parts[0], locality: parts[1], region: '', postcode: parts[2], country };
  }
  const postcode = parts.pop()!;
  const region = parts.pop()!;
  const locality = parts.pop()!;
  const street = parts.join(', ');
  return { street, locality, region, postcode, country };
}

/**
 * Shared business details. The public business name lives once in site.config.json
 * and is read via lib/site.ts everywhere it appears.
 */
export const business: Business = {
  email: publicEmail,
  phone: publicPhone,
  address: parseAddress(mapAddress),
  serviceArea,
  hours: parseOpeningHours(openingSchedule),
  priceRange: '$69–$215/m²',
  enquiries: {
    title: 'Request an on-site measure',
    introduction:
      "Tell us about the rooms and the floors you like. We'll reply to arrange a time to measure; nothing is booked until we confirm it.",
    usefulToInclude: [
      'The rooms and rough size in m²',
      "The floors you're considering (names from the Floors page)",
      'Your suburb or town',
      "What's on the floor now and whether it needs lifting",
      'Days and times that suit a visit',
      "For samples, up to four floor names and whether you'll collect them or need them posted (with a postal address)",
    ],
  },
};

/** Single-line formatted address, or '' when address fields are blank. */
export function formatAddress(address: PostalAddress = business.address): string {
  const street = address.street.trim();
  const cityLine = [address.locality.trim(), address.region.trim(), address.postcode.trim()]
    .filter(Boolean)
    .join(' ');
  const parts = [street, cityLine].filter(Boolean);
  return parts.join(', ');
}

/** Full address including country for map queries, or '' when blank. */
export function mapQueryAddress(): string {
  return mapAddress.trim();
}

/** Tel href digits, or '' when phone is blank. */
export function phoneHref(phone: string = business.phone): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}
