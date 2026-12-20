import { ClosingBand, InnerPage, Split } from '@/components/site/InnerPage';
import { PhotoCards } from '@/components/site/PhotoCards';
import { RESORT_MOMENTS } from '@/content/resort';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Prakriti, a nature retreat | Vanaprastha',
  description: 'Prakriti is a nature retreat proposed at Vanaprastha, for good food, time on a working farm and days outdoors with your family.',
  path: '/resort', img: 'resort-lake',
});

export default function ResortPage() {
  return (
    <InnerPage
      eyebrow="Prakriti, at the planning stage" title="A nature retreat at Vanaprastha"
      lead="Good food, a working farm and time together as a family."
      img="resort-lake" position="50% 40%" actions={<a className="btn btn-primary" href="#moments">See the idea</a>}
    >
      <section className="band band-mist">
        <Split img="lunch" alt="Neighbours of different ages sharing a meal under a banyan tree">
          <img className="resort-logo" src="/img/logo-resort.webp" alt="Prakriti Resort" width={540} height={210} loading="lazy" />
          <h2>Rooted in tradition. Inspired by nature.</h2>
          <p>Prakriti is an idea for a place to stay on a working farm, where the food, the fields and the people who grow it come first.</p>
          <p>It is meant as an extension of the farming community and not a separate luxury enclave.</p>
        </Split>
      </section>
      <section className="band band-sage" id="moments">
        <div className="wrap">
          <div className="sec-head"><h2>Food, farm and family</h2><p>A first look at the feeling we are designing for. The pictures are concepts.</p></div>
          <PhotoCards items={RESORT_MOMENTS} />
          <p className="by">Prakriti is at an early stage. We will share details of the stay, and who will run it, once they are decided. Any tents for retreat guests would be separate from our school camps.</p>
        </div>
      </section>
      <ClosingBand title="Hear more about Prakriti" text="People on the interest list hear first as the plans take shape." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
