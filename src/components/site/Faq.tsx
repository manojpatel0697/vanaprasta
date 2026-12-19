import type { ReactNode } from 'react';

type Props = { title: string; items: readonly { q: string; a: string }[]; children?: ReactNode };

export function Faq({ title, items, children }: Props) {
  return (
    <div className="wrap faq-grid">
      <div className="sec-head"><h2>{title}</h2></div>
      <div className="faq">
        {items.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
      {children && <div className="faq-more">{children}</div>}
    </div>
  );
}
