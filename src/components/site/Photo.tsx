import type { ComponentProps } from 'react';
import { photoSrcSet, photoUrl, type PhotoName } from '@/lib/photos';

type Props = Omit<ComponentProps<'img'>, 'src' | 'srcSet'> & {
  /** Name of a file in /photos. Run `npm run photos` after adding one. */
  img: PhotoName;
  alt: string;
  /** For the first photo of a page: load it at once. All others wait until they are near the screen. */
  priority?: boolean;
};

export function Photo({ img, alt, priority, sizes = '(max-width: 900px) 100vw, 50vw', ...props }: Props) {
  return (
    <img
      {...props} alt={alt} loading={priority ? undefined : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"
      sizes={sizes} srcSet={photoSrcSet(img)} src={photoUrl(img)}
    />
  );
}
