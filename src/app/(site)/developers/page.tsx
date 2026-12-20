import { EmailLink } from '@/components/site/EmailLink';
import { Faq } from '@/components/site/Faq';
import { LeadForm } from '@/components/site/LeadForm';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { StepList } from '@/components/site/StepList';
import { StickyCta } from '@/components/site/StickyCta';
import { COMPARISON, CONVERSATION, DEVELOPER_FAQ, PILLARS, TIER_CARDS } from '@/content/developers';
import { MODEL_STEPS } from '@/content/home';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';
import { FaqData } from '@/components/site/StructuredData';
import { PhoneItem } from '@/components/site/PhoneLinks';

export const metadata = pageMetadata({
  title: 'License the Vanaprastha model | For developers and landowners',
  description: 'License the Vanaprastha model for self-sufficient farming communities. Choose the concept, the know-how, or a project partnership with an agreed scope.',
  path: '/developers', img: 'aerial',
});

function ComparisonCell({ value }: { value: boolean | string }) {
  if (typeof value === 'string') return value;
  return value ? <><span className="yes" /><span className="sr">Included</span></> : <span className="no">Not included</span>;
}

export default function DevelopersPage() {
  return (
    <>
      <SiteHeader lite cta={{ href: '#join', label: 'Talk about my project' }} />
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">For landowners and developers</p>
            <h1>Build a Vanaprastha <em>on your land.</em></h1>
            <p className="lead">The framework is not tied to one location or one developer. You bring the land. We bring the concept and, if you want it, the know-how to build it. Any wider role is agreed with you first.</p>
            <div className="hero-cta"><a className="btn btn-primary" href="#join">Talk about my project</a><a className="btn btn-ghost" href="#tiers">See the three tiers</a></div>
            <div className="facts"><span>Created by <b>Sathyakkam V</b></span><span><b>10</b> verticals</span><span><b>3</b> licensing tiers</span></div>
          </div>
          <div className="hero-art"><Photo img="aerial" alt="Farming community at sunrise with solar-roofed cottages and crop rows" style={{ objectPosition: '50% 55%' }} priority /></div>
        </section>

        <section className="band band-mist" id="why">
          <div className="wrap prakriti">
            <h2 className="sr">What the model includes</h2>
            <p className="quote">One model, repeated <em>wherever the land allows.</em> Each community is planned around the same ten verticals, from farming to health.</p>
            <div className="pillars">
              {PILLARS.map(({ title, text }) => <div className="pillar" key={title}><h3>{title}</h3><p>{text}</p></div>)}
            </div>
          </div>
        </section>

        <section className="band band-ink how" id="model">
          <div className="wrap">
            <div className="sec-head"><h2>How the model works</h2><p>The framework is not tied to one location or one developer.</p></div>
            <div className="flow">
              {MODEL_STEPS.map(({ title, text }, i) => <div className={`node n${i + 1}`} key={title}><b>{title}</b><span>{text}</span></div>)}
            </div>
          </div>
        </section>

        <section className="band band-sage" id="tiers">
          <div className="wrap">
            <div className="sec-head"><h2>Three ways to work together</h2><p>Pick the level of support that fits what you already have. Exact scope and terms are agreed in conversation.</p></div>
            <div className="tiers">
              {TIER_CARDS.map(({ title, who, items, button }) => (
                <article className="tier" key={title}>
                  <h3>{title}</h3><p className="who">{who}</p>
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  <a className={`btn ${button}`} href="#join">Ask about this tier</a>
                </article>
              ))}
            </div>
            <div style={{ marginTop: '2.6rem', overflowX: 'auto' }}>
              <table className="compare">
                <caption className="sr">What each tier includes</caption>
                <thead><tr><th scope="col">What you get</th>{TIER_CARDS.map(({ title }) => <th scope="col" className="c" key={title}>{title}</th>)}</tr></thead>
                <tbody>
                  {COMPARISON.map(({ feature, tiers }) => (
                    <tr key={feature}><td>{feature}</td>{tiers.map((value, i) => <td className="c" key={i}><ComparisonCell value={value} /></td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="band band-ink" id="how">
          <div className="wrap">
            <div className="sec-head"><h2>How a conversation starts</h2></div>
            <StepList steps={CONVERSATION} />
          </div>
        </section>

        <section className="band band-sage" id="faq">
          <Faq title="Questions landowners ask" items={DEVELOPER_FAQ} />
          <FaqData items={DEVELOPER_FAQ} />
        </section>

        <section className="band band-mist" id="join">
          <div className="wrap join">
            <div className="join-copy">
              <h2>Tell us about your project.</h2>
              <p>A few details are enough to start. Our team will contact you.</p>
              <ul className="contact-list"><PhoneItem label="Phone: " /><li>Email: <EmailLink /></li></ul>
            </div>
            <LeadForm variant="dev" title="Enquire about licensing" />
          </div>
        </section>
      </main>
      <StickyCta>Talk about my project</StickyCta>
      <SiteFooter />
    </>
  );
}
