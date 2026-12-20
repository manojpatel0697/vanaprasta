import { ClosingBand, FactBand, InfoCards, InnerPage } from '@/components/site/InnerPage';
import { Photo } from '@/components/site/Photo';
import { PhotoCards } from '@/components/site/PhotoCards';
import { StepList } from '@/components/site/StepList';
import { ACTIVITIES, CONNECTIONS, CROP_STEPS, MAKING, STAKE, STARTUP_FACTS, STARTUP_SECTIONS, TRIBUTES } from '@/content/startup-village';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Agri Startup Village | Vanaprastha',
  description: 'A proposed food processing centre where local women and farmers turn what they grow and know into enterprises they can help own. 50 to 60 activities are planned.',
  path: '/agri-startup-village', img: 'startup-village',
});

export default function StartupVillagePage() {
  return (
    <InnerPage
      path="/agri-startup-village"
      eyebrow="Proposed, at the planning stage" title="Agri Startup Village"
      lead="Helping local women and farmers turn what they grow and know into enterprises they can help own."
      img="startup-village" position="88% 40%" sections={STARTUP_SECTIONS}
      actions={<><a className="btn btn-primary" href="#activities">See the activities</a><a className="btn btn-ghost" href="#stake">How it works</a></>}
    >
      <FactBand facts={STARTUP_FACTS} />

      <section className="band band-mist" id="stake">
        <div className="wrap">
          <div className="sec-head"><h2>From earning a wage to owning a stake</h2><p>The Community Food Processing Centre is planned to start with a local women’s group and work towards a women-led cooperative.</p></div>
          <InfoCards items={STAKE} />
        </div>
      </section>

      <section className="band band-sage" id="connections">
        <div className="wrap">
          <div className="sec-head"><h2>Part of one village</h2><p>The cooperative would work with the café, the weekly market and the biochar pilot.</p></div>
          <InfoCards items={CONNECTIONS} />
          <p className="by">These are proposals. No income or return is promised.</p>
        </div>
      </section>

      <section className="band band-mist" id="crop">
        <div className="wrap">
          <div className="sec-head"><h2>One crop, different livelihoods</h2><p>An example of how one harvest can support several people, whose work you can see.</p></div>
          <StepList steps={CROP_STEPS} />
        </div>
      </section>

      <section className="band band-sage" id="activities">
        <div className="wrap">
          <div className="sec-head"><h2>50 to 60 activities, 500+ product ideas</h2><p>These are 60 possible lines in ten groups. They will be shortlisted and tested in small batches before launch.</p></div>
          <div className="activities">
            {ACTIVITIES.map(({ img, title, lines }) => (
              <article className="activity" key={title}>
                <Photo img={img} alt="" sizes="150px" />
                <div><h3>{title}</h3><ul>{lines.map((line) => <li key={line}>{line}</li>)}</ul></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-mist" id="making">
        <div className="wrap">
          <div className="sec-head"><h2>How it is made</h2><p>Traditional methods and modern equipment, side by side.</p></div>
          <PhotoCards items={MAKING} />
          <p className="by">This is a proposed model, not an operating or registered cooperative. Membership, ownership and sharing terms are still to be agreed, and no income or return is promised.</p>
        </div>
      </section>
      <section className="band band-sage" id="tributes">
        <div className="wrap">
          <div className="sec-head"><h2>Inspired by three great lives</h2><p>Two tributes and one dedication, and what each of them inspires us to do.</p></div>
          <div className="tributes">
            {TRIBUTES.map(({ img, alt, kind, name, text, credit, licence }) => (
              <article className="tribute" key={name}>
                <Photo img={img} alt={alt} sizes="132px" />
                <div><p className="kind">{kind}</p><h3>{name}</h3></div>
                <p>{text}</p>
                <p className="credit">Photo: <a href={credit.href}>{credit.label}</a>, {licence.href ? <a href={licence.href}>{licence.label}</a> : licence.label}</p>
              </article>
            ))}
          </div>
          <p className="by">These tributes express our inspiration. They do not imply endorsement, affiliation or participation.</p>
        </div>
      </section>
      <ClosingBand title="Grow it, make it or teach it with us" text="We would like to hear from growers, women’s groups, food makers and partners." href="/contact#join" label="Get in touch" />
    </InnerPage>
  );
}
