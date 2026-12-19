import { ClosingBand, FactBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { RESORT_AMENITIES, RESORT_FACTS, RESORT_PHOTOS } from '@/content/resort';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Prakriti Resort | Vanaprastha',
  description: 'Prakriti is the proposed 50-key net-zero farm resort at Vanaprastha, with a spa, farm-to-table restaurant and space for small retreats.',
  path: '/resort', img: 'resort-lake',
});

export default function ResortPage() {
  return (
    <InnerPage
      eyebrow="Proposed, at the planning stage" title="Prakriti Resort"
      lead="A resort on a working farm, where families, couples and friends can stay, eat well and rest on the land itself."
      img="resort-lake" position="50% 40%" actions={<><a className="btn btn-primary" href="#inside">See what is planned</a></>}
    >
      <FactBand facts={RESORT_FACTS} />
      <section className="band band-mist">
        <Split img="resort-reception" alt="An open reception hall with a stone desk and cane lamps">
          <h2>Stay on a farm. Rest in nature.</h2>
          <p>Prakriti is planned as a place to stay on a working farm, visit the spa, share a meal and spend an evening outdoors.</p>
          <p>It will welcome plot owners and public guests alike. It is meant to earn income for the farming community, as an extension of the farm and not a separate luxury enclave.</p>
        </Split>
      </section>
      <section className="band band-sage" id="inside">
        <div className="wrap">
          <div className="sec-head"><h2>Inside Prakriti</h2><p>What is planned for guests, plot owners and visiting families.</p></div>
          <InfoCards items={RESORT_AMENITIES} />
        </div>
      </section>
      <section className="band band-mist">
        <div className="wrap">
          <div className="sec-head"><h2>The feel of the place</h2><p>Illustrations of the resort we are designing.</p></div>
          <div className="photo-cards">
            {RESORT_PHOTOS.map(({ img, alt, caption }) => <article className="photo-card" key={img}><Photo img={img} alt={alt} /><div><h3>{caption}</h3></div></article>)}
          </div>
        </div>
      </section>
      <ClosingBand title="Be part of Prakriti" text="Plot owners at Vanaprastha will have access to the resort, spa and restaurant." href="/members" label="Apply for membership" />
    </InnerPage>
  );
}
