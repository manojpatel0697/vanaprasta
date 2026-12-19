import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { Photo } from './Photo';
import type { PhotoName } from '@/lib/photos';

type Props = {
  eyebrow: string; title: string; lead: string;
  img: PhotoName; position?: string;
  actions?: ReactNode; children: ReactNode;
};

/** Frame shared by the dedicated pages: header, photo banner, content and footer. */
export function InnerPage({ eyebrow, title, lead, img, position, actions, children }: Props) {
  return (
    <>
      <SiteHeader cta={{ href: '/members', label: 'Apply for membership' }} />
      <main id="main">
        <section className="page-hero">
          <Photo img={img} alt="" priority sizes="(max-width: 600px) 140vw, 100vw" style={{ objectPosition: position }} />
          <div className="wrap">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {actions && <div className="hero-cta">{actions}</div>}
          </div>
        </section>
        {children}
      </main>
      <SiteFooter withLinks />
    </>
  );
}

export function FactBand({ facts }: { facts: readonly { value: string; label: string; color: string }[] }) {
  return (
    <section className="band band-ink stats">
      <div className="wrap"><div className="statgrid words">
        {facts.map(({ value, label, color }) => <div className="stat" key={value} style={{ '--c': color } as CSSProperties}><b>{value}</b><span>{label}</span></div>)}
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
      <div className="wrap"><h2>{title}</h2><p>{text}</p><Link className="btn btn-dark" href={href}>{label}</Link></div>
    </section>
  );
}
