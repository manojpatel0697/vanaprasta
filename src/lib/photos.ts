import photos from '@/content/photos.json';

export type PhotoName = keyof typeof photos;

const address = (name: PhotoName, width: number) => `/img/${name}-${width}.webp`;

/** The largest copy, also used when a link to a page is shared. */
export const photoUrl = (name: PhotoName) => address(name, Math.max(...photos[name]));
export const photoSrcSet = (name: PhotoName) => photos[name].map((width) => `${address(name, width)} ${width}w`).join(', ');
