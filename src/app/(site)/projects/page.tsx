import { FirstProject } from '@/components/site/FirstProject';
import { ClosingBand, InnerPage } from '@/components/site/InnerPage';
import { PhotoCards } from '@/components/site/PhotoCards';
import { ALSO_PLANNED } from '@/content/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Our Projects | Vanaprastha',
  description: 'Vanaprastha Eco Village, planned on about 250 acres, is our first project. See the village, and the startup village, resort and clinic proposed with it.',
  path: '/projects', img: 'eco-village',
});

export default function ProjectsPage() {
  return (
    <InnerPage
      path="/projects"
      eyebrow="At the planning stage" title="Our Projects"
      lead="The first Vanaprastha village, and what we propose to build with it."
      img="terraces" position="50% 40%" actions={<a className="btn btn-primary" href="#eco-village">See our first project</a>}
    >
      <section className="band band-mist" id="eco-village">
        <div className="wrap">
          <div className="sec-head"><h2>Vanaprastha Eco Village</h2><p>A village planned around a lake, with miniature farms, compact homes and neighbours you know.</p></div>
          <FirstProject />
        </div>
      </section>
      <section className="band band-sage" id="also-planned">
        <div className="wrap">
          <div className="sec-head"><h2>Also proposed at Vanaprastha</h2><p>Each one is at the planning stage, and the pictures are concepts.</p></div>
          <PhotoCards items={ALSO_PLANNED} />
        </div>
      </section>
      <ClosingBand title="Have land of your own?" text="Developers and landowners can bring the Vanaprastha model to their land." href="/developers" label="See how it works" />
    </InnerPage>
  );
}
