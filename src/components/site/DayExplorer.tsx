'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { DAY_STOPS } from '@/content/site';
import { prefersReducedMotion } from './reduced-motion';
import { Photo } from './Photo';

/** "A day in the community": plays by itself while on screen, until the visitor picks a time. */
export function DayExplorer() {
  const [current, setCurrent] = useState(2); // not the photo that opens the home page
  const [picked, setPicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.5 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || picked || hovered || prefersReducedMotion()) return;
    const timer = setInterval(() => setCurrent((n) => (n + 1) % DAY_STOPS.length), 5200);
    return () => clearInterval(timer);
  }, [visible, picked, hovered]);

  function pick(i: number) {
    setPicked(true);
    setCurrent(i);
  }

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (current + step + DAY_STOPS.length) % DAY_STOPS.length;
    pick(next);
    tabs.current[next]?.focus();
  }

  const stop = DAY_STOPS[current]!;
  return (
    <section className="band band-ink" id="day">
      <div className="wrap">
        <div className="sec-head"><h2>A day in the community</h2><p>Pick a time to see how the day could unfold.</p></div>
        <div className="sunbox">
          <div className="stage" id="stage" ref={stage} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
            {DAY_STOPS.map((s, i) => (
              <Photo key={s.time} className={i === current ? 'sky on' : 'sky'} data-i={i} img={s.img} alt={s.alt} style={{ objectPosition: s.position }} />
            ))}
            <div className="stage-time" id="stagetime" aria-hidden="true">{stop.time}</div>
          </div>
          <div className="times" role="tablist" aria-label="Time of day" onKeyDown={onKeyDown}>
            {DAY_STOPS.map((s, i) => (
              <button
                key={s.time} type="button" role="tab" aria-selected={i === current} tabIndex={i === current ? 0 : -1}
                ref={(el) => { tabs.current[i] = el; }} onClick={() => pick(i)}
              >{s.time}</button>
            ))}
          </div>
          <div className="daycard" id="daycard" aria-live="polite"><h3>{stop.title}</h3><p>{stop.text}</p></div>
          <p className="fineprint">Illustrative images of the daily rhythm we are designing for.</p>
        </div>
      </div>
    </section>
  );
}
