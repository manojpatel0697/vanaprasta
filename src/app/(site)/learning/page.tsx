import { ClosingBand, InfoCards, InnerPage, Split } from '@/components/site/InnerPage';
import { PageLink } from '@/components/site/PageLink';
import { StepList } from '@/components/site/StepList';
import { BRING_THE_FARM, CROP_CYCLE, LEARNING_SECTIONS } from '@/content/learning';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Learning Beyond Classrooms | Vanaprastha',
  description: 'A proposed programme where farmers lead visits for government schools, children follow a crop through repeat cycles, and the farm comes to the school.',
  path: '/learning', img: 'farmer-training',
});

export default function LearningPage() {
  return (
    <InnerPage
      path="/learning"
      eyebrow="Proposed, at the planning stage" title="Learning Beyond Classrooms"
      lead="Children would learn about food, soil and the sky from local farmers, on the farm and at their own school."
      img="farmer-training" position="50% 35%" sections={LEARNING_SECTIONS}
      actions={<PageLink className="btn btn-primary" href="/contact#join">Talk to us about your school</PageLink>}
    >
      <section className="band band-mist" id="crop-cycles">
        <div className="wrap">
          <div className="sec-head"><h2>More than one visit</h2><p>One trip shows a child a farm. Coming back through the season shows how food really grows.</p></div>
          <StepList steps={CROP_CYCLE} />
        </div>
      </section>
      <section className="band band-sage" id="school-visits">
        <Split flip img="berry-harvest" alt="Children picking raspberries on a farm">
          <h2>Farmer-led visits for government schools</h2>
          <p>Local farmers would lead the visits, because they know the crops best. We plan to train them as hosts, so that it can be another way for them to earn.</p>
          <p>The programme is meant for government schools first. Other schools, families and residents could take part too.</p>
        </Split>
      </section>
      <section className="band band-mist" id="farm-to-school">
        <Split img="farm-to-school" alt="A farmer showing seedlings and vegetables to children in a classroom">
          <h2>Bring the farm to the school</h2>
          <p>Not every class can travel. So the farmer, the seeds and the seedlings would go to the children.</p>
        </Split>
        <div className="wrap below"><InfoCards items={BRING_THE_FARM} /></div>
      </section>
      <section className="band band-sage" id="observatory">
        <Split flip img="sky-gallery" alt="A guide pointing out stars to families beside telescopes on a lakeside terrace">
          <h2>An observatory with four telescopes</h2>
          <p>A lakeside observatory is proposed, with four telescopes and a roof that slides open. A guide would help children find a star on the map before they look for it in the sky.</p>
          <PageLink className="btn btn-line" href="/eco-village#sky-gallery">See the observatory</PageLink>
        </Split>
      </section>
      <section className="band band-mist" id="camps">
        <div className="wrap">
          <div className="sec-head"><h2>School tent camps</h2><p>Overnight camps are proposed for school groups, with farm work in the morning and stargazing at night.</p></div>
          <p className="by">School camps would be kept separate from any tents for guests of Prakriti Resort. Safety, staffing and permissions will be settled before any camp is offered.</p>
        </div>
      </section>
      <ClosingBand title="Do you teach, or run a school?" text="Tell us what your students would find useful. The programme is still being planned." href="/contact#join" label="Get in touch" />
    </InnerPage>
  );
}
