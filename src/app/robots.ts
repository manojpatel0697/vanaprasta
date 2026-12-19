import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';

/** Search engines stay out until the site is built with its real address. */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_URL) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: '/api' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
