import { LegalPage } from '@/components/site/LegalPage';
import { PRIVACY } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: `${PRIVACY.title} | Vanaprastha`, description: PRIVACY.description, path: '/privacy',
});

export default function Page() {
  return <LegalPage title={PRIVACY.title} sections={PRIVACY.sections} />;
}
