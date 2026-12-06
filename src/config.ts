/**
 * Central site configuration: edit business details, delivery and contact here.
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
  // Opening hours, shown in LocalBusiness schema. Update if these change.
  hours: 'Mon–Sat 09:00–17:00',
  // The same hours in words, for page copy.
  hoursLong: 'Monday to Saturday, 09:00 to 17:00',
};

export const contacts = {
  // Sindi — marketing and orders. This is the WhatsApp order number too.
  ordersName: 'Sindi',
  ordersPhoneDisplay: '+27 79 680 6971',
  // International format for WhatsApp deep links (no +, no spaces).
  whatsappNumber: '27796806971',
  // Thabiso: design and production.
  productionLabel: 'Design and production',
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

/**
 * THE DELIVERY RULE (owner decision, 6 December 2026). This is the single source:
 * change the numbers here and every page, the cart and checkout follow.
 * We do not deliver single small orders, because profit and time do not allow it.
 * Delivery is offered only inside DELIVERY_AREA, only for orders of
 * DELIVERY_MIN_ORDER (in rand) and over, and a delivery fee applies that is
 * confirmed on WhatsApp before payment. Smaller orders are collected.
 */
export const DELIVERY_MIN_ORDER = 1500;
export const DELIVERY_AREA = 'Pretoria';

/** "R1,500" for use in sentences. */
export const deliveryMinText = `R${DELIVERY_MIN_ORDER.toLocaleString('en-US')}`;

/** Shown in the cart and checkout while Delivery is not available. */
export const deliveryUnavailableText = `Delivery is available within ${DELIVERY_AREA} for orders of ${deliveryMinText} and over. For smaller orders, please collect from our workshop, or message us on WhatsApp and we will see what we can arrange.`;

/** Shown when Delivery is available. */
export const deliveryAvailableText =
  'The delivery fee is confirmed with you on WhatsApp before you pay.';

/** The short form for trust strips and notes. */
export const deliveryRuleShort = `Collect free, or delivery in ${DELIVERY_AREA} on orders of ${deliveryMinText} and over`;

export type DeliveryOptionId = 'collection' | 'delivery';

export interface DeliveryOption {
  id: DeliveryOptionId;
  label: string;
  /**
   * Fee in ZAR. 0 = free. null = not known yet: it is confirmed on WhatsApp
   * before the customer pays. A null fee is never added to the cart or
   * checkout totals.
   */
  fee: number | null;
  note: string;
  /** Whether this option needs a delivery address from the customer. */
  needsAddress: boolean;
  /** The smallest order (in rand) for which this option is offered. */
  minOrder?: number;
}

/** Shown wherever a delivery fee is not yet included in a total. */
export const deliveryFeeNotice =
  'The delivery fee is not included in this total. It is confirmed with you on WhatsApp before you pay.';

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
    label: `Delivery within ${DELIVERY_AREA}`,
    fee: null,
    note: deliveryAvailableText,
    needsAddress: true,
    minOrder: DELIVERY_MIN_ORDER,
  },
];

/**
 * ANNOUNCEMENT BAR (a slim strip above the header).
 * Hidden by default. To use it for trading hours, a holiday notice or
 * similar: set `enabled` to true and write a short `message`. Optionally add a
 * `linkText` and `href` (for example '/contact' or a WhatsApp link).
 * Example:
 *   enabled: true,
 *   message: 'Closed 24 December to 2 January. Orders sent now ship from 3 January.',
 */
export const announcement = {
  enabled: false,
  message: '',
  linkText: '',
  href: '',
};

/**
 * SIZE AND WEIGHT per piece. Normally you enter Height, Widest width and Weight
 * on each product in Pages CMS. This list is an optional override, keyed by
 * product code (UPPER CASE), for a weight or size you want to set here instead.
 * Only fill in what has really been measured. Example:
 *   SM5: { weightKg: 18 },
 *   SM6: { weightKg: 25, size: '40 x 78 cm' },
 */
export const productSpecs: Record<string, { weightKg?: number; size?: string }> = {};

/** One plain sentence shown under the price on every product page. */
export const productDeliveryNote = `Collect free from ${delivery.collectionSuburb}. Delivery within ${DELIVERY_AREA} is available for orders of ${deliveryMinText} and over, with the delivery fee confirmed with you on WhatsApp before you pay.`;

/** Shown under any picture the owner marks as a styled image (not a photograph). */
export const styledImageCaption = 'Styled image of this piece in a garden setting';

/** Plain text payment line (footer). */
export const paymentLine = 'Pay by EFT, confirmed on WhatsApp.';

/**
 * Trust facts shown on the home page strip, product pages and About page.
 * Only true statements: no invented years, numbers, reviews or awards.
 */
export const trustBadges = [
  'Designed by hand in Soshanguve, Pretoria',
  'Over a decade of design experience',
  'Concrete made for sun and rain',
  'Drainage holes included',
  deliveryRuleShort,
  'Pay by EFT, confirmed on WhatsApp',
];

/**
 * DESIGNER CARD (home page story band + About page).
 * >>> TO FILL IN LATER <<<
 *   surname:  Thabiso's surname, e.g. 'Mokoena'. Leave '' to show first name only.
 *   portrait: file name of a portrait photo placed in src/assets/about/,
 *             e.g. 'thabiso.jpg'. Leave '' to show the initial instead.
 */
export const designer = {
  firstName: contacts.productionName,
  surname: '', // <<< TODO: add surname
  role: 'Chief Designer',
  experience: 'Over 10 years of design experience.',
  portrait: '', // <<< TODO: add portrait file name (src/assets/about/)
};

/**
 * ABOUT PAGE PROCESS PHOTOS (2 or 3), hidden until filled in.
 * >>> TO FILL IN LATER <<<
 * Put the photos in src/assets/about/ and list them here, e.g.
 *   { file: 'process-1.jpg', caption: 'Shaping a planter' },
 * The section stays hidden while this list is empty.
 */
export const aboutProcessPhotos: { file: string; caption: string }[] = [];

/** The About story (approved copy, used as written). Home shows the first two paragraphs. */
export const aboutStory = {
  heading: 'Designed by hand, made in Soshanguve',
  paragraphs: [
    `Every Earthecho piece begins with a design, and every design begins with ${contacts.productionName}. As our chief designer, he has spent more than a decade shaping ideas into form, and today that experience goes into concrete.`,
    `Nothing here is copied from a catalogue. Each design is created and handcrafted in ${business.address.suburb}, ${business.address.city}, one piece at a time. That is why our planters, bowls, trays and garden features carry the small differences of real handwork, and why you will not find them in every garden on your street.`,
    'The name is the idea. Earth is the oldest material there is, and nature is the best designer. We echo both: soft ribs, woven textures and quiet curves, set in concrete made for sun, rain and Gauteng winters.',
    `When you order, you speak to ${contacts.ordersName} on WhatsApp. She will tell you honestly which piece suits your space, confirm your order, and arrange collection, or delivery for larger orders.`,
    `We are local on purpose. You are buying from a ${business.location} workshop, not an import container. Every planter has drainage holes, because we want your plants to live.`,
    `Come and see the work: ${business.address.street}, ${business.address.suburb}, ${business.hoursLong}.`,
  ],
};

/** Google Maps link for the business address (opens the Maps app on phones). */
export function mapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`;
}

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
