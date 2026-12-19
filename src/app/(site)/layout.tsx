import type { ReactNode } from 'react';
import { CookieConsent } from '@/components/site/CookieConsent';
import { PageEffects } from '@/components/site/PageEffects';
import { WhatsAppButton } from '@/components/site/PhoneLinks';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <>{children}<PageEffects /><WhatsAppButton /><CookieConsent /></>;
}
