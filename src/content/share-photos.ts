/**
 * Photos shown when a link to a page is shared. WhatsApp and LinkedIn are not reliable with WebP,
 * so `npm run photos` makes a JPEG of each one. The pages themselves never load these.
 */
export const SHARE_PHOTOS = [
  'aerial', 'biochar', 'clinic-village', 'eco-village', 'family', 'farm-overview', 'farmer-training', 'home-rammed-earth', 'journal', 'kalari-hall', 'fireflies',
  'lunch', 'pond', 'resort-garden', 'resort-lake', 'solar-floating', 'startup-village', 'terraces', 'trail', 'women-training',
] as const;

export type SharePhoto = (typeof SHARE_PHOTOS)[number];
export const sharePhotoUrl = (name: SharePhoto) => `/img/share/${name}.jpg`;
