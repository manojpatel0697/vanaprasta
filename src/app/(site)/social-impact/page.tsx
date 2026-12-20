import { ClosingBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { FARM_LEARNING, IMPACT_SECTIONS } from '@/content/social-impact';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Social impact | Vanaprastha',
  description: 'Empowering women and farmers is the main aim of social responsibility at Vanaprastha, through training, shared enterprise and learning on the farm.',
  path: '/social-impact', img: 'women-training',
});

export default function SocialImpactPage() {
  return (
    <InnerPage
      eyebrow="Social responsibility" title="Women and farmers come first"
      lead="Empowering local women and empowering farmers are the two main aims of our social responsibility work."
      img="farmer" position="60% 35%" sections={IMPACT_SECTIONS}
    >
      <section className="band band-mist" id="women">
        <Split img="women-training" alt="A chef teaching local women to cook in a training kitchen">
          <h2>Women empowerment</h2>
          <p>Local women will be trained in culinary skills by chefs from star hotel groups, along with food hygiene, packing, costing and sales.</p>
          <p>Those who want to can move on from paid work to running their own product lines.</p>
        </Split>
      </section>
      <section className="band band-sage" id="farmers">
        <Split flip img="farmer-training" alt="A farmer explaining hydroponic greens to visiting farmers and students">
          <h2>Farmer empowerment</h2>
          <p>Farmers will be trained to host farm visits, and to teach students and visitors about aquaponics, aeroponics and hydroponics.</p>
          <p>An exhibition, research and development centre will let farmers from neighbouring areas explore modern methods and choose what to use on their own land.</p>
        </Split>
      </section>
      <section className="band band-mist" id="startup-village">
        <Split img="startup-village" alt="Women packing food in a bright village processing centre">
          <h2>Agri Startup Village</h2>
          <p>A proposed food processing centre where local women and farmers turn what they grow and know into enterprises they can help own.</p>
          <p>50 to 60 activities are planned, from cold-pressed oils and millet flours to pickles, honey and dairy.</p>
          <PageLink className="btn btn-primary" href="/agri-startup-village">Explore the Agri Startup Village</PageLink>
        </Split>
      </section>
      <section className="band band-sage" id="learning">
        <div className="wrap">
          <div className="sec-head"><h2>Learning beyond classrooms</h2><p>Farm visits for schools, families and residents, led by the people who grow the food.</p></div>
          <div className="pairs"><InfoCards items={FARM_LEARNING} /></div>
        </div>
      </section>
      <ClosingBand title="Want to work with us?" text="We would like to hear from growers, women’s groups, schools and partners." href="/contact" label="Get in touch" />
    </InnerPage>
  );
}
