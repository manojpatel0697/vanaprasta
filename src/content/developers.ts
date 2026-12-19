export const PILLARS = [
  { title: 'A blueprint of ten verticals', text: 'Working agriculture, modern growing, forestry and water, adventure and recreation, community living, a 50-key resort, a 10-bed clinic, farmer-led biochar, farm experiences and a net-zero aim.' },
  { title: 'Built on the Prakriti philosophy', text: 'Take only what you need. Care for what sustains you. Give back through everyday choices.' },
  { title: 'Choose how much we carry', text: 'Three tiers, from the concept alone to full execution.' },
] as const;

export const TIER_CARDS = [
  { title: 'Adopt the concept', who: 'Bring Vanaprastha to your land.', items: ['The ten-vertical framework', 'A walkthrough of the framework and its requirements'], button: 'btn-line' },
  { title: 'License the know-how', who: 'Build it yourself, with the full playbook.', items: ['Everything in Adopt the concept', 'Land selection, community design, systems and operations'], button: 'btn-dark' },
  { title: 'Full execution', who: 'You supply the land. We deliver the project.', items: ['Everything above', 'Partnership to design and deliver the entire project'], button: 'btn-line' },
] as const;

/** One row per feature. true/false render as a tick or "Not included", text renders as it is. */
export const COMPARISON: { feature: string; tiers: (boolean | string)[] }[] = [
  { feature: 'The Vanaprastha concept and its ten verticals', tiers: [true, true, true] },
  { feature: 'A walkthrough of the framework and its requirements', tiers: [true, true, true] },
  { feature: 'The full playbook: land selection, community design, systems and operations', tiers: [false, true, true] },
  { feature: 'Partnership to design and deliver the entire project', tiers: [false, false, true] },
  { feature: 'Land', tiers: ['Yours', 'Yours', 'Supplied by you'] },
];

export const CONVERSATION = [
  { title: 'Tell us about your project', text: 'Your land if you have it, your goals and your timeline.' },
  { title: 'We suggest a tier', text: 'The level of support that fits what you already have.' },
  { title: 'We share scope and terms', text: 'So you can decide with the full picture.' },
] as const;

export const DEVELOPER_FAQ = [
  { q: 'Do I need to own land?', a: 'Yes. In every tier the land is yours, and you bring it to the project.' },
  { q: 'What does licensing cost?', a: 'Scope and terms are agreed in conversation, based on your land and goals, so you see the full picture before you decide.' },
  { q: 'Has a Vanaprastha been built yet?', a: 'Two communities are planned, 40 Acres and 300 Acres, with locations still to be announced. The images on this page are illustrative.' },
  { q: 'What do I get at each tier?', a: 'Adopt the concept gives you the framework and a walkthrough of its requirements. License the know-how adds the full playbook for land selection, community design, systems and operations. Full execution is a partnership to design and deliver the entire project.' },
] as const;
