import type { ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { PageLink } from './PageLink';
import { Photo } from './Photo';
import { StickyCta } from './StickyCta';
import { BreadcrumbData } from './StructuredData';
import type { PhotoName } from '@/lib/photos';

type Props = {
  /** Address of the page, for search engines. */
  path: string;
  eyebrow: string; title: string; lead: string;
  img: PhotoName; position?: string;
  /** Links to the parts of a long page, shown under the banner. */
  sections?: readonly { id: string; label: string }[];
  actions?: ReactNode; children: ReactNode;
  /** Where the page's buttons to the form lead. */
  joinHref?: string;
  /** Replaces the button at the bottom of a phone screen. */
  sticky?: { href: string; label: string };
};

/** Frame shared by the dedicated pages: header, photo banner, content and footer. */
export function InnerPage({ path, eyebrow, title, lead, img, position, sections, actions, children, joinHref = '/members#join', sticky = { href: joinHref, label: 'Join the interest list' } }: Props) {
  return (
    <>
      <SiteHeader cta={{ href: joinHref, label: 'Join the interest list' }} />
      <main id="main">
        <section className="page-hero">
          <Photo img={img} alt="" priority sizes="(max-width: 600px) 110vw, 100vw" style={{ objectPosition: position }} />
          <div className="wrap">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {actions && <div className="hero-cta">{actions}</div>}
          </div>
        </section>
        {sections && <nav className="jump" aria-label="On this page"><ul className="wrap">{sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></nav>}
        {children}
      </main>
      <StickyCta href={sticky.href}>{sticky.label}</StickyCta>
      <BreadcrumbData path={path} title={title} />
      <SiteFooter withLinks />
    </>
  );
}

export function FactBand({ facts }: { facts: readonly { value: string; label: string }[] }) {
  return (
    <section className="band band-ink stats">
      <div className="wrap"><div className="statgrid words">
        {facts.map(({ value, label }) => <div className="stat" key={value}><b>{value}</b><span>{label}</span></div>)}
      </div></div>
    </section>
  );
}

export function InfoCards({ items }: { items: readonly { title: string; text: string }[] }) {
  return <div className="personas">{items.map(({ title, text }) => <div className="persona" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>;
}

export function Split({ img, alt, flip, children }: { img: PhotoName; alt: string; flip?: boolean; children: ReactNode }) {
  return <div className={flip ? 'wrap split flip' : 'wrap split'}><div className="split-copy">{children}</div><Photo img={img} alt={alt} /></div>;
}

export function ClosingBand({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="band band-gold closing">
      <div className="wrap"><h2>{title}</h2><p>{text}</p><PageLink className="btn btn-dark" href={href}>{label}</PageLink></div>
    </section>
  );
}
