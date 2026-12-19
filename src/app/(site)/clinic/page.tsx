import { ClosingBand, FactBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { CLINIC_FACTS, CLINIC_SERVICES } from '@/content/clinic';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Namma Clinic | Vanaprastha',
  description: 'Namma Clinic is a proposed 10-bed rural clinic for the Vanaprastha community and neighbouring villages, with outpatient care, diagnostics and emergency triage.',
  path: '/clinic', img: 'clinic-village',
});

export default function ClinicPage() {
  return (
    <InnerPage
      eyebrow="Proposed, at the planning stage" title="Namma Clinic"
      lead="Care closer to home for every member of the family: a 10-bed rural clinic with outpatient care, diagnostics and emergency triage."
      img="clinic-village" position="82% 35%" actions={<a className="btn btn-primary" href="#services">See the services</a>}
    >
      <FactBand facts={CLINIC_FACTS} />
      <section className="band band-mist">
        <Split img="clinic-visit" alt="A doctor checking a man's blood pressure">
          <h2>Healthcare that belongs here</h2>
          <p>Namma Clinic is planned as a small, independent clinic near the estate entrance. It is designed to serve the Vanaprastha community and neighbouring villages that have no care nearby.</p>
          <p>The first phase has 10 beds and can grow to 15. The focus is outpatient care, basic diagnostics, short stays and emergency triage.</p>
        </Split>
      </section>
      <section className="band band-sage" id="services">
        <div className="wrap">
          <div className="sec-head"><h2>Planned services</h2><p>An emergency bay, ward, treatment room, laboratory and pharmacy under one roof.</p></div>
          <InfoCards items={CLINIC_SERVICES} />
        </div>
      </section>
      <section className="band band-mist">
        <Split flip img="clinic-ambulance" alt="An ambulance waiting under the porch of a small clinic">
          <h2>Ready for an emergency</h2>
          <p>The clinic is planned with its own ambulance bay and direct road access, separate from the resort and the homes.</p>
          <p>Patients are assessed and stabilised, then taken to a district or city hospital when they need more care.</p>
        </Split>
      </section>
      <ClosingBand title="Support Namma Clinic" text="Interested in the project or a partnership? We would like to hear from you." href="/contact" label="Get in touch" />
    </InnerPage>
  );
}
