import type { IconName } from '@/components/site/Icon';
import type { PhotoName } from '@/lib/photos';

export const REEL = [
  { img: 'family', alt: 'A young family walking hand in hand along a paddy field at sunrise', position: '84% 40%' },
  { img: 'lunch', alt: 'Neighbours of different ages sharing lunch under a banyan tree', position: '50% 55%' },
  { img: 'greenhouse', alt: 'A resident harvesting greens in the greenhouse', position: '45% 40%' },
  { img: 'pond', alt: 'A lily pond with a shaded pavilion', position: '50% 60%' },
  { img: 'aerial', alt: 'The community from above at sunrise', position: '50% 45%' },
] as const;

export const STATS = [
  { value: 250, label: 'acres, approximately, in the working plan' },
  { value: 1, label: 'village lake at the heart of the plan' },
  { value: 4, label: 'plot sizes, from 5.5 guntas to one acre' },
  { value: 10, label: 'connected verticals of village life' },
] as const;

export const MODEL_STEPS = [
  { title: 'The concept', text: 'The Prakriti philosophy, ten verticals and a design framework, created by Sathyakkam V.' },
  { title: 'A developer’s land', text: 'Any location. The developer supplies the land.' },
  { title: 'Three levels of support', text: 'Adopt the concept, license the know-how, or agree a project partnership.' },
  { title: 'A farming community', text: 'Homes for people of every age. The first, Vanaprastha Eco Village, is planned on about 250 acres.' },
] as const;

export const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'drop', title: 'Take only what you need', text: 'Water, land, energy and food are drawn from the estate in proportion to what it can sustainably give.' },
  { icon: 'sprout', title: 'Care for what sustains you', text: 'The farm, forest, water and soil are the reason the community exists.' },
  { icon: 'plusCircle', title: 'Give back through everyday choices', text: 'Composting, rainwater harvesting, solar energy and community farming are the default way of living.' },
];

type Vertical = { icon: IconName; name: string; img: PhotoName; position: string; text: string; includes: string[]; link: { href: string; label: string } };

/** The client's list. Each vertical opens into its own activities. */
export const VERTICALS: Vertical[] = [
  { icon: 'community', name: 'Heirloom Community & Farm Living', img: 'home-veranda', position: '50% 50%', text: 'Farm homes with shaded verandas, and shared spaces close by.', includes: ['Farm homes', 'Verandas', 'Shared spaces'], link: { href: '/eco-village#homes', label: 'See the homes' } },
  { icon: 'growing', name: 'Farming & GrowBox', img: 'farm-hydroponics', position: '50% 50%', text: 'Miniature farms and fruit forests, with hydroponics and vertical growing.', includes: ['Miniature farms', 'Fruit forests', 'Hydroponics', 'Vertical growing'], link: { href: '/eco-village#farms', label: 'See the farms' } },
  { icon: 'enterprise', name: 'Agri Startup Village', img: 'startup-village', position: '85% 40%', text: 'A food processing centre where local women and farmers can build enterprises.', includes: ['Community Food Processing Centre', 'Women-led cooperative, proposed', '50 to 60 activities', '500+ product ideas'], link: { href: '/agri-startup-village', label: 'See the Agri Startup Village' } },
  { icon: 'agriculture', name: 'Farm-to-Table & Nammura Santhe', img: 'village-square', position: '50% 50%', text: 'A community café and a weekly market for fresh produce and local artisans.', includes: ['Community café', 'Fresh produce', 'Weekly market', 'Local artisans'], link: { href: '/eco-village#square', label: 'See the market' } },
  { icon: 'resort', name: 'Nature Retreat', img: 'resort-lake', position: '50% 50%', text: 'Prakriti Resort, a nature retreat proposed by the lake, for food, farm and family time.', includes: ['Farm stays', 'Regional food', 'Wellness experiences'], link: { href: '/resort', label: 'See Prakriti Resort' } },
  { icon: 'experiences', name: 'Learning Beyond Classrooms', img: 'farmer-training', position: '50% 40%', text: 'School visits led by farmers, with tent camps and nights under the stars.', includes: ['Farmer-led school programmes', 'Crop cycles', 'Tent camps', 'Stargazing'], link: { href: '/learning', label: 'See Learning Beyond Classrooms' } },
  { icon: 'clinic', name: 'Health, Wellness & Fitness', img: 'yoga', position: '50% 50%', text: 'The proposed Namma Clinic and a 2-acre Kalari Village with Siddha treatment and massage, plus yoga and outdoor fitness.', includes: ['Namma Clinic', 'Kalari Village, 2 acres', 'Siddha treatment & Kalari massage', 'Yoga', 'Outdoor fitness'], link: { href: '/clinic', label: 'See Namma Clinic' } },
  { icon: 'adventure', name: 'Discovery Trail & Recreation', img: 'trail', position: '75% 30%', text: 'Walks with rest stops and outdoor gyms, and a separate route for electric ATVs.', includes: ['Walks', 'Rest stops', 'Outdoor gyms', 'Electric ATV route'], link: { href: '/eco-village#trail', label: 'See the trail' } },
  { icon: 'culture', name: 'Culture & Village Life', img: 'yakshagana', position: '50% 40%', text: 'Traditional games, Yakshagana and concerts in Nammura Square.', includes: ['Nammura Square', 'Traditional games', 'Yakshagana', 'Concerts'], link: { href: '/eco-village#square', label: 'See the village square' } },
  { icon: 'sun', name: 'Green Infrastructure', img: 'solar', position: '50% 50%', text: 'Clean energy, water and transport, with farmer-led biochar to feed the soil.', includes: ['Solar', 'Rainwater', 'Water reuse', 'Biogas', 'Farmer-led biochar', 'EV mobility', 'Connectivity'], link: { href: '/net-zero#infrastructure', label: 'See the green infrastructure' } },
];
