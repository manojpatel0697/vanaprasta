import type { IconName } from '@/components/site/Icon';
import type { PhotoCard } from '@/components/site/PhotoCards';
import type { PhotoName } from '@/lib/photos';

export const REEL = [
  { img: 'family', alt: 'A young family walking hand in hand along a paddy field at sunrise', position: '84% 40%' },
  { img: 'lunch', alt: 'Neighbours of different ages sharing lunch under a banyan tree', position: '50% 55%' },
  { img: 'greenhouse', alt: 'A resident harvesting greens in the greenhouse', position: '45% 40%' },
  { img: 'pond', alt: 'A lily pond with a shaded pavilion', position: '50% 60%' },
  { img: 'aerial', alt: 'The community from above at sunrise', position: '50% 45%' },
] as const;

export const STATS = [
  { value: 100, label: 'acres planned for the first village' },
  { value: 10, label: 'connected parts, from farms to a clinic' },
  { value: 50, label: 'rooms proposed at Prakriti Resort' },
  { value: 3, label: 'steps to your own farm home' },
] as const;

export const MODEL_STEPS = [
  { title: 'The concept', text: 'The Prakriti philosophy, ten verticals and a design framework, created by Sathyakkam V.' },
  { title: "A developer's land", text: 'Any location. The developer supplies the land.' },
  { title: 'Three levels of support', text: 'Adopt the concept, license the know-how, or full execution.' },
  { title: 'A farming community', text: 'Homes for people aged 25 to 60 and their families. The first, Vanaprastha Eco Village, is planned on 100 acres.' },
] as const;

export const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'drop', title: 'Take only what you need', text: 'Water, land, energy and food are drawn from the estate in proportion to what it can sustainably give.' },
  { icon: 'sprout', title: 'Care for what sustains you', text: 'The farm, forest, water and soil are the reason the community exists.' },
  { icon: 'plusCircle', title: 'Give back through everyday choices', text: 'Composting, rainwater harvesting, solar energy and community farming are the default way of living.' },
];

type Vertical = { icon: IconName; name: string; img: PhotoName; position: string; text: string; includes: string[]; link?: { href: string; label: string } };

export const VERTICALS: Vertical[] = [
  { icon: 'agriculture', name: 'Working Agriculture', img: 'farm-garden', position: '50% 60%', text: 'Farming is the foundation of the community.', includes: ['Seasonal crops', 'Nursery', 'Soil care', 'Community dairy'] },
  { icon: 'growing', name: 'Modern Growing', img: 'farm-hydroponics', position: '50% 50%', text: 'Fresh produce that does not depend on the season.', includes: ['Hydroponics', 'Aquaponics', 'Aeroponics', 'Berry polytunnels'] },
  { icon: 'water', name: 'Forestry and Water', img: 'pond', position: '50% 60%', text: 'Trees and water around a central lake.', includes: ['Social forestry', 'Central lake', 'Floating solar', 'Singhara and fish'] },
  { icon: 'adventure', name: 'Adventure and Recreation', img: 'trail', position: '75% 30%', text: 'Reasons for families and friends to be outdoors together.', includes: ['Discovery Trail', 'Outdoor activities', 'Roll-off roof observatory', 'Mind games'], link: { href: '/eco-village#sky-gallery', label: 'See the observatory' } },
  { icon: 'community', name: 'Community Living', img: 'lunch', position: '50% 55%', text: 'Compact homes for families, with neighbours close by.', includes: ['Farm plots', 'Earth Nest homes', 'Shared spaces'], link: { href: '/eco-village#homes', label: 'See the homes' } },
  { icon: 'resort', name: 'Prakriti Resort', img: 'resort-lake', position: '50% 50%', text: 'An agritourism stay that runs on the same net-zero aim.', includes: ['50 rooms', 'Net-zero', 'Spa', 'Farm-to-table dining'], link: { href: '/resort', label: 'See the resort' } },
  { icon: 'clinic', name: 'Namma Clinic', img: 'clinic-visit', position: '50% 40%', text: 'Care for the whole family, inside the community.', includes: ['10 beds', 'Emergency triage', 'Outpatient care'], link: { href: '/clinic', label: 'See the clinic' } },
  { icon: 'biochar', name: 'Farmer-led Biochar', img: 'biochar', position: '50% 50%', text: 'A local producer enterprise that feeds back into the soil.', includes: ['Local producer enterprise', 'Measured soil trials'] },
  { icon: 'experiences', name: 'Farm Experiences', img: 'lunch', position: '60% 40%', text: 'Ways for members, their children and visitors to learn on the farm.', includes: ['Berry to Bake classes', 'Guided farm walks', 'Harvest days'], link: { href: '/social-impact#learning', label: 'See farm learning' } },
  { icon: 'sun', name: 'Net-Zero Aim', img: 'solar', position: '50% 50%', text: 'Energy and water drawn from the estate itself.', includes: ['Solar, incl. floating solar', 'Solar street lights', 'Rainwater harvesting', 'Biogas plant', 'Biochar production'], link: { href: '/concept#net-zero', label: 'How net-zero works' } },
];

/** One card for each part of the project, leading to the page that explains it. */
export const HIGHLIGHTS: PhotoCard[] = [
  { img: 'farm-container', alt: 'A solar-topped container farm in a garden', title: 'A farm of your own', text: 'Fruit trees, a kitchen garden and modern growing, planned around your plot and your time.', link: { href: '/eco-village#farms', label: 'See the farms' } },
  { img: 'home-veranda', alt: 'A shaded veranda with cane chairs and a red oxide floor', title: 'A home with a veranda', text: 'Terracotta roofs, lime walls and red oxide floors, with your garden outside every window.', link: { href: '/eco-village#homes', label: 'See the homes' } },
  { img: 'work-from-farm', alt: 'A woman working on a laptop on the veranda of a farm cottage', title: 'Work from the farm', text: 'High-speed internet is planned across the whole estate, so your career can come with you.', link: { href: '/eco-village#work', label: 'See how' } },
  { img: 'resort-night', alt: 'A lagoon with a waterfall and a lit bridge at night', title: 'Prakriti Resort', text: 'A farm resort by the lake with a spa, a restaurant and space for celebrations.', link: { href: '/resort', label: 'See the resort' } },
  { img: 'women-training', alt: 'A chef teaching local women to cook in a training kitchen', title: 'Women and farmers first', text: 'Training and enterprise for local women and farmers are at the heart of the project.', link: { href: '/social-impact', label: 'See our social impact' } },
  { img: 'solar-floating', alt: 'A raft of solar panels on a village lake', title: 'Aiming for net zero', text: 'Solar, rainwater and biogas, working towards Living Building Challenge certification.', link: { href: '/concept#net-zero', label: 'See the net-zero aim' } },
];
