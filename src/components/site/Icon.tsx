import type { ReactNode } from 'react';

const ICONS = {
  agriculture: <><path d="M18 33V15" /><path d="M18 20C10 20 7 14 7 6c8 0 11 6 11 14Z" /><path d="M18 24c7 0 10-5 10-11-7 0-10 5-10 11Z" /></>,
  growing: <><path d="M6 30h24" /><path d="M10 30V20h6v10M20 30V14h6v16" /><path d="M13 20v-5M23 14V8" /></>,
  water: <><path d="M18 4c-5 7-9 11-9 17a9 9 0 0 0 18 0c0-6-4-10-9-17Z" /><path d="M13 22a5 5 0 0 0 5 5" /></>,
  adventure: <><path d="M6 20c4-8 20-8 24 0" /><path d="M4 28h28" /><path d="M12 28c0-4 3-6 6-6s6 2 6 6" /></>,
  community: <><circle cx="12" cy="13" r="4" /><circle cx="25" cy="14" r="3.5" /><path d="M4 30c0-6 4-9 8-9s8 3 8 9" /><path d="M21 22c4-1 9 1 9 8" /></>,
  resort: <><path d="M5 30V16l13-9 13 9v14" /><path d="M14 30V21h8v9" /></>,
  clinic: <><rect x="6" y="6" width="24" height="24" rx="4" /><path d="M18 12v12M12 18h12" /></>,
  experiences: <><path d="M7 30 18 8l11 22Z" /><path d="M13 22h10" /></>,
  sun: <><circle cx="18" cy="18" r="6" /><path d="M18 4v4M18 28v4M4 18h4M28 18h4M8 8l3 3M25 25l3 3M28 8l-3 3M11 25l-3 3" /></>,
  enterprise: <><path d="M6 15h24l-2-8H8l-2 8Z" /><path d="M8 15v15h20V15" /><path d="M15 30v-8h6v8" /></>,
  culture: <><path d="M14 27V9l14-3v18" /><circle cx="10.5" cy="27" r="3.5" /><circle cx="24.5" cy="24" r="3.5" /></>,
  drop: <path d="M18 5c-5 7-9 11-9 16a9 9 0 0 0 18 0c0-5-4-9-9-16Z" />,
  sprout: <><path d="M16 29V13" /><path d="M16 17C9 17 6 12 6 5c7 0 10 5 10 12Z" /><path d="M16 21c6 0 9-4 9-10-6 0-9 4-9 10Z" /></>,
  plusCircle: <><circle cx="18" cy="18" r="11" /><path d="M12 18h12M18 12v12" /></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 36 36" aria-hidden="true">{ICONS[name]}</svg>;
}
