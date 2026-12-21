import { ClosingBand, FactBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { Photo } from '@/components/site/Photo';
import { PhotoCards } from '@/components/site/PhotoCards';
import { StudioLinks } from '@/components/site/StudioLinks';
import { StepList } from '@/components/site/StepList';
import { VideoTours } from '@/components/site/VideoTours';
import { FARM_HELP, FARMS, HOMES, NEIGHBOURHOODS, OWNER_STEPS, SKY_GALLERY, VILLAGE_FACTS, VILLAGE_SECTIONS } from '@/content/eco-village';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Vanaprastha Eco Village | Our first project',
  description: 'Vanaprastha Eco Village is planned on about 250 acres, with miniature farms, traditional homes, a lakeside village square, an observatory and an Enchanted Forest of fireflies.',
  path: '/eco-village', img: 'eco-village',
});

export default function EcoVillagePage() {
  return (
    <InnerPage
      path="/eco-village"
      eyebrow="Our Projects, at the planning stage" title="Vanaprastha Eco Village"
      lead="A village planned around a lake, with miniature farms, compact homes and neighbours you know."
      img="eco-village" position="50% 12%" sections={VILLAGE_SECTIONS}
      actions={<><PageLink className="btn btn-primary" href="/members#join">Join the interest list</PageLink><a className="btn btn-ghost" href="#tours">Watch the concept tours</a></>}
    >
      <FactBand facts={VILLAGE_FACTS} />

      <section className="band band-mist" id="plan">
        <Split img="eco-village" alt="Concept aerial of tiled farm homes, growing houses and a lake at the foot of wooded hills">
          <img className="village-logo" src="/img/logo-eco-village.webp" alt="Vanaprastha Eco Village" width={440} height={620} loading="lazy" />
          <h2>The working plan</h2>
          <p>The village is planned on about 250 acres, with miniature farms in four plot sizes. The number of farms will be confirmed once the land has been surveyed. Each farm is planned around a GrowBox and a compact home.</p>
          <p>The picture is a first-cut aerial. It is a concept, and not a photograph of a finished place. The layout, numbers and sizes can change as surveys and approvals are completed.</p>
        </Split>
      </section>

      <section className="band band-sage" id="map">
        <div className="wrap">
          <div className="sec-head"><h2>The village from above</h2><p>A bird’s-eye sketch of the 250-acre plan: farm-home orchards around a central lake, the village square and clinic on the public shore, Prakriti on the quiet shore, and working farms, forest and services kept apart.</p></div>
          <figure className="plan-map">
            <a href="/img/birdseye-plan-2400.webp" target="_blank" rel="noopener"><Photo img="birdseye-plan" alt="Illustrated 250-acre plan: farm-home orchards around a central village lake, Nammura Village Square and Namma Clinic on the public shore, Prakriti on the quiet shore, working farms and the Agri Startup to the south-west, school learning and the observatory by the north-east gate, the Discovery Trail, a forest habitat and a separate electric ATV loop" sizes="(max-width: 1240px) 100vw, 1200px" width={2400} height={1673} /></a>
            <figcaption>Illustrative only, not to scale. A planning concept, not a survey, approval or sales plan. Tap the plan to open it full size.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band band-mist" id="steps">
        <div className="wrap">
          <div className="sec-head"><h2>Land, farm, then home</h2><p>This is how we plan for it to work. No plots are on offer yet.</p></div>
          <StepList steps={OWNER_STEPS} />
          <StudioLinks />
        </div>
      </section>

      <section className="band band-sage" id="farms">
        <div className="wrap">
          <div className="sec-head"><h2>A farm of your own</h2><p>Every farm is planned with room for trees and a GrowBox. You would choose the plants.</p></div>
          <PhotoCards items={FARMS} />
          <div className="below"><InfoCards items={FARM_HELP} /></div>
          <PageLink className="btn btn-primary below" href="/farm-studio">Design your farm</PageLink>
        </div>
      </section>

      <section className="band band-mist" id="homes">
        <div className="wrap">
          <div className="sec-head"><h2>A home designed around your farm</h2><p>Compact homes that leave most of the plot for growing, and are planned solar-ready. What can be built depends on the approvals for each plot.</p></div>
          <PhotoCards items={HOMES} />
          <PageLink className="btn btn-primary below" href="/home-studio">Design your home</PageLink>
        </div>
      </section>

      <section className="band band-ink" id="tours">
        <div className="wrap">
          <div className="sec-head"><h2>Concept tours</h2><p>Four short videos of the idea, made by computer. They do not show a finished site, and they play without sound.</p></div>
          <VideoTours />
        </div>
      </section>

      <section className="band band-sage" id="neighbourhoods">
        <Split img="orchard-court" alt="A paved court under mango trees, with a footpath leading into an orchard">
          <h2>Four neighbourhoods, four plot sizes</h2>
          <p>Each neighbourhood feels different. The trails, the square and the lake belong to everyone.</p>
        </Split>
        <div className="wrap below two"><InfoCards items={NEIGHBOURHOODS} /></div>
      </section>

      <section className="band band-mist" id="trail">
        <Split flip img="trail" alt="A walking trail through trees and fields">
          <h2>The Discovery Trail</h2>
          <p>A walking trail is planned to link the farms, the fruit forest and the lake, with rest stops and outdoor gyms along the way.</p>
          <p>Electric ATVs would have a separate route, so the trail stays quiet and safe for walkers.</p>
        </Split>
      </section>

      <section className="band band-sage" id="square">
        <Split img="village-square" alt="Farmers selling fresh vegetables at a lakeside market">
          <h2>Nammura Village Square</h2>
          <p>The meeting place of the village, on the shore of the lake. On market mornings, farmers would bring the harvest straight to the weekly Nammura Santhe.</p>
          <p>You could watch a potter at work, stop for coffee by the water, or come back at dusk for Yakshagana, concerts and traditional games.</p>
        </Split>
      </section>

      <section className="band band-mist" id="sky-gallery">
        <div className="wrap">
          <div className="sec-head"><h2>Look up after dark</h2><p>The sky gallery is a proposed lakeside observatory with four telescopes and a roll-off roof, for families, children and visiting schools.</p></div>
          <PhotoCards items={SKY_GALLERY} />
        </div>
      </section>

      <section className="band band-sage" id="fireflies">
        <Split img="fireflies" alt="A grandfather, his daughter and a small girl with a lantern on a forest path lit by fireflies">
          <h2>The Enchanted Forest</h2>
          <p>There was a time when we chased fireflies instead of deadlines, when the stars were our ceiling and the earth was our playground. Somewhere along the way, we forgot what it meant to stand still and marvel at a tiny light in the dark.</p>
          <p>We dream of a forest where fireflies light up the night, where grandparents rediscover their childhood and grandchildren discover a world their grandparents once knew. Three generations, walking together beneath the same stars.</p>
          <p className="by">Perhaps we cannot turn back the clock. <b>But we can bring back the magic.</b></p>
        </Split>
      </section>

      <section className="band band-mist" id="work">
        <Split flip img="work-from-farm" alt="A woman working on a laptop on the veranda of a farm cottage">
          <h2>Work from the farm</h2>
          <p>Keep your career and live close to the land. High-speed internet is planned across the whole estate, using Wi-Fi and Li-Fi, which carries data over light.</p>
          <p>Join your calls from the veranda, then step out into the fields.</p>
        </Split>
      </section>
      <ClosingBand title="Be the first to hear" text="People on the interest list hear first as the plans are confirmed." href="/members#join" label="Join the interest list" />
    </InnerPage>
  );
}
