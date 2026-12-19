import type { ComponentProps } from 'react';
import photos from '@/content/photos.json';

type Props = Omit<ComponentProps<'img'>, 'src' | 'srcSet'> & {
  /** File name in public/img. Run `npm run photos` after adding one. */
  img: string;
  alt: string;
  /** For the first photo of a page: load it at once. All others wait until they are near the screen. */
  priority?: boolean;
};

export function Photo({ img, alt, priority, sizes = '(max-width: 900px) 100vw, 50vw', ...props }: Props) {
  const name = img.replace('.jpg', '');
  const widths = (photos as Record<string, number[]>)[name];
  if (!widths) throw new Error(`No smaller copies of ${img}. Run "npm run photos".`);
  return (
    <img
      {...props} alt={alt} loading={priority ? undefined : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"
      sizes={sizes} srcSet={widths.map((w) => `/img/s/${name}-${w}.webp ${w}w`).join(', ')} src={`/img/${img}`}
    />
  );
}
