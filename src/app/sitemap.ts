import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/content/journal';
import { JOIN_LINKS, LEGAL_LINKS, NAV_LINKS, SITE_URL } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  const paths = [...NAV_LINKS, ...JOIN_LINKS, ...LEGAL_LINKS].map(({ href }) => href as string);
  return [...paths, ...ARTICLES.map(({ slug }) => `/journal/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
