/**
 * Central site configuration — edit business details, delivery and contact here.
 *
 * Everything in this file is PUBLIC: it is built into the website pages.
 * This includes the bank (EFT) details below, which the owner has chosen to
 * show on the order-confirmation screen. Do not put passwords or keys here.
 */

/** One-line full address, e.g. for the footer, contact page and map. */
export function fullAddress(): string {
  const a = business.address;
  return `${a.street}, ${a.suburb}, ${a.city}, ${a.region}, ${a.country}`;
}

/**
 * THE address of the live website. Change it here and only here: the sitemap,
 * canonical links, robots.txt, share links, structured data and the CMS
 * settings all read it from this line.
 */
export const SITE_URL = 'https://earthechodesigns.co.za';

export const business = {
  name: 'Earthecho Designs',
  tagline: "Bringing Nature's Designs Home",
  framing:
    'Locally handcrafted concrete garden features designed to bring natural elegance and timeless style to your indoor and outdoor spaces.',
  registration: '2025/496004/07',
  // Short place name used in headings and sentences ("Handcrafted in Pretoria").
  location: 'Pretoria',
  // Full street address. No postal code is shown because we don't have one yet.
  address: {
    street: '53/1632 Cronje Street, Block XX B2',
    suburb: 'Soshanguve',
    city: 'Pretoria',
    region: 'Gauteng',
    country: 'South Africa',
    countryCode: 'ZA',
  },
  email: 'Earthechodesigns@outlook.com',
  // Google Business Profile (from the shared Google listing).
  googleBusinessUrl: 'https://share.google/m8AJS7MYNogJLj8gu',
  // Facebook page.
  facebookUrl: 'https://www.facebook.com/share/1JCQwU1tSC/',
  // Instagram page.
  instagramUrl: 'https://www.instagram.com/earthechodesigns',
  // Opening hours — shown in LocalBusiness schema. Update if these change.
  hours: 'Mon–Sat 09:00–17:00',
};

export const contacts = {
  // Sindi — marketing and orders. This is the WhatsApp order number too.
  ordersName: 'Sindi',
  ordersPhoneDisplay: '+27 79 680 6971',
  // International format for WhatsApp deep links (no +, no spaces).
  whatsappNumber: '27796806971',
  // Thabiso — production.
  productionName: 'Thabiso',
  productionPhoneDisplay: '+27 74 966 1140',
  // International format, no + or spaces (used for tel: links).
  productionNumber: '27749661140',
};

/**
 * Bank (EFT) details, shown on the order-confirmation screen. These are public
 * on purpose (the owner's decision). Change them here and nowhere else.
 */
export const payment = {
  bank: 'Capitec Business Banking',
  accountName: 'Earthecho Designs PTY LTD',
  accountType: 'Current',
  accountNumber: '1053935080',
  branchCode: '450105',
};

export const delivery = {
  // Where customers collect their order from.
  collectionSuburb: 'Soshanguve',
};

export type DeliveryOptionId = 'collection' | 'delivery';

export interface DeliveryOption {
  id: DeliveryOptionId;
  label: string;
  /**
   * Fee in ZAR. 0 = free. null = not known yet: we calculate it by distance and
   * confirm it on WhatsApp before the customer pays. A null fee is never added
   * to the cart or checkout totals.
   */
  fee: number | null;
  note: string;
  /** Whether this option needs a delivery address from the customer. */
  needsAddress: boolean;
}

/** Shown wherever a delivery fee is not yet included in a total. */
export const deliveryFeeNotice =
  'The delivery fee is not included in this total. We calculate it by distance and confirm it with you on WhatsApp before you pay.';

export const deliveryOptions: DeliveryOption[] = [
  {
    id: 'collection',
    label: `Collect from ${delivery.collectionSuburb}`,
    fee: 0,
    note: 'Free. We will arrange a collection time with you on WhatsApp.',
    needsAddress: false,
  },
  {
    id: 'delivery',
    label: 'Delivery',
    fee: null,
    note: 'The fee is calculated by distance and confirmed with you on WhatsApp before you pay.',
    needsAddress: true,
  },
];

export const trustBadges = [
  'Locally Made',
  'Durable & Weather Resistant',
  'Indoor & Outdoor Use',
  'Drainage Holes Included',
  'Unique Handcrafted Designs',
];

export const productCategories = [
  'Statement',
  'Planters',
  'Bowls & Trays',
  'Garden Features',
] as const;

/** Build a WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${contacts.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
