import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Photo } from '@/components/site/Photo';

export const metadata: Metadata = { title: 'Page not found | Vanaprastha' };

export default function NotFound() {
  return (
    <>
      <SiteHeader lite cta={{ href: '/', label: 'Back to home' }} />
      <main id="main">
        <section className="done">
          <div className="bg"><Photo img="pond.jpg" alt="" /></div>
          <div className="box">
            <h1>We could not find that page.</h1>
            <p>It may have moved. The home page is a good place to start again.</p>
            <div className="hero-cta" style={{ justifyContent: 'center' }}><Link className="btn btn-primary" href="/">Back to home</Link></div>
          </div>
        </section>
      </main>
    </>
  );
}
