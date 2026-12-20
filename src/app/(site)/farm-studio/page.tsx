import { FarmStudio } from '@/components/site/FarmStudio';
import { StudioPage } from '@/components/site/StudioPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Farm Studio | Design your own farm at Vanaprastha',
  description: 'Choose your trees, vegetables, herbs and berries, and see your own farm take shape. Every farm includes a container farm.',
  path: '/farm-studio', img: 'farm-overview',
});

export default function FarmStudioPage() {
  return (
    <StudioPage
      title="Farm Studio" lead="Choose what you want to grow, and see your own farm take shape." img="farm-overview" subject="farm"
      heading="Design your farm" intro="Every farm comes with a container farm and ten types of plants. We have suggested a mix. Change the plants to suit your family."
    >
      <FarmStudio />
    </StudioPage>
  );
}
