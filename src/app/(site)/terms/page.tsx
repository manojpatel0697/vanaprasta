import { LegalPage } from '@/components/site/LegalPage';
import { TERMS } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: `${TERMS.title} | Vanaprastha`, description: TERMS.description, path: '/terms',
});

export default function Page() {
  return <LegalPage title={TERMS.title} sections={TERMS.sections} />;
}
