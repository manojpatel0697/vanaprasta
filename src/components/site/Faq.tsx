export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}
