import { CONTACT_EMAIL } from '@/content/site';

export function EmailLink({ className, children = CONTACT_EMAIL }: { className?: string; children?: string }) {
  return <a className={className} href={`mailto:${CONTACT_EMAIL}`}>{children}</a>;
}
