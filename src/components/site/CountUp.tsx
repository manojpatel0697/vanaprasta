'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './reduced-motion';

const DURATION = 1100;

/** Counts up the first time it scrolls into view. The server renders the final number. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(to);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return setShown(0);
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, now - start) / DURATION);
        setShown(Math.round(to * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);

  return <b ref={ref}>{shown}</b>;
}
