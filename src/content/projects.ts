import type { PhotoCard } from '@/components/site/PhotoCards';

export const ALSO_PLANNED: PhotoCard[] = [
  { img: 'startup-village', alt: 'Women packing food in a bright village processing centre', position: '85% 40%', title: 'Agri Startup Village', text: 'A food processing centre where local women and farmers can build enterprises.', link: { href: '/agri-startup-village', label: 'See the Startup Village' } },
  { img: 'resort-lake', alt: 'A tiled pavilion on a deck beside a quiet lake', title: 'Prakriti Resort', text: 'A nature retreat by the lake, for food, farm and family time.', link: { href: '/resort', label: 'See Prakriti Resort' } },
  { img: 'clinic-village', alt: 'A doctor talking with a young family on a veranda', position: '82% 35%', title: 'Namma Clinic', text: 'A small rural clinic for the community and the villages around it.', link: { href: '/clinic', label: 'See Namma Clinic' } },
];
