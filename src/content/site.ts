export const CONTACT_EMAIL = 'sathyakam@gmail.com';
export const INSTAGRAM = { handle: '@vanaprastha.life', url: 'https://www.instagram.com/vanaprastha.life/' } as const;

type Business = {
  legalName?: string; address?: string; gstin?: string; reraNumber?: string;
  /** Person who answers complaints about personal details. */
  grievanceOfficer?: string;
  /** With country code, for example +919876543210. Each one adds its own link or button to the site. */
  phone?: string; whatsapp?: string;
};
/** Each detail appears on the site as soon as it is filled in. `npm run deploy` lists what is missing. */
export const BUSINESS: Business = {
  legalName: undefined,
  address: undefined,
  gstin: undefined,
  reraNumber: undefined,
  grievanceOfficer: undefined,
  phone: undefined,
  whatsapp: undefined,
};

/** Public address, set at build time once the domain is decided, e.g. https://www.vanaprastha.life */
export const SITE_URL = process.env.SITE_URL || undefined;

/** The copy on Vercel, where the client approves the site. It has no email or database, so the forms deliver nothing and say so. */
export const PREVIEW = process.env.SITE_PREVIEW === '1';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/concept', label: 'Our concept' },
  { href: '/resort', label: 'Resort' },
  { href: '/clinic', label: 'Clinic' },
  { href: '/projects', label: 'Projects' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
] as const;

export const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/cookies', label: 'Cookie policy' },
  { href: '/terms', label: 'Terms and disclaimer' },
] as const;

/** The two landing pages with their own enquiry forms. */
export const JOIN_LINKS = [
  { href: '/members', label: 'For members' },
  { href: '/developers', label: 'License the model' },
] as const;

export const DAY_STOPS = [
  { time: '6:00 am', title: 'Sunrise over the community', text: 'Cool air and birdsong, with the farm and the lake coming into view.', img: 'aerial.jpg', alt: 'Misty sunrise over the community', position: '50% 40%' },
  { time: '8:30 am', title: 'Morning walk in the paddy', text: 'A walk along the fields and the Discovery Trail before the day warms up.', img: 'couple.jpg', alt: 'A couple walking through the paddy fields in morning light', position: '50% 32%' },
  { time: '11:00 am', title: 'Harvest in the greenhouse', text: 'Pick what is ripe from the hydroponic and aquaponic beds. A guided farm walk or a Berry to Bake class is also on offer.', img: 'greenhouse.jpg', alt: 'A resident tending lettuce in the greenhouse', position: '50% 38%' },
  { time: '1:00 pm', title: 'Community lunch', text: 'A shared lunch of food grown on the estate.', img: 'lunch.jpg', alt: 'Residents sharing lunch under the banyan tree', position: '50% 55%' },
  { time: '5:30 pm', title: 'Evening by the water', text: 'Time for company and mind games, or for sitting by the water.', img: 'pond.jpg', alt: 'The pond and walking path in the evening', position: '50% 62%' },
] as const;
