import type { IconName } from '@/components/site/Icon';

export const REEL = [
  { img: 'couple.jpg', alt: 'An older couple walking hand in hand along a paddy field at sunrise', position: '50% 35%' },
  { img: 'lunch.jpg', alt: 'Friends sharing lunch under a banyan tree', position: '50% 55%' },
  { img: 'greenhouse.jpg', alt: 'A resident harvesting greens in the greenhouse', position: '45% 40%' },
  { img: 'pond.jpg', alt: 'A lily pond with a shaded pavilion', position: '50% 60%' },
  { img: 'aerial.jpg', alt: 'The community from above at sunrise', position: '50% 45%' },
] as const;

export const STATS = [
  { value: 10, label: 'verticals in one community', color: '#B8E65A' },
  { value: 50, label: 'keys in the net-zero Prakriti Resort', color: '#FFC83D' },
  { value: 10, label: 'beds in Namma Clinic, with emergency triage', color: '#FF7A4D' },
  { value: 3, label: 'ways to bring the model to your land', color: '#8FE0C0' },
] as const;

export const MODEL_STEPS = [
  { title: 'The concept', text: 'The Prakriti philosophy, ten verticals and a design framework, created by Sathyakkam V.' },
  { title: "A developer's land", text: 'Any location. The developer supplies the land.' },
  { title: 'Three levels of support', text: 'Adopt the concept, license the know-how, or full execution.' },
  { title: 'A farming community', text: 'Two planned so far: 40 acres and 300 acres.' },
] as const;

export const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'drop', title: 'Take only what you need', text: 'Water, land, energy and food are drawn from the estate in proportion to what it can sustainably give.' },
  { icon: 'sprout', title: 'Care for what sustains you', text: 'The farm, forest, water and soil are the reason the community exists.' },
  { icon: 'plusCircle', title: 'Give back through everyday choices', text: 'Composting, rainwater harvesting, solar energy and community farming are the default way of living.' },
];

type Vertical = { icon: IconName; name: string; img: string; position: string; text: string; includes: string[]; link?: { href: string; label: string } };

export const VERTICALS: Vertical[] = [
  { icon: 'agriculture', name: 'Working Agriculture', img: 'couple.jpg', position: '50% 70%', text: 'Farming is the foundation of the community.', includes: ['Seasonal crops', 'Nursery', 'Soil care', 'Community dairy'] },
  { icon: 'growing', name: 'Modern Growing', img: 'greenhouse.jpg', position: '40% 40%', text: 'Fresh produce that does not depend on the season.', includes: ['Hydroponics', 'Aquaponics', 'Aeroponics', 'Berry polytunnels'] },
  { icon: 'water', name: 'Forestry and Water', img: 'pond.jpg', position: '50% 60%', text: 'Trees and water around a central lake.', includes: ['Social forestry', 'Central lake', 'Floating solar', 'Singhara and fish'] },
  { icon: 'adventure', name: 'Adventure and Recreation', img: 'couple.jpg', position: '50% 30%', text: 'Reasons to be outdoors and to be together.', includes: ['Discovery Trail', 'Outdoor activities', 'Mind games'] },
  { icon: 'community', name: 'Community Living', img: 'lunch.jpg', position: '50% 55%', text: 'Homes designed smaller than most people expect.', includes: ['Farm plots', 'Earth Nest homes', 'Shared spaces'] },
  { icon: 'resort', name: 'Prakriti Resort', img: 'resort-lake.jpg', position: '50% 50%', text: 'An agritourism stay that runs on the same net-zero aim.', includes: ['50 keys', 'Net-zero', 'Spa', 'Farm-to-table dining'], link: { href: '/resort', label: 'See the resort' } },
  { icon: 'clinic', name: 'Namma Clinic', img: 'clinic-visit.jpg', position: '50% 40%', text: 'Care close to home, inside the community.', includes: ['10 beds', 'Emergency triage', 'Outpatient care'], link: { href: '/clinic', label: 'See the clinic' } },
  { icon: 'biochar', name: 'Farmer-led Biochar', img: 'biochar.jpg', position: '50% 50%', text: 'A local producer enterprise that feeds back into the soil.', includes: ['Local producer enterprise', 'Measured soil trials'] },
  { icon: 'experiences', name: 'Farm Experiences', img: 'lunch.jpg', position: '60% 40%', text: 'Ways for visitors and members to learn on the farm.', includes: ['Berry to Bake classes', 'Guided farm walks', 'Harvest days'] },
  { icon: 'sun', name: 'Net-Zero Aim', img: 'solar.jpg', position: '50% 50%', text: 'Energy and water drawn from the estate itself.', includes: ['Solar, incl. floating solar', 'Solar street lights', 'Rainwater harvesting', 'Biogas plant', 'Biochar production'], link: { href: '/concept#net-zero', label: 'How net-zero works' } },
];

export const GALLERY = [
  { slot: 'm-a', img: 'lunch.jpg', alt: 'Friends sharing lunch under a banyan tree', position: undefined, caption: 'Shared lunches' },
  { slot: 'm-b', img: 'couple.jpg', alt: 'A couple walking through the paddy', position: '50% 30%', caption: 'Morning walks' },
  { slot: 'm-c', img: 'greenhouse.jpg', alt: 'Tending greens in the greenhouse', position: '40% 40%', caption: 'Harvest days' },
  { slot: 'm-d', img: 'pond.jpg', alt: 'Lily pond with a shaded pavilion', position: '50% 60%', caption: 'The lake and its shade' },
  { slot: 'm-e', img: 'aerial.jpg', alt: 'The community seen from above at sunrise', position: '50% 45%', caption: 'Fields, lake and homes' },
] as const;
