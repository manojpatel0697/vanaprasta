import Link from 'next/link';
import { Icon } from '@/components/site/Icon';
import { ClosingBand, InnerPage, Split } from '@/components/site/InnerPage';
import { VerticalExplorer } from '@/components/site/VerticalExplorer';
import { CONCEPT_SECTIONS } from '@/content/concept';
import { PRINCIPLES } from '@/content/home';
import { PageLink } from '@/components/site/PageLink';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Our concept | Vanaprastha',
  description: 'How a Vanaprastha community works: the Prakriti philosophy, ten verticals that support each other, and a net-zero aim for energy and water.',
  path: '/concept', img: 'terraces',
});

export default function ConceptPage() {
  return (
    <InnerPage
      path="/concept"
      eyebrow="Simple living. High thinking." title="Not a gated community. A complete world."
      lead="Vanaprastha is a framework for self-sufficient farming communities, where farming is the foundation and not the backdrop."
      img="terraces" sections={CONCEPT_SECTIONS} actions={<><a className="btn btn-primary" href="#verticals">Explore the verticals</a><PageLink className="btn btn-ghost" href="/net-zero">See the net-zero aim</PageLink></>}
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

      <section className="band band-mist" id="founding">
        <Split flip img="lunch" alt="Neighbours of different ages sharing a meal under a banyan tree">
          <h2>A modern village with an ancient soul</h2>
          <p>We are inspired by the spirit of Vrindavan: harmony with nature, with one another and with oneself.</p>
          <p>Whatever your faith, or if you follow none, you belong here on equal terms. At the heart of the village we propose to light an Eternal Flame that belongs to no one religion and respects them all.</p>
          <PageLink className="btn btn-line" href="/philosophy">Read our founding philosophy</PageLink>
        </Split>
      </section>

      <section className="band band-sage" id="verticals">
        <div className="wrap">
          <div className="sec-head"><h2>Life @ Vanaprastha</h2><p>Ten verticals, one community. Pick one to see the activities planned inside it.</p></div>
          <VerticalExplorer />
        </div>
      </section>

      <section className="band band-mist" id="net-zero">
        <Split img="solar-floating" alt="A raft of solar panels on a village lake">
          <h2>Beyond net zero</h2>
          <p>Our long-term ambition is to give back more than we take. We plan to measure our footprint from the start, cut what we can, and take responsibility for what remains.</p>
          <p>Solar, rainwater, biogas and biochar are part of the design, guided by the Living Building Challenge.</p>
          <PageLink className="btn btn-line" href="/net-zero">See how we plan to do it</PageLink>
        </Split>
      </section>

      <section className="band band-sage" id="earth-nest">
        <Split flip img="resort-garden" alt="A compact tiled cottage with a large garden">
          <h2>Earth Nest homes</h2>
          <p>Homes are compact, so more of each plot stays a living landscape: a kitchen garden, fruit trees and a place for the family to be outside.</p>
          <p>A smaller home costs less to build, to cool and to look after.</p>
          <Link className="btn btn-line" href="/journal/the-earth-nest-principle">Read the Earth Nest principle</Link>
        </Split>
      </section>
      <ClosingBand title="Could this be your family’s way of living?" text="Leave your details and our team will contact you." href="/members" label="Join the interest list" />
    </InnerPage>
  );
}
