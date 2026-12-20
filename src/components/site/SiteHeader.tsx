'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { JOIN_LINKS, NAV_LINKS, PROJECT_PAGES } from '@/content/site';
import { Brand } from './Brand';
import { PageLink } from './PageLink';

type Props = { cta: { href: string; label: string }; lite?: boolean };

export function SiteHeader({ cta, lite }: Props) {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  // The header becomes a solid bar once the hero has scrolled away.
  useEffect(() => {
    const update = () => {
      const hero = document.querySelector<HTMLElement>('.hero, .page-hero');
      setStuck(window.scrollY > (hero ? Math.max(90, hero.offsetHeight - 80) : 90));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  const isHere = (href: string) =>
    href === pathname || (href !== '/' && pathname.startsWith(`${href}/`)) || (href === '/projects' && PROJECT_PAGES.includes(pathname));

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav${lite ? ' lite' : ''}${stuck ? ' stuck' : ''}`}>
        <div className="wrap">
          <Brand />
          <nav aria-label="Main">
            <ul className={open ? 'open' : undefined} onClick={() => setOpen(false)}>
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}><PageLink href={href} aria-current={isHere(href) ? 'page' : undefined}>{label}</PageLink></li>
              ))}
              {/* The header button is hidden on small screens, so the menu offers these instead. */}
              {JOIN_LINKS.map(({ href, label }) => <li key={href} className="menu-only"><PageLink href={href}>{label}</PageLink></li>)}
            </ul>
          </nav>
          <PageLink href={cta.href} className="btn btn-primary">{cta.label}</PageLink>
          <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
        </div>
      </header>
    </>
  );
}
