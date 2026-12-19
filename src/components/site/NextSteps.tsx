import { AFTER_JOINING } from '@/content/members';

/** Beside a form: what happens once the visitor sends it. */
export function NextSteps() {
  return (
    <div className="next-steps">
      <h3>What happens next</h3>
      <ol>{AFTER_JOINING.map(({ title, text }) => <li key={title}><b>{title}</b><span>{text}</span></li>)}</ol>
    </div>
  );
}
