import type { IconName } from '@/components/site/Icon';
import type { PhotoName } from '@/lib/photos';

export const PERSONAS = [
  { title: 'Young families', text: 'You want your children to grow up outdoors, close to the farm and to neighbours you know.' },
  { title: 'Working people and couples', text: 'Single or together, you want to leave the noise of the city for a home with fresh food, good neighbours and fast internet for remote work.' },
  { title: 'In your forties or fifties', text: 'You want more time outdoors, land to grow things on, and active neighbours who think alike.' },
] as const;

export const INSIDE: { icon: IconName; style: string; img?: PhotoName; title: string; text: string }[] = [
  { icon: 'growing', style: 'v-hero', img: 'farmer-training', title: 'Modern Growing', text: 'Hydroponics, aquaponics and aeroponics, plus berry polytunnels, so fresh produce does not depend on the season.' },
  { icon: 'agriculture', style: 'v-sm', title: 'Working Agriculture', text: 'Seasonal crops, a nursery, soil care and a community dairy. Farming is the foundation of the place.' },
  { icon: 'water', style: 'v-sm dark', title: 'Forestry and Water', text: 'Social forestry around a central lake with floating solar, where singhara and fish are grown.' },
  { icon: 'sun', style: 'v-mid', title: 'Net-Zero Aim', text: 'Solar power (floating solar on the lake included), solar street lights, rainwater harvesting, a biogas plant and biochar production.' },
  { icon: 'community', style: 'v-mid gold', title: 'Community Living', text: 'Farm plots, Earth Nest homes and shared spaces. Homes are designed smaller than most people expect.' },
  { icon: 'clinic', style: 'v-mid', title: 'Namma Clinic', text: 'A 10-bed rural clinic with emergency triage, outpatient care, and maternal and child health support.' },
  { icon: 'adventure', style: 'v-sm', title: 'Adventure and Recreation', text: 'The Discovery Trail, a roll-off roof observatory, outdoor activities and mind games, for an active life with family and friends.' },
  { icon: 'resort', style: 'v-sm', title: 'Prakriti Resort', text: 'A 50-room net-zero farm resort with a spa and farm-to-table dining.' },
  { icon: 'biochar', style: 'v-sm dark', title: 'Farmer-led Biochar', text: 'A local producer enterprise, with measured soil trials.' },
  { icon: 'experiences', style: 'v-sm', title: 'Farm Experiences', text: 'Berry to Bake classes, guided farm walks and harvest days.' },
];

export const MEMBER_FAQ = [
  { q: 'Who is Vanaprastha for?', a: 'Mainly people aged 25 to 60 and their families: couples raising children, single people and couples who want to leave the noise of the city, and people in their forties and fifties who want an active life outdoors.' },
  { q: 'Is the community built yet?', a: 'Vanaprastha is a concept created by Sathyakkam V. The first project, Vanaprastha Eco Village, is planned on 100 acres and is coming soon. The pictures on this page are illustrative and show the intended way of life.' },
  { q: 'Is this a holiday stay or a permanent home?', a: 'Vanaprastha is a permanent community with farming as its foundation. The 50-room Prakriti Resort is one of the ten verticals.' },
  { q: 'What is daily life like?', a: 'You can be as involved in the farm as you like. There are farm plots and community farming, the Discovery Trail, stargazing at the observatory, mind games, and farm experiences such as Berry to Bake classes, guided farm walks and harvest days.' },
  { q: 'Where will it be?', a: 'The first project, Vanaprastha Eco Village, is planned on 100 acres. Its location is still to be announced.' },
  { q: 'What are the steps to living there?', a: 'There are three: buy your land, build your farm as you grow and sell your crops, then complete your house.' },
  { q: 'Can I work remotely from the farm?', a: 'Yes, that is the plan. High-speed internet is planned across the whole estate, using Wi-Fi and Li-Fi, so working professionals can do their jobs from the farm.' },
  { q: 'What does membership cost?', a: 'Costs and membership details are shared in your first conversation, once we understand what you are looking for.' },
  { q: 'Will there be medical care nearby?', a: 'Namma Clinic is planned as a 10-bed rural clinic with emergency triage and outpatient care, including vaccination drives and maternal and child health support.' },
  { q: 'Can relatives and friends visit?', a: 'Yes. The Prakriti Resort is a 50-room net-zero farm resort with a spa and farm-to-table dining, planned so visitors have a place to stay.' },
  { q: 'What happens when I join the list?', a: 'A member of our team gets in touch with you. Joining is a request to hear more, and costs and membership details are shared in that first conversation so you can decide with the full picture.' },
] as const;

export const AFTER_JOINING = [
  { title: 'Our team gets in touch', text: 'Our team will contact you on the number you give us.' },
  { title: 'You hear about the project', text: 'Location, costs and membership details, starting with the interest list.' },
  { title: 'You decide at your pace', text: 'Ask questions, bring your family, and take the time you need.' },
] as const;
