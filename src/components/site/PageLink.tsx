import Link from 'next/link';
import type { ComponentProps } from 'react';

/** A link to another page that loads nothing until it is used: preloading would fetch every page's large banner photo. */
export function PageLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} prefetch={false} />;
}
