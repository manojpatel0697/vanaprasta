import type { PhotoName } from '@/lib/photos';

type Article = {
  slug: string; tag: string; title: string; summary: string; date: string; minutes: number;
  img: PhotoName; alt: string; paragraphs: string[];
};

// Oldest first, as on the previous website.
export const ARTICLES: Article[] = [
  {
    slug: 'why-we-chose-this-land', tag: 'The Land', title: 'Why we chose this land', date: '15 March 2024', minutes: 5,
    summary: 'The land we chose: its soil, its growing climate, forty acres, and how it was found.',
    img: 'terraces', alt: 'Terraced fields seen from above',
    paragraphs: [
      'We looked at eleven sites before we found the right one. Some were too flat. Some were too close to the city. Some had the right soil but no water. This land had everything, and it had something harder to name, a quality of stillness that made you want to stay.',
      'The red laterite soil is mineral-rich and well-draining. It responds well to organic amendment and supports a wide range of crops. The elevation gives a climate that allows year-round growing without the extremes of the coast or the plains.',
      'The forty acres we are working with are not flat. There are gentle slopes that will allow us to manage water naturally, directing rainfall toward the proposed living lake and away from the building zones. The topography is an asset, not a challenge.',
      'We are not the first people to farm this land. The soil has memory. Our job is to listen to it.',
    ],
  },
  {
    slug: 'what-biochar-does-for-soil', tag: 'Farming', title: 'What biochar actually does for soil', date: '2 April 2024', minutes: 6,
    summary: 'Why the farmer-led biochar unit is central to the Vanaprastha concept.',
    img: 'biochar', alt: 'Hands holding dark soil mixed with biochar',
    paragraphs: [
      'Biochar is charcoal made from organic matter (crop residues, wood chips, agricultural waste) through a process called pyrolysis. It is not new. Indigenous farmers in the Amazon were using it to build extraordinarily fertile soil thousands of years ago.',
      'When you add biochar to soil, it does several things. It improves water retention: the porous structure holds moisture and releases it slowly. It improves aeration. It provides a habitat for the microbial communities that make soil alive. And it sequesters carbon for centuries.',
      'At Vanaprastha, the biochar unit is designed to be farmer-led. Local farmers bring suitable crop residues. The unit processes them. Vanaprastha is the first buyer of the output, applying it to the nursery, orchard and working fields. Soil trials compare treated and untreated areas, with results shared openly.',
      'We are not claiming this will transform Indian agriculture. We are saying it is worth trying carefully, measuring honestly, and sharing what we find.',
    ],
  },
  {
    slug: 'the-earth-nest-principle', tag: 'Living', title: 'The Earth Nest principle', date: '20 April 2024', minutes: 4,
    summary: 'Why homes are designed smaller than most people expect.',
    img: 'resort-garden', alt: 'A compact tiled cottage with a large garden',
    paragraphs: [
      'The Earth Nest is our name for the design philosophy behind Vanaprastha homes. The core idea is simple: build compact, leave more of the plot for the living landscape.',
      'A 6,000 sq ft plot with a 1,200 sq ft home leaves 4,800 sq ft for a kitchen garden, fruit trees, a composting area and a place to sit outside. A 6,000 sq ft plot with a 3,000 sq ft home leaves 3,000 sq ft, and most of that becomes parking and a lawn.',
      'We are not telling people how to live. We are designing the default so that the natural choice is also the better one. Smaller homes cost less to build, less to cool, less to maintain. The savings go into the land.',
      'The aim is a home that feels like more space, not less, because the outside is part of it.',
    ],
  },
];
