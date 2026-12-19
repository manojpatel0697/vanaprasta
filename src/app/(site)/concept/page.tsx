import Link from 'next/link';
import { Icon } from '@/components/site/Icon';
import { ClosingBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { StepList } from '@/components/site/StepList';
import { VerticalExplorer } from '@/components/site/VerticalExplorer';
import { CERTIFICATION_STEPS, CONCEPT_SECTIONS, NET_ZERO, TOGETHER } from '@/content/concept';
import { PRINCIPLES } from '@/content/home';
import { PhotoCards } from '@/components/site/PhotoCards';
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
      img="terraces" sections={CONCEPT_SECTIONS} actions={<><a className="btn btn-primary" href="#verticals">Explore the ten verticals</a><a className="btn btn-ghost" href="#net-zero">See the net-zero aim</a></>}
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

      <section className="band band-mist" id="together">
        <div className="wrap">
          <div className="sec-head"><h2>Live together. Grow old together. Earn together.</h2><p>We are inspired by the spirit of Vrindavan: harmony with nature, with one another and within ourselves.</p></div>
          <InfoCards items={TOGETHER} />
        </div>
      </section>

      <section className="band band-sage" id="flame">
        <Split flip img="lunch" alt="Neighbours of different ages sharing a meal under a banyan tree">
          <h2>One flame, many lamps</h2>
          <p>Whatever your faith, or if you follow none, you belong here on equal terms. Religion, caste, creed or social standing should never decide who has a seat at the table.</p>
          <p>At the heart of the village we hope to light an Eternal Flame of Humanity that belongs to no one religion. A thousand lamps can be lit from it without dimming it.</p>
        </Split>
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
          <PhotoCards items={NET_ZERO} />
        </div>
      </section>

      <section className="band band-ink" id="certification">
        <div className="wrap">
          <div className="sec-head"><h2>Aiming for the Living Building Challenge</h2><p>It is an international green building certification run by the International Living Future Institute, based in Seattle. We plan to apply for it.</p></div>
          <StepList steps={CERTIFICATION_STEPS} />
        </div>
      </section>

      <section className="band band-mist" id="earth-nest">
        <Split flip img="resort-garden" alt="A compact tiled cottage with a large garden">
          <h2>Earth Nest homes</h2>
          <p>Homes are compact, so more of each plot stays a living landscape: a kitchen garden, fruit trees and a place for the family to be outside.</p>
          <p>A smaller home costs less to build, to cool and to look after.</p>
          <Link className="btn btn-line" href="/journal/the-earth-nest-principle">Read the Earth Nest principle</Link>
        </Split>
      </section>
      <ClosingBand title="Could this be your family's way of living?" text="Leave your details and our team will contact you." href="/members" label="Join the interest list" />
    </InnerPage>
  );
}
