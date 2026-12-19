'use client';

import { useEffect, useState } from 'react';

/** Mobile button fixed to the bottom of the ad pages. It steps aside while the form is on screen. */
export function StickyCta({ children }: { children: string }) {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById('join');
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(Boolean(entry?.isIntersecting)), { threshold: 0.15 });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return <div className={formVisible ? 'sticky-cta off' : 'sticky-cta'}><a className="btn btn-primary" href="#join">{children}</a></div>;
}
