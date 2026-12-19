import type { Metadata } from 'next';
import { SITE_URL } from '@/content/site';

type Page = { title: string; description: string; path: string; img?: string };

/** Title, description, canonical address and the preview shown when a link to the page is shared. */
export function pageMetadata({ title, description, path, img = 'aerial.jpg' }: Page): Metadata {
  // Previews need full addresses, so they are left out until the domain is known.
  const images = SITE_URL ? [{ url: `/img/${img}` }] : undefined;
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Vanaprastha', type: 'website', locale: 'en_IN', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
