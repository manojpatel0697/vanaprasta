import Link from 'next/link';
import { ARTICLES } from '@/content/journal';

export function ArticleCards({ except }: { except?: string }) {
  return (
    <div className="posts">
      {ARTICLES.filter(({ slug }) => slug !== except).map(({ slug, tag, title, summary, date, minutes }) => (
        <Link className="post" key={slug} href={`/journal/${slug}`}><span className="tag">{tag}</span><h3>{title}</h3><p>{summary}</p><span className="meta">{date}, {minutes} min read</span></Link>
      ))}
    </div>
  );
}
