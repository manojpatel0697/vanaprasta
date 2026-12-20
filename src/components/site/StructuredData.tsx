import { sharePhotoUrl, type SharePhoto } from '@/content/share-photos';
import { BUSINESS, CONTACT_EMAIL, EXPLORE_LINKS, INSTAGRAM, PROJECT_PAGES, SITE_URL } from '@/content/site';

const address = (path: string) => `${SITE_URL ?? ''}${path}`;

const ORGANIZATION = {
  '@type': 'Organization', '@id': address('/#organization'), name: BUSINESS.legalName, url: address('/'), logo: address('/img/logo.webp'),
  description: 'Vanaprastha is a planned farming community for people of every age, and a model that can be repeated in different places.',
  email: CONTACT_EMAIL, telephone: BUSINESS.phone, sameAs: [INSTAGRAM.url],
  founder: { '@type': 'Person', name: 'Sathyakkam V' },
};

/** Describes the page to search engines, see schema.org. */
function StructuredData({ data }: { data: object }) {
  // "<" is escaped so that no text can close the script tag.
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const OrganizationData = () => <StructuredData data={ORGANIZATION} />;

export const WebSiteData = () => (
  <StructuredData data={{
    '@type': 'WebSite', '@id': address('/#website'), name: 'Vanaprastha', alternateName: 'Life @ Vanaprastha',
    url: address('/'), inLanguage: 'en-IN', publisher: { '@id': address('/#organization') },
  }} />
);

/** Where the page sits: Home, then the journal or Our Projects if it belongs there, then the page itself. */
export function BreadcrumbData({ path, title }: { path: string; title: string }) {
  const name = EXPLORE_LINKS.find(({ href }) => href === path)?.label ?? title;
  const crumbs = [{ name: 'Home', path: '/' }, ...(path.startsWith('/journal/') ? [{ name: 'Journal', path: '/journal' }] : []), ...(PROJECT_PAGES.includes(path) ? [{ name: 'Our Projects', path: '/projects' }] : []), { name, path }];
  return (
    <StructuredData data={{
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: address(crumb.path) })),
    }} />
  );
}

export const FaqData = ({ items }: { items: readonly { q: string; a: string }[] }) => (
  <StructuredData data={{
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }} />
);

type ArticleProps = { slug: string; title: string; summary: string; img: SharePhoto };
export const ArticleData = ({ slug, title, summary, img }: ArticleProps) => (
  <StructuredData data={{
    '@type': 'Article', headline: title, description: summary,
    image: address(sharePhotoUrl(img)), mainEntityOfPage: address(`/journal/${slug}`), author: ORGANIZATION, publisher: ORGANIZATION,
  }} />
);
