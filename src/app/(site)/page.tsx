import { ArticleCards } from '@/components/site/ArticleCards';
import { CountUp } from '@/components/site/CountUp';
import { StudioLinks } from '@/components/site/StudioLinks';
import { StepList } from '@/components/site/StepList';
import { DayExplorer } from '@/components/site/DayExplorer';
import { Faq } from '@/components/site/Faq';
import { NextSteps } from '@/components/site/NextSteps';
import { MEMBER_FAQ } from '@/content/members';
import { EmailLink } from '@/components/site/EmailLink';
import { HeroReel } from '@/components/site/HeroReel';
import { InstagramLink } from '@/components/site/InstagramLink';
import { LeadForm } from '@/components/site/LeadForm';
import { SiteFooter } from '@/components/site/SiteFooter';
import { StickyCta } from '@/components/site/StickyCta';
import { SiteHeader } from '@/components/site/SiteHeader';
import { OWNER_STEPS } from '@/content/eco-village';
import { HIGHLIGHTS, STATS } from '@/content/home';
import { FirstProject } from '@/components/site/FirstProject';
import { Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { Photo } from '@/components/site/Photo';
import { PhotoCards } from '@/components/site/PhotoCards';
import { pageMetadata } from '@/lib/metadata';
import { OrganizationData } from '@/components/site/StructuredData';
import { PhoneItem } from '@/components/site/PhoneLinks';

/** The questions that decide whether someone leaves their details. The members page has them all. */
const HOME_QUESTIONS = ['Is the community built yet?', 'Where will it be?', 'Is this a holiday stay or a permanent home?', 'What does membership cost?', 'Can I work remotely from the farm?', 'Will there be medical care nearby?'];
const HOME_FAQ = MEMBER_FAQ.filter(({ q }) => HOME_QUESTIONS.includes(q));

export const metadata = pageMetadata({
  title: 'Vanaprastha | A farming community for families',
  description: 'Vanaprastha is a replicable model for self-sufficient farming communities for people aged 25 to 60 and their families, built on the Prakriti philosophy. A concept by Sathyakkam V.',
  path: '/', img: 'family',
});

export default function HomePage() {
  return (
    <>
      <SiteHeader cta={{ href: '#book', label: 'Join the interest list' }} />
      <main id="main">
        <section className="hero hero-hook">
          <div className="hero-copy">
            <p className="eyebrow">For people aged 25 to 60 and their families</p>
            <h1>Leave the noise behind. <span className="rot" id="rot"><span className="on">Wake to birdsong.</span></span></h1>
            <p className="lead">Buy your land, grow your farm and build your home, beside neighbours you know. Our first 100-acre village is coming soon.</p>
            <div className="hero-cta"><a className="btn btn-primary" href="#book">Join the interest list</a><PageLink className="btn btn-ghost" href="/eco-village">See the Eco Village</PageLink></div>
          </div>
          <HeroReel />
        </section>

        <section className="bookbar" id="book">
          <div className="wrap bk-wrap">
            <div className="bk-copy"><h2>Join the interest list</h2><p>Hear first when the location is announced. Our team will contact you, with no obligation. You can also ask about building one on your own land.</p></div>
            <LeadForm variant="book" />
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

        <section className="idea" aria-label="The Vanaprastha idea">
          <div className="wrap">
            <p className="idea-k">The Vanaprastha idea</p>
            <h2>Farming is the foundation of every community we plan.</h2>
            <p className="idea-p">Fields, forest and a lake at the centre. Around them, homes for young families and working people, a clinic and shared spaces.</p>
            <div className="hero-cta"><PageLink className="btn btn-primary" href="/concept">Read our concept</PageLink><PageLink className="btn btn-line" href="/philosophy">Our founding philosophy</PageLink></div>
          </div>
        </section>

        <section className="band band-sage" id="projects">
          <div className="wrap">
            <div className="sec-head"><h2>First project coming soon</h2><p>Join the interest list to hear first when the location is announced.</p></div>
            <FirstProject />
          </div>
        </section>

        <section className="band band-mist" id="steps">
          <div className="wrap">
            <div className="sec-head"><h2>Three steps to your farm home</h2><p>Start with the land, let the farm grow, then build your house.</p></div>
            <StepList steps={OWNER_STEPS} />
            <StudioLinks />
          </div>
        </section>

        <section className="band band-sage" id="explore">
          <div className="wrap">
            <div className="sec-head"><h2>Explore Vanaprastha</h2><p>Everything we are planning, one part at a time.</p></div>
            <PhotoCards items={HIGHLIGHTS} />
          </div>
        </section>

        <section className="band band-mist" id="startup-village">
          <Split img="startup-village" alt="Women packing food in a bright village processing centre">
            <p className="eyebrow">Women and farmers first</p>
            <h2>Agri Startup Village</h2>
            <p>A proposed food processing centre where local women and farmers turn what they grow and know into enterprises they can help own.</p>
            <p><b>50 to 60 activities</b> are planned, with more than <b>500 product ideas</b>, from cold-pressed oils to pickles and honey.</p>
            <PageLink className="btn btn-primary" href="/agri-startup-village">Explore the Agri Startup Village</PageLink>
          </Split>
        </section>

        <DayExplorer />

        <section className="band band-sage" id="journal">
          <div className="wrap">
            <div className="sec-head"><h2>From the journal</h2><p>Notes from the team on the land, the soil and the way of living.</p></div>
            <ArticleCards />
          </div>
        </section>

        <section className="band band-mist" id="paths">
          <div className="wrap">
            <div className="sec-head"><h2>Which describes you?</h2></div>
            <div className="fork">
              <PageLink href="/members" className="f-member"><Photo img="lunch" alt="" /><h3>I want to live here</h3><p>Join the interest list for a permanent home in a farming community, for you and your family.</p><span className="go">See membership</span></PageLink>
              <PageLink href="/developers" className="f-dev"><Photo img="aerial" alt="" style={{ objectPosition: '30% 50%' }} /><h3>I want to build one</h3><p>License the Vanaprastha model for your land or project, at the level of support you need.</p><span className="go">See the tiers</span></PageLink>
            </div>
          </div>
        </section>

        <section className="band band-sage" id="faq">
          <Faq title="Questions people ask" items={HOME_FAQ}><PageLink className="card-link" href="/members#faq">See all questions</PageLink></Faq>
        </section>

        <section className="band band-sage" id="join">
          <div className="wrap join">
            <div className="join-copy">
              <h2>Tell us a little. Our team will contact you.</h2>
              <p>Membership details, costs and land requirements are shared in your first conversation, based on what you are looking for. There is no obligation.</p>
              <NextSteps />
              <ul className="contact-list"><PhoneItem label="Phone: " /><li>Email: <EmailLink /></li><li>Instagram: <InstagramLink /></li></ul>
            </div>
            <LeadForm variant="both" />
          </div>
        </section>
      </main>
      <StickyCta href="#book">Join the interest list</StickyCta>
      <OrganizationData />
      <SiteFooter withLinks />
    </>
  );
}
