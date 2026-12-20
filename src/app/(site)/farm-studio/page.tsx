import { FarmStudio } from '@/components/site/FarmStudio';
import { StudioPage } from '@/components/site/StudioPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Farm Studio | Design your own farm at Vanaprastha',
  description: 'Choose a plot size, then your trees, vegetables, herbs and berries, and see a farm take shape around its GrowBox.',
  path: '/farm-studio', img: 'farm-overview',
});

export default function FarmStudioPage() {
  return (
    <StudioPage
      path="/farm-studio"
      title="Farm Studio" lead="Choose a plot and what you would grow on it, and see a farm take shape." img="farm-overview" subject="farm"
      heading="Design your farm" intro="Start with the plot size, which decides the GrowBox. Then choose from ten growing categories. We have suggested a mix to begin with."
    >
      <FarmStudio />
    </StudioPage>
  );
}
