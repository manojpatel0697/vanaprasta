import type { PhotoCard } from '@/components/site/PhotoCards';
import type { PhotoName } from '@/lib/photos';

export const VILLAGE_SECTIONS = [
  { id: 'plan', label: 'The plan' },
  { id: 'map', label: 'Bird’s-eye plan' },
  { id: 'steps', label: 'Three steps' },
  { id: 'farms', label: 'Your farm' },
  { id: 'homes', label: 'Your home' },
  { id: 'tours', label: 'Concept tours' },
  { id: 'neighbourhoods', label: 'Neighbourhoods' },
  { id: 'trail', label: 'Discovery Trail' },
  { id: 'square', label: 'Village square' },
  { id: 'sky-gallery', label: 'Observatory' },
  { id: 'fireflies', label: 'Enchanted Forest' },
  { id: 'work', label: 'Work from the farm' },
] as const;

export const VILLAGE_FACTS = [
  { value: '250 acres', label: 'approximately, in the working plan' },
  { value: 'One lake', label: 'at the heart of the village' },
  { value: '4 sizes', label: 'of plot, from 5.5 guntas to one acre' },
  { value: 'Doddenahalli', label: 'Tumakuru, Karnataka' },
] as const;

export const OWNER_STEPS = [
  { title: 'Start with the land', text: 'Four plot sizes are in the working plan. Sizes and terms will be confirmed once approvals are in place.' },
  { title: 'Shape your farm', text: 'Plan what to grow around your plot, your GrowBox and the time you want to give it.' },
  { title: 'Plan your home', text: 'Design a compact home around the farm, subject to the approvals for your plot.' },
] as const;

export const FARMS: PhotoCard[] = [
  { img: 'farm-garden', alt: 'Fruit trees and a kitchen garden in front of a tiled farmhouse', title: 'Fruit trees and a kitchen garden', text: 'Daily greens, herbs and vegetables close to the veranda, with shade and fruit trees beyond.' },
  { img: 'farm-container', alt: 'A dark green container farm with solar panels on its roof', title: 'The GrowBox', text: 'Planned for every farm: a growing room in a container, with a roof designed for solar panels.' },
  { img: 'farm-hydroponics', alt: 'Tomatoes, yellow peppers and lettuce growing indoors', title: 'Hydroponics', text: 'Tomatoes, peppers and lettuce, grown in water and not in soil.' },
  { img: 'farm-aquaponics', alt: 'A fish tank beneath shelves of leafy greens', title: 'Aquaponics', text: 'Fish and leafy greens in one system, where each helps the other.' },
  { img: 'farm-microgreens', alt: 'A grower tending trays of microgreens on lit shelves', title: 'Microgreens, grown in tiers', text: 'Quick crops on lit shelves, for a lot of growing in very little space.' },
  { img: 'farm-overview', alt: 'A farm plot from above, with a path, crop beds and a GrowBox', title: 'All on one plot', text: 'A path links the house, the beds, the orchard and the growing room.' },
];

export const FARM_HELP = [
  { title: 'Plan it with us', text: 'Decide what to grow with our team, to suit your soil, your water and how much time you want to spend farming.' },
  { title: 'Plant it your way', text: 'We plan to offer planting by our team, or expert advice through the year if you would like to plant it yourself.' },
  { title: 'Watch it from anywhere', text: 'App-connected drip irrigation and solar-powered cameras are proposed, so you can check on your plot from your phone.' },
] as const;

export const HOMES: PhotoCard[] = [
  { img: 'home-villa', alt: 'A single-storey villa with a red tiled roof and solar panels', title: 'Terracotta and lime', text: 'A red terracotta roof with solar panels, and hand-finished lime walls.' },
  { img: 'home-veranda', alt: 'A shaded veranda with cane chairs and a carved screen', title: 'The shaded veranda', text: 'Cane seating, a jaali screen and a red oxide floor.' },
  { img: 'home-living', alt: 'A living room opening through to a dining room and garden', title: 'The living room', text: 'A high timber ceiling and a clear view through to the garden.' },
  { img: 'home-kitchen', alt: 'A timber kitchen with a window onto greenery', title: 'Kitchen and dining', text: 'Cook what you picked that morning.' },
  { img: 'home-library', alt: 'A desk with a laptop beneath a window, beside bookshelves', title: 'Library and workstation', text: 'A quiet desk for the working day, facing the mango tree.' },
  { img: 'home-bath', alt: 'A copper soaking tub beneath a garden window', title: 'The garden bath', text: 'A copper soaking tub and a glass steam shower, if you want them.' },
];

export const VIDEO_TOURS: { file: string; cover: PhotoName; title: string; text: string }[] = [
  { file: 'tour-farm-and-villa', cover: 'home-villa', title: 'Farm and villa', text: 'Through the orchard and into a two-bedroom villa. 41 seconds.' },
  { file: 'tour-connected-farm', cover: 'farm-hydroponics', title: 'A 10-gunta farm', text: 'Two GrowBoxes joined by a glazed passage. 24 seconds.' },
  { file: 'tour-container-farm', cover: 'farm-container', title: 'A 5.5-gunta farm', text: 'A whole farm around one GrowBox. 19 seconds.' },
  { file: 'tour-villa', cover: 'home-veranda', title: 'Villa and veranda', text: 'A closer look at the finishes. 6 seconds.' },
];

export const NEIGHBOURHOODS = [
  { title: 'Orchard Courts', text: 'Farms of 5.5 guntas on short, shaded courts with neighbours close by. The street ends for cars, and the footpath carries on.' },
  { title: 'Garden Streets', text: 'Farms of 10 guntas on connected streets with planted edges and small neighbourhood greens.' },
  { title: 'Grove Lanes', text: 'Farms of 20 guntas on quieter lanes, with paths to the fruit forest. By invitation.' },
  { title: 'The One-Acre Estates', text: 'Farms of 40 guntas in the most private corner of the village. By invitation.' },
] as const;

export const SKY_GALLERY: PhotoCard[] = [
  { img: 'sky-telescope', alt: 'A girl looking through a telescope beside her smiling father at night', position: '50% 35%', title: 'Find it, then see it', text: 'A guide helps you read the sky map before you look through one of the four telescopes.' },
  { img: 'sky-roof', alt: 'Visitors at a large telescope, with the observatory roof rolled back on its rails', position: '50% 60%', title: 'The roof slides open', text: 'On clear nights the whole roof rolls back, so everyone can see the sky for themselves.' },
  { img: 'sky-rain', alt: 'A guide showing a family a star map on a laptop while it rains outside', position: '50% 70%', title: 'Rain? Stay curious', text: 'The roof closes and the guided sky tour goes on inside.' },
];
