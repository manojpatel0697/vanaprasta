'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { VERTICALS } from '@/content/home';
import { Icon } from './Icon';
import { Photo } from './Photo';

export function VerticalExplorer() {
  const [selected, setSelected] = useState(0);
  const [photo, setPhoto] = useState(0); // trails `selected` while the old photo fades out
  const fade = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(fade.current), []);

  function select(i: number) {
    setSelected(i);
    clearTimeout(fade.current);
    fade.current = setTimeout(() => setPhoto(i), 160);
  }

  const vertical = VERTICALS[selected]!;
  const image = VERTICALS[photo]!;
  return (
    <div className="vx" id="vx">
      <div className="vx-list" role="tablist" aria-label="Verticals">
        {VERTICALS.map((v, i) => (
          <button key={v.name} type="button" role="tab" aria-selected={i === selected} onClick={() => select(i)}>
            <span className="ic"><Icon name={v.icon} /></span><span>{v.name}</span>
          </button>
        ))}
      </div>
      <div className="vx-panel" aria-live="polite">
        <Photo alt="" img={image.img} style={{ objectPosition: image.position, opacity: photo === selected ? 1 : 0 }} />
        <div className="vx-body">
          <h3>{vertical.name}</h3><p>{vertical.text}</p>
          <ul>{vertical.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          {vertical.link && <Link className="vx-link" href={vertical.link.href}>{vertical.link.label}</Link>}
        </div>
      </div>
    </div>
  );
}
