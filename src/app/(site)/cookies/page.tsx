import { LegalPage } from '@/components/site/LegalPage';
import { COOKIES } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: `${COOKIES.title} | Vanaprastha`, description: COOKIES.description, path: '/cookies',
});

export default function Page() {
  return <LegalPage title={COOKIES.title} sections={COOKIES.sections} />;
}
