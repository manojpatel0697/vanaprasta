import { ClosingBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { PhotoCards } from '@/components/site/PhotoCards';
import { StepList } from '@/components/site/StepList';
import { NET_ZERO } from '@/content/concept';
import { AMBITION, ARTICLE_6, FOOTPRINT_STEPS, MORE_INFRASTRUCTURE, NET_ZERO_SECTIONS, SOURCES, THREE_PARTS } from '@/content/net-zero';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Beyond net zero | Vanaprastha',
  description: 'How Vanaprastha plans to measure its footprint from the start, cut what it can with solar, rainwater, biogas and biochar, and give back more than it takes.',
  path: '/net-zero', img: 'solar-floating',
});

export default function NetZeroPage() {
  return (
    <InnerPage
      path="/net-zero"
      eyebrow="Beyond net zero" title="Give back more than we take"
      lead="We believe the land, water and air should be better cared for by the people who live here. Giving back more than we take is our long-term ambition."
      img="solar-floating" sections={NET_ZERO_SECTIONS}
    >
      <section className="band band-mist" id="ambition">
        <div className="wrap">
          <div className="sec-head"><h2>Our ambition</h2><p>Every one of us leaves an environmental footprint. We want to do more than make up for the average one.</p></div>
          <div className="context"><b>6.5 tonnes</b><p>of CO₂e per person, per year. This is how much we aspire to help mitigate in the long term, about twice India’s average footprint of 3.1 tonnes.</p></div>
          <div className="below"><InfoCards items={AMBITION} /></div>
          <p className="by">This is an aspiration and not a promise. We do not yet know how long it will take, and we do not pretend to have every answer today. But we have the conviction to begin.</p>
        </div>
      </section>

      <section className="band band-sage" id="three">
        <div className="wrap">
          <div className="sec-head"><h2>Three separate parts</h2><p>These are often mixed up. None of them stands in for another.</p></div>
          <InfoCards items={THREE_PARTS} />
        </div>
      </section>

      <section className="band band-mist" id="measure">
        <div className="wrap">
          <div className="sec-head"><h2>Estate emissions: measure, cut, then check</h2><p>Net zero is an aim for the whole village, so we plan to show our progress with measurements.</p></div>
          <StepList steps={FOOTPRINT_STEPS} />
        </div>
      </section>

      <section className="band band-sage" id="infrastructure">
        <div className="wrap">
          <div className="sec-head"><h2>Green infrastructure</h2><p>The village is designed to make its own energy, harvest its own rain and put waste to use.</p></div>
          <PhotoCards items={NET_ZERO} />
          <div className="below"><InfoCards items={MORE_INFRASTRUCTURE} /></div>
        </div>
      </section>

      <section className="band band-mist" id="biochar">
        <Split img="biochar" alt="Hands holding dark soil mixed with biochar">
          <h2>Farmer-led biochar</h2>
          <p>Biochar is charcoal made from crop residues that might otherwise be burned in the field. Mixed into the soil, it holds water and keeps carbon in the ground.</p>
          <p>We propose a pilot led by local farmers, who would bring the residues and share in the benefits. Vanaprastha plans to be the first buyer, and to compare treated and untreated fields and share the results.</p>
          <PageLink className="btn btn-line" href="/journal/what-biochar-does-for-soil">What biochar does for soil</PageLink>
        </Split>
      </section>

      <section className="band band-sage" id="certification">
        <Split flip img="resort-garden" alt="A compact tiled cottage with a large garden">
          <h2>Living Building Challenge, building by building</h2>
          <p>This international certification is run by the International Living Future Institute. It is given to buildings, so we will not claim it for the whole estate.</p>
          <p>Three building scopes are proposed for it, and we will name them here once they are confirmed. A finished building is assessed on how it really performs, and not only on its drawings.</p>
        </Split>
      </section>

      <section className="band band-mist" id="credits">
        <div className="wrap">
          <div className="sec-head"><h2>Carbon credits, only if eligible</h2><p>We will assess whether any of our work could qualify under Article 6.4 of the Paris Agreement. It would first need India’s approval as the host country, and then independent checks.</p></div>
          <InfoCards items={ARTICLE_6} />
          <p className="by">A reduction can be counted only once. If a credit were sold for someone else to count, we would not claim it as our own as well. Credits are not promised, and they are not the reason for this work.</p>
        </div>
      </section>

      <section className="band band-sage" id="everyone">
        <div className="wrap">
          <div className="sec-head"><h2>Net zero is everyone’s work</h2><p>India aims to reach net zero by 2070. Government must set the rules and industry must cut its emissions, but how we power our homes, travel, grow food and handle waste matters too.</p></div>
          <div className="context"><b>3.1 tonnes</b><p>India’s average greenhouse gas emissions per person in 2025, against a world average of 6.4 tonnes. This is for context. It is not Vanaprastha’s own figure, which we will measure.</p></div>
          <p className="by">Sources: {SOURCES.map(({ label, href }, i) => <span key={href}>{i > 0 && ', '}<a href={href} target="_blank" rel="noopener">{label}</a></span>)}.</p>
        </div>
      </section>
      <section className="band band-mist" id="journey">
        <Split img="family" alt="A family walking through the paddy fields in morning light">
          <h2>Come, let us walk together</h2>
          <p>We have set out on a long and ambitious journey. There will be milestones to celebrate, challenges to overcome and mistakes to learn from.</p>
          <p>Perhaps the greatest joy will not be in reaching the destination, but in the friendships we build, the experiences we share and the memories we make along the way.</p>
          <p>Let us shrink our footprint, learn, grow and give back to Mother Earth together.</p>
          <p><b>An ambitious destination. A beautiful journey. A shared responsibility.</b></p>
        </Split>
      </section>
      <ClosingBand title="Be part of the journey" text="Leave your details and our team will contact you." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
