'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { JOIN_LINKS, NAV_LINKS } from '@/content/site';
import { Brand } from './Brand';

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

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav${lite ? ' lite' : ''}${stuck ? ' stuck' : ''}`}>
        <div className="wrap">
          <Brand />
          <nav aria-label="Main">
            <ul className={open ? 'open' : undefined} onClick={() => setOpen(false)}>
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}><Link href={href} aria-current={href === pathname || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'page' : undefined}>{label}</Link></li>
              ))}
              {/* The header button is hidden on small screens, so the menu offers these instead. */}
              {JOIN_LINKS.map(({ href, label }) => <li key={href} className="menu-only"><Link href={href}>{label}</Link></li>)}
            </ul>
          </nav>
          <Link href={cta.href} className="btn btn-primary">{cta.label}</Link>
          <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
        </div>
      </header>
    </>
  );
}
