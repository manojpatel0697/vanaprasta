import { ArticleCards } from '@/components/site/ArticleCards';
import { CountUp } from '@/components/site/CountUp';
import { StudioLinks } from '@/components/site/StudioLinks';
import { StepList } from '@/components/site/StepList';
import { DayExplorer } from '@/components/site/DayExplorer';
import { Faq } from '@/components/site/Faq';
import { NextSteps } from '@/components/site/NextSteps';
import { MEMBER_FAQ, PERSONAS } from '@/content/members';
import { EmailLink } from '@/components/site/EmailLink';
import { HeroReel } from '@/components/site/HeroReel';
import { InstagramLink } from '@/components/site/InstagramLink';
import { LeadForm } from '@/components/site/LeadForm';
import { SiteFooter } from '@/components/site/SiteFooter';
import { StickyCta } from '@/components/site/StickyCta';
import { SiteHeader } from '@/components/site/SiteHeader';
import { OWNER_STEPS } from '@/content/eco-village';
import { STATS, VERTICALS } from '@/content/home';
import { FirstProject } from '@/components/site/FirstProject';
import { Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';
import { OrganizationData, WebSiteData } from '@/components/site/StructuredData';
import { PhoneItem } from '@/components/site/PhoneLinks';

/** The questions that decide whether someone leaves their details. The members page has them all. */
const HOME_QUESTIONS = ['What is Vanaprastha?', 'Is the community built yet?', 'Where will it be?', 'Is this a holiday stay or a permanent home?', 'What does membership cost?', 'Can I work remotely from the farm?', 'Will there be medical care nearby?'];
const HOME_FAQ = MEMBER_FAQ.filter(({ q }) => HOME_QUESTIONS.includes(q));

export const metadata = pageMetadata({
  title: 'Life @ Vanaprastha | A farming community for every age',
  description: 'Vanaprastha is a planned farming community for young families, working adults, elders and people planning a second innings. See the 10 verticals of life here.',
  path: '/', img: 'family',
});

export default function HomePage() {
  return (
    <>
      <SiteHeader cta={{ href: '#join', label: 'Join the interest list' }} />
      <main id="main">
        <section className="hero hero-hook">
          <div className="hero-copy">
            <p className="eyebrow">Life @ Vanaprastha</p>
            <h1>Add life to your years.</h1>
            <p className="lead">A planned farming community where you can grow food, learn something new and live beside neighbours you know.</p>
            <div className="hero-cta"><a className="btn btn-primary" href="#life">Explore the 10 verticals</a><PageLink className="btn btn-ghost" href="/eco-village">See the Eco Village</PageLink></div>
          </div>
          <HeroReel />
        </section>

        <section className="band band-mist" id="life">
          <div className="wrap">
            <div className="sec-head"><h2>10 verticals of life here</h2><p>Choose one to see what we are planning.</p></div>
            <ul className="life">
              {VERTICALS.map(({ name, img, position, link }) => (
                <li key={name}><PageLink href={link.href}><Photo img={img} alt="" sizes="(max-width: 960px) 50vw, 240px" style={{ objectPosition: position }} /><span>{name}</span></PageLink></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band band-sage" id="for">
          <div className="wrap">
            <div className="sec-head"><h2>A place for every age</h2><p>For families and for people on their own, at any stage of life.</p></div>
            <div className="pairs"><div className="personas">{PERSONAS.map(({ title, text }) => <div className="persona" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></div>
            <PageLink className="btn btn-primary below" href="/members">See membership</PageLink>
          </div>
        </section>

        <DayExplorer />

        <section className="idea" aria-label="The Vanaprastha idea">
          <div className="wrap">
            <p className="idea-k">The Vanaprastha idea</p>
            <h2>Farming is the foundation of every community we plan.</h2>
            <p className="idea-p">Fields, forest and a lake at the centre. Around them, homes for every age, places to learn and shared spaces.</p>
            <div className="hero-cta"><PageLink className="btn btn-primary" href="/concept">Read our concept</PageLink><PageLink className="btn btn-line" href="/philosophy">Our founding philosophy</PageLink></div>
          </div>
        </section>

        <section className="band band-sage" id="projects">
          <div className="wrap">
            <div className="sec-head"><h2>Our projects</h2><p>The figures come from the current working plan and may change.</p></div>
            <FirstProject />
          </div>
        </section>

        <section className="band band-ink stats" id="numbers">
          <div className="wrap">
            <div className="statgrid">
              {STATS.map(({ value, label }) => (
                <div className="stat" key={label}><CountUp to={value} /><span>{label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="band band-mist" id="steps">
          <div className="wrap">
            <div className="sec-head"><h2>Land, farm, then home</h2><p>This is how we plan for it to work. No plots are on offer yet.</p></div>
            <StepList steps={OWNER_STEPS} />
            <StudioLinks />
          </div>
        </section>

        <section className="band band-sage" id="gives-back">
          <Split img="startup-village" alt="Women packing food in a bright village processing centre">
            <p className="eyebrow">Giving back</p>
            <h2>A village that works with its neighbours</h2>
            <p>We propose a women-led food cooperative, where local growers can take part and share in the benefits. Its food would reach the village café and the weekly Nammura Santhe.</p>
            <p>Farmers would also lead learning visits for government schools, and bring the farm to the school.</p>
            <div className="hero-cta"><PageLink className="btn btn-primary" href="/agri-startup-village">See the Agri Startup Village</PageLink><PageLink className="btn btn-line" href="/learning">See Learning Beyond Classrooms</PageLink></div>
          </Split>
        </section>

        <section className="band band-mist" id="journal">
          <div className="wrap">
            <div className="sec-head"><h2>From the journal</h2><p>Notes from the team on homes, the soil and the way of living.</p></div>
            <ArticleCards />
          </div>
        </section>

        <section className="band band-sage" id="faq">
          <Faq title="Questions people ask" items={HOME_FAQ}><PageLink className="card-link" href="/members#faq">See all questions</PageLink></Faq>
        </section>

        <section className="band band-mist" id="join">
          <div className="wrap join">
            <div className="join-copy">
              <h2>Tell us a little. Our team will contact you.</h2>
              <p>Join the interest list to hear as the plans take shape. There is no obligation. If you have land of your own, see <PageLink href="/developers">how to license the model</PageLink>.</p>
              <NextSteps />
              <ul className="contact-list"><PhoneItem label="Phone: " /><li>Email: <EmailLink /></li><li>Instagram: <InstagramLink /></li></ul>
            </div>
            <LeadForm variant="member" />
          </div>
        </section>
      </main>
      <StickyCta>Join the interest list</StickyCta>
      <OrganizationData />
      <WebSiteData />
      <SiteFooter withLinks />
    </>
  );
}
