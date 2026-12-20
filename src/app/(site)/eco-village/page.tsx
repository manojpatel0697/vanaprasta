import { ClosingBand, FactBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { PhotoCards } from '@/components/site/PhotoCards';
import { StudioLinks } from '@/components/site/StudioLinks';
import { StepList } from '@/components/site/StepList';
import { VideoTours } from '@/components/site/VideoTours';
import { FARM_HELP, FARMS, HOMES, NEIGHBOURHOODS, OWNER_STEPS, SKY_GALLERY, VILLAGE_FACTS, VILLAGE_SECTIONS } from '@/content/eco-village';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Vanaprastha Eco Village | First project, coming soon',
  description: 'Vanaprastha Eco Village is planned on 100 acres: your own farm, a traditional home, four neighbourhoods, a lakeside village square and an observatory.',
  path: '/eco-village', img: 'eco-village',
});

export default function EcoVillagePage() {
  return (
    <InnerPage
      eyebrow="Our first project, coming soon" title="Vanaprastha Eco Village"
      lead="A 100-acre village around a lake, where you have your own farm, your own home and neighbours you know."
      img="eco-village" position="50% 12%" sections={VILLAGE_SECTIONS}
      actions={<><PageLink className="btn btn-primary" href="/members#join">Join the interest list</PageLink><a className="btn btn-ghost" href="#tours">Watch the tours</a></>}
    >
      <FactBand facts={VILLAGE_FACTS} />

      <section className="band band-mist" id="steps">
        <div className="wrap">
          <div className="sec-head"><h2>Three steps to your farm home</h2><p>Start with the land, let the farm grow, then build your house.</p></div>
          <StepList steps={OWNER_STEPS} />
          <StudioLinks />
        </div>
      </section>

      <section className="band band-sage" id="farms">
        <div className="wrap">
          <div className="sec-head"><h2>Build your own farm</h2><p>Every farm has room for trees and comes with a container farm. You choose the plants.</p></div>
          <PhotoCards items={FARMS} />
          <div className="below"><InfoCards items={FARM_HELP} /></div>
          <PageLink className="btn btn-primary below" href="/farm-studio">Design your farm</PageLink>
        </div>
      </section>

      <section className="band band-mist" id="homes">
        <div className="wrap">
          <div className="sec-head"><h2>A home designed around your farm</h2><p>These are ideas to start from, not fixed packages. You choose the layout, the finish and the budget.</p></div>
          <PhotoCards items={HOMES} />
          <PageLink className="btn btn-primary below" href="/home-studio">Design your home</PageLink>
        </div>
      </section>

      <section className="band band-ink" id="tours">
        <div className="wrap">
          <div className="sec-head"><h2>Take a tour</h2><p>Four short concept videos. They show the idea, not a finished site, and have no sound.</p></div>
          <VideoTours />
        </div>
      </section>

      <section className="band band-mist" id="neighbourhoods">
        <Split img="orchard-court" alt="A paved court under mango trees, with a footpath leading into an orchard">
          <h2>One village, four ways to live</h2>
          <p>Each neighbourhood feels different. The trails, the square and the lake belong to everyone.</p>
        </Split>
        <div className="wrap below two"><InfoCards items={NEIGHBOURHOODS} /></div>
      </section>

      <section className="band band-sage" id="square">
        <Split flip img="village-square" alt="Farmers selling fresh vegetables at a lakeside market">
          <h2>Nammura Village Square</h2>
          <p>The meeting place of the village, on the shore of the lake. On market mornings, farmers bring the harvest straight to the weekly Nammura Santhe.</p>
          <p>Watch a potter at work, stop for coffee by the water, or come back at dusk for Yakshagana, concerts and traditional games.</p>
        </Split>
      </section>

      <section className="band band-mist" id="sky-gallery">
        <div className="wrap">
          <div className="sec-head"><h2>Look up after dark</h2><p>The sky gallery is a proposed lakeside observatory with four telescopes and a roll-off roof, for families, children and visiting schools.</p></div>
          <PhotoCards items={SKY_GALLERY} />
        </div>
      </section>

      <section className="band band-sage" id="work">
        <Split img="work-from-farm" alt="A woman working on a laptop on the veranda of a farm cottage">
          <h2>Work from the farm</h2>
          <p>Keep your career and live close to the land. High-speed internet is planned across the whole estate, using Wi-Fi and Li-Fi, which carries data over light.</p>
          <p>Join your calls from the veranda, then step out into the fields.</p>
        </Split>
      </section>
      <ClosingBand title="Be the first to hear" text="People on the interest list hear first when the location is announced." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
