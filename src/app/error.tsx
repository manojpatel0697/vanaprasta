'use client';

import { SiteHeader } from '@/components/site/SiteHeader';

/** Shown if a page breaks while someone is using it. */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <>
      <SiteHeader lite cta={{ href: '/', label: 'Back to home' }} />
      <main id="main">
        <section className="done">
          <div className="box">
            <h1>Something went wrong on this page.</h1>
            <p>Please try again. If it keeps happening, go back to the home page.</p>
            <div className="hero-cta" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => retry()}>Try again</button>
              {/* A full page load, so nothing of the broken page is left. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="btn btn-ghost" href="/">Back to home</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
