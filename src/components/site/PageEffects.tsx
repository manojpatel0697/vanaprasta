'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { rememberCampaign } from '@/lib/campaign';
import { prefersReducedMotion } from './reduced-motion';

const REVEALED = '.sec-head,.prin,.post,.persona,.tier,.node,.step,.proj,.fork a,.mosaic figure,.vx,.faq details';

/** Behaviour shared by every public page: ad source, scroll progress bar, gentle reveal on scroll. */
export function PageEffects() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => rememberCampaign(window.location.search), []);

  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.width = `${height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0}%`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('in');
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>(REVEALED).forEach((el, i) => {
      el.classList.add('rv');
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return <div className="progress" ref={bar} />;
}
