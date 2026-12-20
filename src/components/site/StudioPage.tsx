import type { ReactNode } from 'react';
import type { PhotoName } from '@/lib/photos';
import { InnerPage } from './InnerPage';
import { LeadForm } from './LeadForm';
import { NextSteps } from './NextSteps';

type Props = {
  path: string;
  title: string; lead: string; img: PhotoName; position?: string;
  heading: string; intro: string;
  /** What the visitor designs here, as in "your farm". */
  subject: 'farm' | 'home'; children: ReactNode;
};

/** Frame shared by the Farm Studio and the Home Studio. */
export function StudioPage({ path, title, lead, img, position, heading, intro, subject, children }: Props) {
  return (
    <InnerPage
      path={path}
      eyebrow="Vanaprastha Eco Village" title={title} lead={lead} img={img} position={position} joinHref="#join"
      sticky={{ href: '#output', label: `See your ${subject}` }} actions={<a className="btn btn-primary" href="#design">Start designing</a>}
    >
      <section className="band band-mist" id="design">
        <div className="wrap">
          <div className="sec-head"><h2>{heading}</h2><p>{intro}</p></div>
          {children}
        </div>
      </section>
      <section className="band band-sage" id="join">
        <div className="wrap join">
          <div className="join-copy">
            <h2>Send your {subject} to our team</h2>
            <p>Your choices help us understand what people want. Sending them does not reserve a plot, and there is no obligation.</p>
            <NextSteps />
          </div>
          <LeadForm variant="member" button="Send my details" />
        </div>
      </section>
    </InnerPage>
  );
}
