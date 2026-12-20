'use client';

import { useEffect, useState } from 'react';
import { PageLink } from './PageLink';

/** Places that already offer the form or a button to it. */
const OFFERS = '.hero-copy, .page-hero, #join, #output, #book, .closing, #last, footer';

/** Button fixed to the bottom of a phone screen. It steps aside wherever the page already offers the same thing. */
export function StickyCta({ children, href = '#join' }: { children: string; href?: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      }
      setShown(visible.size === 0);
    }, { rootMargin: '-8% 0px' });
    document.querySelectorAll(OFFERS).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div className={shown ? 'sticky-cta' : 'sticky-cta off'}><PageLink className="btn btn-primary" href={href}>{children}</PageLink></div>;
}
