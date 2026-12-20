import { HomeStudio } from '@/components/site/HomeStudio';
import { StudioPage } from '@/components/site/StudioPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Home Studio | Design your own home at Vanaprastha',
  description: 'Choose a terracotta, rammed earth or mud house, then its walls, floors and rooms, and see your home come together.',
  path: '/home-studio', img: 'home-rammed-earth',
});

export default function HomeStudioPage() {
  return (
    <StudioPage
      title="Home Studio" lead="Choose a house made from natural materials, and make it your own." img="home-rammed-earth" position="50% 40%" subject="home"
      heading="Design your home" intro="Start with the house, then choose its walls, floors and rooms. These are ideas to start from, not fixed packages."
    >
      <HomeStudio />
    </StudioPage>
  );
}
