'use client';

import { useEffect, useState } from 'react';
import { REEL } from '@/content/home';
import { Photo } from './Photo';
import { prefersReducedMotion } from './reduced-motion';

export function HeroReel() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false); // the other slides wait, so the first one appears sooner
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const start = () => { setLoaded(true); setPlaying(!prefersReducedMotion()); };
    if (document.readyState === 'complete') {
      const timer = setTimeout(start);
      return () => clearTimeout(timer);
    }
    window.addEventListener('load', start);
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setCurrent((n) => (n + 1) % REEL.length), 4800);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="hero-art reel" id="reel">
      {REEL.slice(0, loaded ? REEL.length : 1).map((slide, i) => (
        <Photo
          key={slide.img} img={slide.img} alt={slide.alt} priority={i === 0} sizes="(max-width: 600px) 180vw, 130vw"
          className={i === current ? 'slide on' : 'slide'} style={{ objectPosition: slide.position }}
        />
      ))}
    </div>
  );
}
