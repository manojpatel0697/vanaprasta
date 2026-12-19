import { Fragment } from 'react';
import { LEGAL_UPDATED, type LegalSection } from '@/content/legal';
import { CONTACT_EMAIL } from '@/content/site';
import { EmailLink } from './EmailLink';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** Makes our email address in a text clickable. */
const withLinks = (text: string) => text.split(CONTACT_EMAIL).map((part, i) => <Fragment key={i}>{i > 0 && <EmailLink />}{part}</Fragment>);

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <>
      <SiteHeader cta={{ href: '/members', label: 'Join the interest list' }} />
      <main id="main">
        <div className="wrap"><article className="article legal">
          <h1>{title}</h1>
          <p className="meta">Last updated: {LEGAL_UPDATED}</p>
          {sections.map(({ title: heading, paragraphs, list }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs?.map((p) => <p key={p}>{withLinks(p)}</p>)}
              {list && <ul>{list.map((item) => <li key={item}>{withLinks(item)}</li>)}</ul>}
            </section>
          ))}
        </article></div>
      </main>
      <SiteFooter withLinks />
    </>
  );
}
