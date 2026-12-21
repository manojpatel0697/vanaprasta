import { ClosingBand, FactBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { CLINIC_FACTS, CLINIC_SERVICES } from '@/content/clinic';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Namma Clinic | Vanaprastha',
  description: 'Namma Clinic is a proposed rural clinic for the Vanaprastha community and neighbouring villages, with outpatient care, diagnostics and emergency triage.',
  path: '/clinic', img: 'clinic-village',
});

export default function ClinicPage() {
  return (
    <InnerPage
      path="/clinic"
      eyebrow="Proposed, at the planning stage" title="Namma Clinic"
      lead="Care closer to home for every member of the family: a small rural clinic, proposed for outpatient care, diagnostics and emergency triage."
      img="clinic-village" position="82% 35%" actions={<a className="btn btn-primary" href="#services">See the services</a>}
    >
      <FactBand facts={CLINIC_FACTS} />
      <section className="band band-mist">
        <Split img="clinic-visit" alt="A doctor checking a man’s blood pressure">
          <h2>Healthcare that belongs here</h2>
          <p>Namma Clinic is planned as a small, independent clinic near the estate entrance. It is designed to serve the Vanaprastha community and neighbouring villages that have no care nearby.</p>
          <p>The working plan has 20 beds. The number of beds, the services and the opening hours all depend on licensing, staffing and further study.</p>
        </Split>
      </section>
      <section className="band band-sage" id="services">
        <div className="wrap">
          <div className="sec-head"><h2>Planned services</h2><p>These are the services we are studying. The final list depends on licensing.</p></div>
          <InfoCards items={CLINIC_SERVICES} />
        </div>
      </section>
      <section className="band band-mist">
        <Split flip img="clinic-ambulance" alt="An ambulance waiting under the porch of a small clinic">
          <h2>Ready for an emergency</h2>
          <p>The clinic is planned with its own ambulance bay and direct road access, separate from the resort and the homes.</p>
          <p>Patients would be assessed and stabilised, then taken to a district or city hospital when they need more care.</p>
        </Split>
      </section>
      <section className="band band-sage" id="kalari">
        <Split img="kalari-hall" alt="Three generations practising Kalari stances together in a tiled training hall">
          <h2>Kalari Village, on 2 acres</h2>
          <p>Alongside the clinic, a two-acre Kalari Training and Wellness Centre is proposed, for Kalaripayattu, yoga and fitness at every age, from seven to seventy.</p>
          <p>Siddha treatment and Kalari massage are planned inside the Kalari Village, as complementary care, never in place of medical advice.</p>
          <PageLink className="btn btn-primary" href="/kalari">See the Kalari Village</PageLink>
        </Split>
      </section>
      <ClosingBand title="Support Namma Clinic" text="Interested in the project or a partnership? We would like to hear from you." href="/contact" label="Get in touch" />
    </InnerPage>
  );
}
