import { ClosingBand, InnerPage, Split } from '@/components/site/InnerPage';
import { PhotoCards } from '@/components/site/PhotoCards';
import { RESORT_MOMENTS } from '@/content/resort';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Prakriti Resort | A nature retreat at Vanaprastha',
  description: 'Prakriti Resort is a nature retreat proposed at Vanaprastha, for good food, time on a working farm and days outdoors with your family.',
  path: '/resort', img: 'resort-lake',
});

export default function ResortPage() {
  return (
    <InnerPage
      path="/resort"
      eyebrow="A nature retreat, at the planning stage" title="Prakriti Resort"
      lead="Good food, a working farm and time together as a family."
      img="resort-lake" position="50% 40%" actions={<a className="btn btn-primary" href="#moments">See the idea</a>}
    >
      <section className="band band-mist">
        <Split img="lunch" alt="Neighbours of different ages sharing a meal under a banyan tree">
          <img className="resort-logo" src="/img/logo-resort.webp" alt="Prakriti Resort. Luxury personified. Rooted in tradition. Inspired by nature." width={940} height={478} loading="lazy" />
          <h2>A place to stay on a working farm</h2>
          <p>At Prakriti Resort, luxury means fresh air, quiet and space. The food, the fields and the people who grow it come first.</p>
          <p>It is meant as part of the farming community, and guests would share in its everyday life.</p>
        </Split>
      </section>
      <section className="band band-sage" id="moments">
        <div className="wrap">
          <div className="sec-head"><h2>Food, farm and family</h2><p>A first look at the feeling we are designing for. The pictures are concepts.</p></div>
          <PhotoCards items={RESORT_MOMENTS} />
          <p className="by">Prakriti Resort is at an early stage. We will share details of the stay, and who will run it, once they are decided. Any tents for retreat guests would be separate from our school camps.</p>
        </div>
      </section>
      <ClosingBand title="Hear more about Prakriti Resort" text="People on the interest list hear first as the plans take shape." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
