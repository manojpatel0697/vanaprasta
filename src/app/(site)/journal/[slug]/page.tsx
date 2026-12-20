import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCards } from '@/components/site/ArticleCards';
import { ClosingBand, InnerPage } from '@/components/site/InnerPage';
import { ARTICLES } from '@/content/journal';
import { pageMetadata } from '@/lib/metadata';
import { ArticleData } from '@/components/site/StructuredData';

type Props = PageProps<'/journal/[slug]'>;

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));

async function findArticle(params: Props['params']) {
  const { slug } = await params;
  return ARTICLES.find((a) => a.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, summary, img } = await findArticle(params);
  return pageMetadata({ title: `${title} | Vanaprastha`, description: summary, path: `/journal/${slug}`, img });
}

export default async function ArticlePage({ params }: Props) {
  const article = await findArticle(params);
  const { slug, tag, title, summary, minutes, img, paragraphs } = article;
  return (
    <InnerPage path={`/journal/${slug}`} eyebrow={tag} title={title} lead={summary} img={img}>
      <section className="band band-mist">
        <div className="wrap"><article className="article"><p className="meta">{minutes} min read</p>{paragraphs.map((p) => <p key={p}>{p}</p>)}</article></div>
      </section>
      <section className="band band-sage"><div className="wrap"><div className="sec-head"><h2>Read next</h2></div><ArticleCards except={slug} /></div></section>
      <ArticleData {...article} />
      <ClosingBand title="Interested in living this way?" text="Leave your details and our team will contact you." href="/members" label="Join the interest list" />
    </InnerPage>
  );
}
