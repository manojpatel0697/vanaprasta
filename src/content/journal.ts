import type { SharePhoto } from './share-photos';

type Article = {
  slug: string; tag: string; title: string; summary: string; minutes: number;
  img: SharePhoto; alt: string; paragraphs: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'what-biochar-does-for-soil', tag: 'Farming', title: 'What biochar actually does for soil', minutes: 6,
    summary: 'Why the farmer-led biochar unit is central to the Vanaprastha concept.',
    img: 'biochar', alt: 'Hands holding dark soil mixed with biochar',
    paragraphs: [
      'Biochar is charcoal made from organic matter (crop residues, wood chips, agricultural waste) through a process called pyrolysis. It is not new. Indigenous farmers in the Amazon were using it to build extraordinarily fertile soil thousands of years ago.',
      'When you add biochar to soil, it does several things. It improves water retention: the porous structure holds moisture and releases it slowly. It improves aeration. It provides a habitat for the microbial communities that make soil alive. And it sequesters carbon for centuries.',
      'At Vanaprastha, the biochar unit is designed to be farmer-led. Local farmers would bring suitable crop residues and help run the unit. Vanaprastha plans to be the first buyer of the output, for the nursery, orchard and working fields. Soil trials would compare treated and untreated areas, with the results shared openly.',
      'We are not claiming this will transform Indian agriculture. We are saying it is worth trying carefully, measuring honestly, and sharing what we find.',
    ],
  },
  {
    slug: 'the-earth-nest-principle', tag: 'Living', title: 'The Earth Nest principle', minutes: 4,
    summary: 'Why homes are designed smaller than most people expect.',
    img: 'resort-garden', alt: 'A compact tiled cottage with a large garden',
    paragraphs: [
      'The Earth Nest is our name for the design philosophy behind Vanaprastha homes. The core idea is simple: build compact, leave more of the plot for the living landscape.',
      'Take our smallest farm, of about 6,000 sq ft. A home that covers about 600 sq ft of it leaves about 5,400 sq ft for a kitchen garden, fruit trees, a GrowBox, a composting area and a place to sit outside.',
      'That is one tenth of the plot. It is our design target and not a legal entitlement: what can be built on any plot depends on its approvals.',
      'We are not telling people how to live. We are designing the default so that the natural choice is also the better one. Smaller homes cost less to build, less to cool, less to maintain. The savings go into the land.',
      'The aim is a home that feels like more space, not less, because the outside is part of it.',
    ],
  },
];
