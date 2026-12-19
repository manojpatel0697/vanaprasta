import { INSTAGRAM } from '@/content/site';

export function InstagramLink({ className }: { className?: string }) {
  return (
    <a className={className ?? 'insta'} href={INSTAGRAM.url} target="_blank" rel="noopener" aria-label={`${INSTAGRAM.handle} on Instagram`}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </svg>
      {INSTAGRAM.handle}
    </a>
  );
}
