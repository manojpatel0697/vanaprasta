import { DayExplorer } from '@/components/site/DayExplorer';
import { EmailLink } from '@/components/site/EmailLink';
import { Faq } from '@/components/site/Faq';
import { Icon } from '@/components/site/Icon';
import { LeadForm } from '@/components/site/LeadForm';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { StepList } from '@/components/site/StepList';
import { StickyCta } from '@/components/site/StickyCta';
import { AFTER_JOINING, MEMBER_FAQ, PERSONAS } from '@/content/members';
import { Photo } from '@/components/site/Photo';
import { VERTICALS } from '@/content/home';
import { OWNER_STEPS } from '@/content/eco-village';
import { pageMetadata } from '@/lib/metadata';
import { FaqData } from '@/components/site/StructuredData';

export const metadata = pageMetadata({
  title: 'Join Vanaprastha | A farming community for your family',
  description: 'Join the interest list for Vanaprastha, a self-sufficient farming community for people aged 25 to 60 and their families: your own food, power and water, an on-site clinic and neighbours who chose the same life.',
  path: '/members', img: 'lunch',
});

export default function MembersPage() {
  return (
    <>
      <SiteHeader lite cta={{ href: '#join', label: 'Join the interest list' }} />
      <main id="main">
        <section className="hero bg">
          <div className="hero-art"><Photo img="pond" alt="" priority style={{ objectPosition: '50% 45%' }} /></div>
          <div className="hero-copy">
            <p className="eyebrow">For people aged 25 to 60 and their families</p>
            <h1>Raise your family among fields <em>and good company.</em></h1>
            <p className="lead">A planned, self-sufficient farming community with farm plots, Earth Nest homes, a 10-bed clinic and neighbours who chose the same way of living. Membership details are shared when you get in touch.</p>
            <div className="hero-cta"><a className="btn btn-primary" href="#join">Join the interest list</a><a className="btn btn-ghost" href="#inside">See what is inside</a></div>
            <div className="facts f4"><span>Created by <b>Sathyakkam V</b></span><span>Built on <b>Prakriti</b></span><span><b>10</b> verticals</span><span><b>100</b> acre first project</span></div>
          </div>
          <div className="hero-form" id="join"><LeadForm variant="member" title="Join the interest list" /></div>
        </section>

        <section className="band band-mist" id="for">
          <div className="wrap">
            <div className="sec-head"><h2>Who Vanaprastha is for</h2></div>
            <div className="personas">
              {PERSONAS.map(({ title, text }) => <div className="persona" key={title}><h3>{title}</h3><p>{text}</p></div>)}
            </div>
          </div>
        </section>

        <section className="photo-band"><Photo sizes="100vw" img="lunch" alt="Neighbours of different ages laughing over a shared meal under a banyan tree" /><div className="cap"><p>Life in the community</p></div></section>

        <section className="band band-sage" id="inside">
          <div className="wrap">
            <div className="sec-head"><h2>Life @ Vanaprastha</h2><p>Ten verticals that work together, so daily life is simple and nothing important is far away.</p></div>
            <div className="verts">
              {VERTICALS.map(({ icon, img, name, text }, i) => [0, VERTICALS.length - 1].includes(i) ? ( // wide photo cards first and last, to fill the grid
                <article className="v v-hero" key={name}>
                  <div className="scene"><Photo img={img} alt="" /></div>
                  <span className="ic"><Icon name={icon} /></span><h3>{name}</h3><p>{text}</p>
                </article>
              ) : (
                <article className="v v-sm" key={name}>
                  <span className="ic"><Icon name={icon} /></span><h3>{name}</h3><p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band band-mist" id="steps">
          <div className="wrap">
            <div className="sec-head"><h2>Three steps to your farm home</h2><p>Start with the land, let the farm grow, then build your house.</p></div>
            <StepList steps={OWNER_STEPS} />
          </div>
        </section>

        <DayExplorer />

        <section className="band band-mist" id="faq">
          <Faq title="Questions people ask" items={MEMBER_FAQ} />
          <FaqData items={MEMBER_FAQ} />
        </section>

        <section className="band band-ink" id="after">
          <div className="wrap">
            <div className="sec-head"><h2>What happens after you join</h2></div>
            <StepList steps={AFTER_JOINING} />
          </div>
        </section>

        <section className="band band-gold" id="last">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0 auto 1.2rem', maxWidth: '18ch' }}>Ready to hear more?</h2>
            <p style={{ margin: '0 auto 2rem', color: 'rgba(12,42,38,.85)' }}>Leave your details and our team will get in touch.</p>
            <div className="hero-cta" style={{ justifyContent: 'center' }}><a className="btn btn-dark" href="#join">Join the interest list</a><EmailLink className="btn btn-ghost-dark">Email us</EmailLink></div>
          </div>
        </section>
      </main>
      <StickyCta>Join the interest list</StickyCta>
      <SiteFooter />
    </>
  );
}
