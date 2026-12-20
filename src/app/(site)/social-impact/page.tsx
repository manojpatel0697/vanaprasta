import { ClosingBand, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { IMPACT_SECTIONS } from '@/content/social-impact';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Social impact | Vanaprastha',
  description: 'Empowering women and farmers is the main aim of social responsibility at Vanaprastha, through training, shared enterprise and learning on the farm.',
  path: '/social-impact', img: 'women-training',
});

export default function SocialImpactPage() {
  return (
    <InnerPage
      path="/social-impact"
      eyebrow="Social responsibility" title="Women and farmers come first"
      lead="Empowering local women and empowering farmers are the two main aims of our social responsibility work."
      img="farmer" position="60% 35%" sections={IMPACT_SECTIONS}
    >
      <section className="band band-mist" id="women">
        <Split img="women-training" alt="A chef teaching local women to cook in a training kitchen">
          <h2>Women empowerment</h2>
          <p>We plan for local women to be trained in culinary skills by chefs from star hotel groups, along with food hygiene, packing, costing and sales.</p>
          <p>Those who want to could move on from paid work to running their own product lines.</p>
        </Split>
      </section>
      <section className="band band-sage" id="farmers">
        <Split flip img="farmer-training" alt="A farmer explaining hydroponic greens to visiting farmers and students">
          <h2>Farmer empowerment</h2>
          <p>We plan to train farmers to host farm visits, and to teach students and visitors about aquaponics, aeroponics and hydroponics.</p>
          <p>A proposed exhibition, research and development centre would let farmers from neighbouring areas explore modern methods and choose what to use on their own land.</p>
        </Split>
      </section>
      <section className="band band-mist" id="startup-village">
        <Split img="startup-village" alt="Women packing food in a bright village processing centre">
          <h2>Agri Startup Village</h2>
          <p>A proposed food processing centre where local women and farmers turn what they grow and know into enterprises they can help own.</p>
          <p>Its food would reach the community café and the weekly Nammura Santhe. Local growers could take part, and share in the benefits on terms that members agree.</p>
          <PageLink className="btn btn-primary" href="/agri-startup-village">Explore the Agri Startup Village</PageLink>
        </Split>
      </section>
      <section className="band band-sage" id="learning">
        <Split flip img="farm-to-school" alt="A farmer showing seedlings and vegetables to children in a classroom">
          <h2>Learning Beyond Classrooms</h2>
          <p>Farmers would lead visits for government schools, and children would follow a crop from seed to harvest more than once.</p>
          <p>Where a class cannot travel, the farm would come to the school.</p>
          <PageLink className="btn btn-primary" href="/learning">See Learning Beyond Classrooms</PageLink>
        </Split>
      </section>
      <ClosingBand title="Want to work with us?" text="We would like to hear from growers, women’s groups, schools and partners." href="/contact" label="Get in touch" />
    </InnerPage>
  );
}
