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

/** The client's list. Each vertical opens into its own activities. */
export const VERTICALS: Vertical[] = [
  { icon: 'community', name: 'Heirloom Community & Farm Living', img: 'home-veranda', position: '50% 50%', text: 'Farm homes with shaded verandas, and shared spaces close by.', includes: ['Farm homes', 'Verandas', 'Shared spaces'], link: { href: '/eco-village#homes', label: 'See the homes' } },
  { icon: 'growing', name: 'Farming & GrowBox', img: 'farm-hydroponics', position: '50% 50%', text: 'Miniature farms and fruit forests, with hydroponics and vertical growing.', includes: ['Miniature farms', 'Fruit forests', 'Hydroponics', 'Vertical growing'], link: { href: '/eco-village#farms', label: 'See the farms' } },
  { icon: 'enterprise', name: 'Agri Startup Village', img: 'startup-village', position: '85% 40%', text: 'A food processing centre where local women and farmers can build enterprises.', includes: ['Community Food Processing Centre', 'Women-led cooperative, proposed', '50 to 60 activities', '500+ product ideas'], link: { href: '/agri-startup-village', label: 'See the Agri Startup Village' } },
  { icon: 'agriculture', name: 'Farm-to-Table & Nammura Santhe', img: 'village-square', position: '50% 50%', text: 'A community café and a weekly market for fresh produce and local artisans.', includes: ['Community café', 'Fresh produce', 'Weekly market', 'Local artisans'], link: { href: '/eco-village#square', label: 'See the market' } },
  { icon: 'resort', name: 'Nature Retreat', img: 'resort-lake', position: '50% 50%', text: 'Farm stays, regional food and wellness at the proposed 50-room Prakriti Resort.', includes: ['Farm stays', 'Regional food', 'Wellness experiences'], link: { href: '/resort', label: 'See Prakriti Resort' } },
  { icon: 'experiences', name: 'Learning Beyond Classrooms', img: 'farmer-training', position: '50% 40%', text: 'School programmes led by farmers, with tent camps and nights under the stars.', includes: ['Farmer-led school programmes', 'Crop cycles', 'Tent camps', 'Stargazing'], link: { href: '/social-impact#learning', label: 'See farm learning' } },
  { icon: 'clinic', name: 'Health & Wellbeing', img: 'yoga', position: '50% 50%', text: 'The proposed 10-bed Namma Clinic, with yoga and outdoor fitness.', includes: ['Namma Clinic', 'Yoga', 'Outdoor fitness'], link: { href: '/clinic', label: 'See the clinic' } },
  { icon: 'adventure', name: 'Discovery Trail & Recreation', img: 'trail', position: '75% 30%', text: 'Walks with rest stops and outdoor gyms, and a separate route for electric ATVs.', includes: ['Walks', 'Rest stops', 'Outdoor gyms', 'Electric ATV route'] },
  { icon: 'culture', name: 'Culture & Village Life', img: 'yakshagana', position: '50% 40%', text: 'Traditional games, Yakshagana and concerts in Nammura Square.', includes: ['Nammura Square', 'Traditional games', 'Yakshagana', 'Concerts'], link: { href: '/eco-village#square', label: 'See the village square' } },
  { icon: 'sun', name: 'Green Infrastructure', img: 'solar', position: '50% 50%', text: 'Clean energy, water and transport, with farmer-led biochar to feed the soil.', includes: ['Solar', 'Rainwater', 'Water reuse', 'Biogas', 'Farmer-led biochar', 'EV mobility', 'Connectivity'], link: { href: '/net-zero#infrastructure', label: 'See the green infrastructure' } },
];

/** One card for each part of the project, leading to the page that explains it. */
export const HIGHLIGHTS: PhotoCard[] = [
  { img: 'farm-container', alt: 'A solar-topped container farm in a garden', title: 'A farm of your own', text: 'Fruit trees, a kitchen garden and modern growing, planned around your plot and your time.', link: { href: '/eco-village#farms', label: 'See the farms' } },
  { img: 'home-veranda', alt: 'A shaded veranda with cane chairs and a red oxide floor', title: 'A home with a veranda', text: 'Terracotta roofs, lime walls and red oxide floors, with your garden outside every window.', link: { href: '/eco-village#homes', label: 'See the homes' } },
  { img: 'work-from-farm', alt: 'A woman working on a laptop on the veranda of a farm cottage', title: 'Work from the farm', text: 'High-speed internet is planned across the whole estate, so your career can come with you.', link: { href: '/eco-village#work', label: 'See how' } },
  { img: 'resort-night', alt: 'A lagoon with a waterfall and a lit bridge at night', title: 'Prakriti Resort', text: 'A farm resort by the lake with a spa, a restaurant and space for celebrations.', link: { href: '/resort', label: 'See the resort' } },
  { img: 'women-training', alt: 'A chef teaching local women to cook in a training kitchen', title: 'Women and farmers first', text: 'Training and enterprise for local women and farmers are at the heart of the project.', link: { href: '/social-impact', label: 'See our social impact' } },
  { img: 'solar-floating', alt: 'A raft of solar panels on a village lake', title: 'Aiming for net zero', text: 'Solar, rainwater and biogas, working towards Living Building Challenge certification.', link: { href: '/net-zero', label: 'See the net-zero aim' } },
];
