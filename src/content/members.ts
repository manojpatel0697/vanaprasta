import type { IconName } from '@/components/site/Icon';

export const PERSONAS = [
  { title: 'Planning to retire soon', text: 'You want the next chapter to be active, outdoors and close to people.' },
  { title: 'Already retired', text: 'You are ready for a permanent home with food, care and company built into daily life.' },
  { title: 'Looking for a parent', text: 'You want your parents to live safely among like-minded people, and to be able to visit them easily.' },
] as const;

export const INSIDE: { icon: IconName; style: string; img?: string; title: string; text: string }[] = [
  { icon: 'growing', style: 'v-hero', img: 'greenhouse.jpg', title: 'Modern Growing', text: 'Hydroponics, aquaponics and aeroponics, plus berry polytunnels, so fresh produce does not depend on the season.' },
  { icon: 'agriculture', style: 'v-sm', title: 'Working Agriculture', text: 'Seasonal crops, a nursery, soil care and a community dairy. Farming is the foundation of the place.' },
  { icon: 'water', style: 'v-sm dark', title: 'Forestry and Water', text: 'Social forestry around a central lake with floating solar, where singhara and fish are grown.' },
  { icon: 'sun', style: 'v-mid', title: 'Net-Zero Aim', text: 'Solar power (floating solar on the lake included), solar street lights, rainwater harvesting, a biogas plant and biochar production.' },
  { icon: 'community', style: 'v-mid gold', title: 'Community Living', text: 'Farm plots, Earth Nest homes and shared spaces. Homes are designed smaller than most people expect.' },
  { icon: 'clinic', style: 'v-mid', title: 'Namma Clinic', text: 'A 10-bed rural clinic with emergency triage and outpatient care.' },
  { icon: 'adventure', style: 'v-sm', title: 'Adventure and Recreation', text: 'The Discovery Trail, outdoor activities and mind games.' },
  { icon: 'resort', style: 'v-sm', title: 'Prakriti Resort', text: 'A 50-key net-zero farm resort with a spa and farm-to-table dining.' },
  { icon: 'biochar', style: 'v-sm dark', title: 'Farmer-led Biochar', text: 'A local producer enterprise, with measured soil trials.' },
  { icon: 'experiences', style: 'v-sm', title: 'Farm Experiences', text: 'Berry to Bake classes, guided farm walks and harvest days.' },
];

export const MEMBER_FAQ = [
  { q: 'Is the community built yet?', a: 'Vanaprastha is a concept created by Sathyakkam V. Two communities, 40 Acres and 300 Acres, are planned and no location has been announced yet. The pictures on this page are illustrative and show the intended way of life.' },
  { q: 'Is this a holiday stay or a permanent home?', a: 'Vanaprastha is a permanent community with farming as its foundation. The 50-key Prakriti Resort is one of the ten verticals.' },
  { q: 'What will I actually do all day?', a: 'As much or as little as you like. There are farm plots and community farming, the Discovery Trail, mind games, and farm experiences such as Berry to Bake classes, guided farm walks and harvest days.' },
  { q: 'Where will it be?', a: 'Two communities are planned, 40 Acres and 300 Acres. Locations are still to be announced.' },
  { q: 'What does membership cost?', a: 'Costs and membership details are shared in your first conversation, once we understand what you are looking for.' },
  { q: 'Will there be medical care nearby?', a: 'Namma Clinic is planned as a 10-bed rural clinic with emergency triage and outpatient care.' },
  { q: 'Can my family visit?', a: 'Yes. The Prakriti Resort is a 50-key net-zero farm resort with a spa and farm-to-table dining, planned so visitors have a place to stay.' },
  { q: 'What happens when I join the list?', a: 'A member of our team gets in touch with you. Joining is a request to hear more, and costs and membership details are shared in that first conversation so you can decide with the full picture.' },
] as const;

export const AFTER_JOINING = [
  { title: 'Our team gets in touch', text: 'Our team will contact you on the number you give us.' },
  { title: 'You hear about the communities', text: 'Locations, costs and membership details, starting with the interest list.' },
  { title: 'You decide at your pace', text: 'Ask questions, bring your family, and take the time you need.' },
] as const;
