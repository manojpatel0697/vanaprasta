import Link from 'next/link';
import { ClosingBand, InnerPage, Split } from '@/components/site/InnerPage';
import { StepList } from '@/components/site/StepList';
import { CONVERSATION, TIER_CARDS } from '@/content/developers';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Projects | Vanaprastha',
  description: 'Two Vanaprastha communities are planned, of 40 and 300 acres. Developers and landowners can bring the model to their own land in three ways.',
  path: '/projects', img: 'aerial.jpg',
});

export default function ProjectsPage() {
  return (
    <InnerPage
      eyebrow="Projects" title="Where Vanaprastha is taking root"
      lead="Two communities are planned. The model can also be built on your land, anywhere it suits."
      img="aerial.jpg" position="50% 45%" actions={<><a className="btn btn-primary" href="#planned">See the projects</a><a className="btn btn-ghost" href="#build">Build one yourself</a></>}
    >
      <section className="band band-mist" id="planned">
        <div className="wrap">
          <div className="sec-head"><h2>Two communities planned</h2><p>People on the interest list hear first when the locations are announced.</p></div>
          <div className="projects">
            <article className="proj"><Photo img="pond.jpg" alt="Lily pond and shaded walking path at sunrise" /><div><span className="size">40 Acres</span><br /><span className="tba">Location to be announced</span></div></article>
            <article className="proj p2"><Photo img="aerial.jpg" alt="Aerial view of a farming community at sunrise" /><div><span className="size">300 Acres</span><br /><span className="tba">Location to be announced</span></div></article>
          </div>
        </div>
      </section>
      <section className="band band-sage">
        <Split img="berry-harvest.jpg" alt="Children picking raspberries on a farm">
          <h2>What every project includes</h2>
          <p>Each community is planned around the same ten verticals, from working farms and forestry to homes, a resort and a clinic.</p>
          <p>The layout follows the land: its slopes, its water and its soil.</p>
          <Link className="btn btn-line" href="/concept#verticals">See the ten verticals</Link>
        </Split>
      </section>
      <section className="band band-mist" id="build">
        <div className="wrap">
          <div className="sec-head"><h2>Three ways to build one</h2><p>The model is not tied to one location or one developer. Choose how much support you need.</p></div>
          <div className="tiers">
            {TIER_CARDS.map(({ title, who, items, button }) => (
              <article className="tier" key={title}>
                <h3>{title}</h3><p className="who">{who}</p><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className={`btn ${button}`} href="/developers#tiers">Compare the tiers</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="band band-ink"><div className="wrap"><div className="sec-head"><h2>How a conversation starts</h2></div><StepList steps={CONVERSATION} /></div></section>
      <ClosingBand title="Have land in mind?" text="Tell us about it and our team will contact you." href="/developers#join" label="Talk about my project" />
    </InnerPage>
  );
}
