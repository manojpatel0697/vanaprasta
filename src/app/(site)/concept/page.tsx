import Link from 'next/link';
import { Icon } from '@/components/site/Icon';
import { ClosingBand, InnerPage, Split } from '@/components/site/InnerPage';
import { VerticalExplorer } from '@/components/site/VerticalExplorer';
import { NET_ZERO } from '@/content/concept';
import { PRINCIPLES } from '@/content/home';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Our concept | Vanaprastha',
  description: 'How a Vanaprastha community works: the Prakriti philosophy, ten verticals that support each other, and a net-zero aim for energy and water.',
  path: '/concept', img: 'terraces',
});

export default function ConceptPage() {
  return (
    <InnerPage
      eyebrow="Simple living. High thinking." title="Not a gated community. A complete world."
      lead="Vanaprastha is a framework for self-sufficient farming communities, where farming is the foundation and not the backdrop."
      img="terraces" actions={<><a className="btn btn-primary" href="#verticals">Explore the ten verticals</a><a className="btn btn-ghost" href="#net-zero">See the net-zero aim</a></>}
    >
      <section className="band band-mist">
        <Split img="farmer" alt="A farmer gathering greens into a cane basket">
          <h2>A permanent community, built around the land</h2>
          <p>It is not a resort, a farm stay or a weekend retreat. It is a permanent home for young families and working people who want to grow their own food, harvest their own energy and live close to the land.</p>
          <p>Every part of the community does real work. Together they provide food, health, energy and livelihoods.</p>
          <p>The concept was created by <b>Sathyakkam V</b>, and it is designed to be repeated in different places.</p>
        </Split>
      </section>

      <section className="band band-sage" id="philosophy">
        <div className="wrap">
          <div className="sec-head"><h2>The Prakriti philosophy</h2><p>The principle behind every decision on the land, from how water is harvested to how food is grown and energy is shared.</p></div>
          <div className="prins">{PRINCIPLES.map(({ icon, title, text }) => <div className="prin" key={title}><Icon name={icon} /><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>

      <section className="band band-mist" id="verticals">
        <div className="wrap">
          <div className="sec-head"><h2>Ten verticals, one community</h2><p>Each vertical supports the others. Pick one to see what is planned inside it.</p></div>
          <VerticalExplorer />
        </div>
      </section>

      <section className="band band-sage" id="net-zero">
        <div className="wrap">
          <div className="sec-head"><h2>The net-zero aim</h2><p>Each community is designed to produce as much energy as it uses, harvest the rain that falls on it and return carbon to the soil.</p></div>
          <div className="photo-cards">
            {NET_ZERO.map(({ img, alt, title, text }) => <article className="photo-card" key={title}><Photo img={img} alt={alt} /><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="band band-mist">
        <Split flip img="resort-garden" alt="A compact tiled cottage with a large garden">
          <h2>Earth Nest homes</h2>
          <p>Homes are compact, so more of each plot stays a living landscape: a kitchen garden, fruit trees and a place for the family to be outside.</p>
          <p>A smaller home costs less to build, to cool and to look after.</p>
          <Link className="btn btn-line" href="/journal/the-earth-nest-principle">Read the Earth Nest principle</Link>
        </Split>
      </section>
      <ClosingBand title="Could this be your family's way of living?" text="Leave your details and our team will contact you." href="/members" label="Apply for membership" />
    </InnerPage>
  );
}
