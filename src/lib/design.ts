import { useSyncExternalStore } from 'react';
import type { HomeDesign, PlotId } from '@/content/studio';

/** What the visitor has designed in the two studios, which share one plot. Empty until they choose something. */
type Design = { plot?: PlotId; plants?: readonly string[]; home?: HomeDesign };

const KEY = 'vp_design';
const NOTHING: Design = {};
const listeners = new Set<() => void>();
let current: Design | undefined;

function read(): Design {
  if (current) return current;
  try {
    current = JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as Design;
  } catch {
    current = NOTHING;
  }
  return current;
}

/** Keeps the choices for the visit, so they stay while the visitor moves between pages. */
export function saveDesign(change: Design) {
  current = { ...read(), ...change };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(current));
  } catch { /* storage is blocked: the choices last until the page is reloaded */ }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export const useDesign = () => useSyncExternalStore(subscribe, read, () => NOTHING);
