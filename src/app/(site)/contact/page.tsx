import Link from 'next/link';
import { EmailLink } from '@/components/site/EmailLink';
import { InnerPage } from '@/components/site/InnerPage';
import { InstagramLink } from '@/components/site/InstagramLink';
import { LeadForm } from '@/components/site/LeadForm';
import { NextSteps } from '@/components/site/NextSteps';
import { Photo } from '@/components/site/Photo';
import { pageMetadata } from '@/lib/metadata';
import { PhoneItem } from '@/components/site/PhoneLinks';

export const metadata = pageMetadata({
  title: 'Contact | Vanaprastha',
  description: 'Talk to the Vanaprastha team about membership, or about bringing the model to your land.',
  path: '/contact', img: 'trail',
});

export default function ContactPage() {
  return (
    <InnerPage
      path="/contact"
      eyebrow="Contact" title="Talk to our team" lead="Whether you would like to live in a community or build one, we would love to hear from you."
      img="trail" position="78% 20%" joinHref="#join"
      actions={<a className="btn btn-primary" href="#join">Leave your details</a>}
    >
      <section className="band band-sage" id="join">
        <div className="wrap join">
          <div className="join-copy">
            <h2>Leave your details. We will contact you.</h2>
            <p>The project is at the planning stage. We will tell you what is confirmed so far, and there is no obligation.</p>
            <NextSteps />
            <ul className="contact-list"><PhoneItem label="Phone: " /><li>Email: <EmailLink /></li><li>Instagram: <InstagramLink /></li></ul>
          </div>
          <LeadForm variant="both" />
        </div>
      </section>
      <section className="band band-mist">
        <div className="wrap">
          <div className="sec-head"><h2>Read more first</h2></div>
          <div className="fork">
            <Link href="/members" className="f-member"><Photo img="lunch" alt="" /><h3>I want to live here</h3><p>What membership offers, who it is for, and answers to common questions.</p><span className="go">See membership</span></Link>
            <Link href="/developers" className="f-dev"><Photo img="aerial" alt="" style={{ objectPosition: '30% 50%' }} /><h3>I want to build one</h3><p>The three levels of support for developers and landowners.</p><span className="go">See the tiers</span></Link>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
