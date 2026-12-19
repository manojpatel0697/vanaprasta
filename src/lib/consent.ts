import { PREVIEW } from '@/content/site';

const KEY = 'vp_cookie_choice';

/** Whether to show the cookie choice. The preview shows it for approval, although it loads nothing. */
export const asksForCookies = () => Boolean(PIXEL_ID || ANALYTICS_ID || PREVIEW);

/** Each is undefined until a real id is configured. Without any there is nothing to ask permission for. */
const valid = (id: string | undefined, pattern: RegExp) => (id && pattern.test(id) ? id : undefined);
export const PIXEL_ID = valid(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d+$/);
export const ANALYTICS_ID = valid(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]+$/);

type CookieChoice = 'accepted' | 'rejected';

let unsaved: CookieChoice | null = null; // used when the browser blocks storage
let reopened = false;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function cookieChoice(): CookieChoice | null {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === 'accepted' || saved === 'rejected' ? saved : unsaved;
  } catch {
    return unsaved;
  }
}

export const isReopened = () => reopened;

export function reopenCookieChoice() {
  reopened = true;
  changed();
}

export function chooseCookies(choice: CookieChoice) {
  const withdrawn = choice === 'rejected' && cookieChoice() === 'accepted';
  unsaved = choice;
  reopened = false;
  try { localStorage.setItem(KEY, choice); } catch { /* asked again on the next visit */ }
  if (withdrawn) {
    removeTrackingCookies();
    window.location.reload(); // the only way to unload a script that is already running
  }
  changed();
}

function removeTrackingCookies() {
  const names = document.cookie.split('; ').map((c) => c.split('=')[0]!).filter((name) => /^_(fb[pc]|ga)/.test(name));
  const parts = window.location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const name of names) for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
}
