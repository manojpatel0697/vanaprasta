import { ArticleCards } from '@/components/site/ArticleCards';
import { ClosingBand, InnerPage } from '@/components/site/InnerPage';
import { InstagramLink } from '@/components/site/InstagramLink';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Journal | Vanaprastha',
  description: 'Notes from Vanaprastha on farming, philosophy, the land and the way of living.',
  path: '/journal', img: 'journal',
});

export default function JournalPage() {
  return (
    <InnerPage
      path="/journal"
      eyebrow="Journal" title="Notes from the farm" lead="On farming, philosophy, the land and the life we are building together."
      img="journal" position="76% 15%"
    >
      <section className="band band-mist">
        <div className="wrap"><div className="sec-head"><h2>Articles</h2><p>For shorter updates, follow <InstagramLink /></p></div><ArticleCards /></div>
      </section>
      <ClosingBand title="Want to be part of the story?" text="Leave your details and our team will contact you." href="/members" label="Join the interest list" />
    </InnerPage>
  );
}
