import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArticleCards } from '@/components/site/ArticleCards';
import { CountUp } from '@/components/site/CountUp';
import { DayExplorer } from '@/components/site/DayExplorer';
import { EmailLink } from '@/components/site/EmailLink';
import { HeroReel } from '@/components/site/HeroReel';
import { Icon } from '@/components/site/Icon';
import { InstagramLink } from '@/components/site/InstagramLink';
import { LeadForm } from '@/components/site/LeadForm';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { VerticalExplorer } from '@/components/site/VerticalExplorer';
import { GALLERY, MODEL_STEPS, PRINCIPLES, STATS } from '@/content/home';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';
import { OrganizationData } from '@/components/site/StructuredData';
import { PhoneItem } from '@/components/site/PhoneLinks';

export const metadata = pageMetadata({
  title: 'Vanaprastha | A farming community for families',
  description: 'Vanaprastha is a replicable model for self-sufficient farming communities for people aged 25 to 60 and their families, built on the Prakriti philosophy. A concept by Sathyakkam V.',
  path: '/', img: 'family',
});

export default function HomePage() {
  return (
    <>
      <SiteHeader cta={{ href: '#book', label: 'Book a conversation' }} />
      <main id="main">
        <section className="hero hero-hook">
          <div className="hero-copy">
            <h1>Leave the noise behind. <span className="rot" id="rot"><span className="on">Wake to birdsong.</span></span></h1>
            <p className="lead">A farming village for people aged 25 to 60 and their families, with fields, forest and a lake.</p>
            <div className="hero-cta"><a className="btn btn-primary" href="#book">Book a conversation</a><a className="btn btn-ghost" href="#life">Explore village life</a></div>
          </div>
          <HeroReel />
        </section>

        <section className="bookbar" id="book">
          <div className="wrap bk-wrap">
            <div className="bk-copy"><h2>Talk to our team</h2><p>Whether you want to bring your family to a farming community or build one on your land, leave your details. Our team will contact you.</p></div>
            <LeadForm variant="book" />
          </div>
        </section>

        <section className="band band-ink stats" id="numbers">
          <div className="wrap">
            <div className="statgrid">
              {STATS.map(({ value, label, color }) => (
                <div className="stat" key={label} style={{ '--c': color } as CSSProperties}><CountUp to={value} /><span>{label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="idea" aria-label="The Vanaprastha idea">
          <div className="wrap">
            <p className="idea-k">The Vanaprastha idea</p>
            <h2>Farming is the foundation of every community we plan.</h2>
            <p className="idea-p">Fields, forest and a lake at the centre. Around them, homes for young families and working people, a clinic and shared spaces.</p>
            <a className="btn btn-primary" href="#philosophy">Read the Prakriti philosophy</a>
          </div>
        </section>

        <section className="band band-mist" id="paths">
          <div className="wrap">
            <div className="sec-head"><h2>Which describes you?</h2></div>
            <div className="fork">
              <Link href="/members" className="f-member"><Photo img="lunch" alt="" /><h3>I want to live here</h3><p>Join the interest list for a permanent home in a farming community, for you and your family.</p><span className="go">See membership</span></Link>
              <Link href="/developers" className="f-dev"><Photo img="aerial" alt="" style={{ objectPosition: '30% 50%' }} /><h3>I want to build one</h3><p>License the Vanaprastha model for your land or project, at the level of support you need.</p><span className="go">See the tiers</span></Link>
            </div>
          </div>
        </section>

        <section className="band band-ink how" id="model">
          <div className="wrap">
            <div className="sec-head"><h2>How the model works</h2><p>The framework is not tied to one location or one developer. A developer brings the land, and we bring everything else.</p></div>
            <div className="flow">
              {MODEL_STEPS.map(({ title, text }, i) => <div className={`node n${i + 1}`} key={title}><b>{title}</b><span>{text}</span></div>)}
            </div>
            <div className="hero-cta"><Link className="btn btn-primary" href="/developers">See the three tiers</Link><Link className="btn btn-ghost" href="/members">Apply for membership</Link></div>
          </div>
        </section>

        <section className="band band-sage" id="philosophy">
          <div className="wrap">
            <div className="sec-head"><h2>The Prakriti philosophy</h2><p>Three principles decide how everything at Vanaprastha is built and run. Vanaprastha is a permanent community, with farming as its foundation.</p></div>
            <div className="prins">
              {PRINCIPLES.map(({ icon, title, text }) => <div className="prin" key={title}><Icon name={icon} /><h3>{title}</h3><p>{text}</p></div>)}
            </div>
            <p className="by">A concept by <b>Sathyakkam V</b>. The model can be adopted, licensed or executed in full at different locations.</p>
          </div>
        </section>

        <section className="band band-mist" id="verticals">
          <div className="wrap">
            <div className="sec-head"><h2>Ten verticals, one community</h2><p>Each vertical supports the others. Pick one to see what is planned inside it.</p></div>
            <VerticalExplorer />
          </div>
        </section>

        <section className="band band-mist gallery-band" id="life">
          <div className="wrap">
            <div className="sec-head"><h2>Explore village life</h2><p>Guided farm walks, harvest days, Berry to Bake classes and the Discovery Trail, to enjoy with your family and neighbours.</p></div>
            <div className="mosaic">
              {GALLERY.map(({ slot, img, alt, position, caption }) => (
                <figure className={slot} key={slot}><Photo img={img} alt={alt} style={{ objectPosition: position }} /><figcaption>{caption}</figcaption></figure>
              ))}
            </div>
          </div>
        </section>

        <DayExplorer />

        <section className="netzero cut" id="netzero" style={{ clipPath: 'polygon(0 var(--cut),100% 0,100% 100%,0 100%)', marginTop: 'calc(var(--cut) * -1)' }}>
          <Photo sizes="(max-width: 600px) 200vw, 100vw" img="aerial" alt="Farming community at sunrise with solar-roofed cottages, crop rows and a rainwater lake" style={{ objectPosition: '50% 60%' }} />
          <div className="wrap"><div className="nz-grid">
            <h2>Net-Zero Aim: powered by the sun, watered by the rain.</h2>
            <ul className="nz-list"><li>Solar energy, with floating solar on the lake</li><li>Solar street lights through the community</li><li>Rainwater harvesting</li><li>A biogas plant and biochar production</li></ul>
          </div></div>
        </section>

        <section className="band band-sage" id="projects">
          <div className="wrap">
            <div className="sec-head"><h2>Two communities planned</h2><p>A 40-acre and a 300-acre community. Locations are still to be announced.</p></div>
            <div className="projects">
              <article className="proj"><Photo img="pond" alt="Lily pond and shaded walking path at sunrise" /><div><span className="size">40 Acres</span><br /><span className="tba">Location to be announced</span></div></article>
              <article className="proj p2"><Photo img="aerial" alt="Aerial view of a farming community at sunrise" /><div><span className="size">300 Acres</span><br /><span className="tba">Location to be announced</span></div></article>
            </div>
          </div>
        </section>

        <section className="band band-mist" id="journal">
          <div className="wrap">
            <div className="sec-head"><h2>From the journal</h2><p>Notes from the team on the land, the soil and the way of living.</p></div>
            <ArticleCards />
          </div>
        </section>

        <section className="band band-sage" id="join">
          <div className="wrap join">
            <div className="join-copy">
              <h2>Tell us a little. Our team will contact you.</h2>
              <p>Membership details, costs and land requirements are shared in your first conversation, based on what you are looking for. There is no obligation.</p>
              <ul className="contact-list"><PhoneItem label="Phone: " /><li>Email: <EmailLink /></li><li>Instagram: <InstagramLink /></li></ul>
            </div>
            <LeadForm variant="both" />
          </div>
        </section>
      </main>
      <OrganizationData />
      <SiteFooter withLinks />
    </>
  );
}
