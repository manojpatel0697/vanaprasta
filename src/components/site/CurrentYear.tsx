'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => {};

/** Pages are built in advance, so the visitor's own clock corrects the year after a new year starts. */
export function CurrentYear({ built }: { built: number }) {
  return useSyncExternalStore(never, () => Math.max(built, new Date().getFullYear()), () => built);
}
