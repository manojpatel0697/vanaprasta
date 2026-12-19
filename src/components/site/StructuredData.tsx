import { BUSINESS, CONTACT_EMAIL, INSTAGRAM, SITE_URL } from '@/content/site';
import { photoUrl, type PhotoName } from '@/lib/photos';

const address = (path: string) => `${SITE_URL ?? ''}${path}`;

const ORGANIZATION = {
  '@type': 'Organization', name: BUSINESS.legalName, url: address('/'), logo: address('/img/logo.webp'),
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

export const FaqData = ({ items }: { items: readonly { q: string; a: string }[] }) => (
  <StructuredData data={{
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }} />
);

type ArticleProps = { slug: string; title: string; summary: string; date: string; img: PhotoName };
export const ArticleData = ({ slug, title, summary, date, img }: ArticleProps) => (
  <StructuredData data={{
    '@type': 'Article', headline: title, description: summary, datePublished: new Date(`${date} UTC`).toISOString().slice(0, 10),
    image: address(photoUrl(img)), mainEntityOfPage: address(`/journal/${slug}`), author: ORGANIZATION, publisher: ORGANIZATION,
  }} />
);
