export const CONTACT_EMAIL = 'sathyakam@gmail.com';
export const INSTAGRAM = { handle: '@vanaprastha.life', url: 'https://www.instagram.com/vanaprastha.life/' } as const;

type Business = {
  legalName: string; reraNumber?: string;
  /** With country code, for example +919876543210. Each one adds its own link or button to the site. */
  phone?: string; whatsapp?: string;
};
/** An optional detail appears on the site as soon as it is filled in. README.md lists what is still missing. */
export const BUSINESS: Business = {
  legalName: 'Vanaprastha',
  reraNumber: undefined,
  phone: undefined,
  whatsapp: undefined,
};

/** Public address, set at build time once the domain is decided, e.g. https://vanaprastha.life */
export const SITE_URL = process.env.SITE_URL || undefined;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/concept', label: 'Our concept' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/agri-startup-village', label: 'Startup Village' },
  { href: '/resort', label: 'Prakriti Resort' },
  { href: '/social-impact', label: 'Social impact' },
  { href: '/clinic', label: 'Namma Clinic' },
  { href: '/contact', label: 'Contact' },
] as const;

export const EXPLORE_LINKS = [...NAV_LINKS, { href: '/eco-village', label: 'Eco Village' }, { href: '/farm-studio', label: 'Farm Studio' }, { href: '/home-studio', label: 'Home Studio' }, { href: '/learning', label: 'Learning Beyond Classrooms' }, { href: '/kalari', label: 'Kalari Centre' }, { href: '/philosophy', label: 'Our philosophy' }, { href: '/net-zero', label: 'Net zero' }, { href: '/journal', label: 'Journal' }] as const;

export const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/cookies', label: 'Cookie policy' },
  { href: '/terms', label: 'Terms and disclaimer' },
] as const;

/** Pages that belong under Our Projects in the menu. */
export const PROJECT_PAGES: readonly string[] = ['/eco-village', '/kalari'];

/** The only project announced so far. */
export const FIRST_PROJECT = { name: 'Vanaprastha Eco Village', size: 'About 250 acres', place: 'Doddenahalli, Tumakuru, Karnataka' } as const;

/** The two landing pages with their own enquiry forms. */
export const JOIN_LINKS = [
  { href: '/members', label: 'For members' },
  { href: '/developers', label: 'License the model' },
] as const;

export const DAY_STOPS = [
  { time: '6:00 am', title: 'Sunrise over the community', text: 'Cool air and birdsong before the working day, with the farm and the lake coming into view.', img: 'aerial', alt: 'Misty sunrise over the community', position: '50% 40%' },
  { time: '8:30 am', title: 'Morning walk in the paddy', text: 'A walk or a run along the fields and the Discovery Trail, with family or friends, before the day warms up.', img: 'family', alt: 'A family walking through the paddy fields in morning light', position: '84% 40%' },
  { time: '11:00 am', title: 'Harvest in the greenhouse', text: 'Pick what is ripe from the hydroponic and aquaponic beds. A guided farm walk or a Berry to Bake class could be part of the morning.', img: 'greenhouse', alt: 'A resident tending lettuce in the greenhouse', position: '50% 38%' },
  { time: '1:00 pm', title: 'Community lunch', text: 'Lunch with your neighbours, with food grown on the estate.', img: 'lunch', alt: 'Residents sharing lunch under the banyan tree', position: '50% 55%' },
  { time: '5:30 pm', title: 'Evening by the water', text: 'The working day is done. Time for family, friends and games by the water.', img: 'pond', alt: 'The pond and walking path in the evening', position: '50% 62%' },
  { time: '8:00 pm', title: 'Stars over the lake', text: 'On clear nights the observatory roof would slide open. Find a star on the sky map, then see it through the telescope.', img: 'sky-gallery', alt: 'A guide pointing out stars to families beside telescopes on a lakeside terrace', position: '50% 75%' },
] as const;
