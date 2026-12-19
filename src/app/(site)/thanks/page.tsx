import type { Metadata } from 'next';
import Link from 'next/link';
import { EmailLink } from '@/components/site/EmailLink';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Photo } from '@/components/site/Photo';

export const metadata: Metadata = {
  title: 'Thank you | Vanaprastha',
  description: 'We have your details and our team will be in touch.',
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <>
      <SiteHeader lite cta={{ href: '/', label: 'Back to home' }} />
      <main id="main">
        <section className="done">
          <div className="bg"><Photo img="couple.jpg" alt="" style={{ objectPosition: '50% 35%' }} /></div>
          <div className="box">
            <div className="tick"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21l8 8 14-17" /></svg></div>
            <h1>Thank you. We have your details.</h1>
            <p>Our team will contact you soon. Costs, locations and next steps are shared in that first conversation.</p>
            <div className="hero-cta" style={{ justifyContent: 'center' }}>
              <EmailLink className="btn btn-primary">Email the team</EmailLink>
              <Link className="btn btn-ghost" href="/">Back to home</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
