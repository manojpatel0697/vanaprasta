export const NET_ZERO_SECTIONS = [
  { id: 'ambition', label: 'Our ambition' },
  { id: 'three', label: 'Three separate parts' },
  { id: 'measure', label: 'Estate emissions' },
  { id: 'infrastructure', label: 'Green infrastructure' },
  { id: 'biochar', label: 'Biochar' },
  { id: 'certification', label: 'Building certification' },
  { id: 'credits', label: 'Carbon credits' },
  { id: 'everyone', label: 'Everyone’s work' },
  { id: 'journey', label: 'The journey' },
] as const;

export const AMBITION = [
  { title: 'Leave a positive footprint', text: 'Through research, responsible construction, sustainable farming and renewable energy, we will look for every meaningful way to cut emissions and remove carbon from the air.' },
  { title: 'Regenerate nature', text: 'We do not only want to conserve the land. We want to help the soil, water and forest recover.' },
  { title: 'Keep learning', text: 'We will measure, verify our progress, refine our practices and keep challenging ourselves to do better.' },
] as const;

/** Kept apart on purpose: each has its own rules, and none stands in for another. */
export const THREE_PARTS = [
  { title: 'Estate emissions', text: 'The footprint of the whole village, from construction to energy, travel, food and waste. We plan to measure it, cut it and show the progress.' },
  { title: 'Building certification', text: 'The Living Building Challenge assesses buildings, one by one. It would not certify the whole estate.' },
  { title: 'Carbon credits', text: 'Our work is eligible for carbon credits. They follow a separate route, with its own rules, approvals and checks.' },
] as const;

export const FOOTPRINT_STEPS = [
  { title: 'Measure from the start', text: 'We plan to measure our footprint during design and construction, not only once people move in.' },
  { title: 'Cut what we can', text: 'Clean energy, harvested rain, compact homes and careful use of waste bring the footprint down.' },
  { title: 'Check it in daily life', text: 'Once the village is established, a carbon audit will verify its real footprint, and we work towards taking responsibility for what remains.' },
] as const;

export const MORE_INFRASTRUCTURE = [
  { title: 'Water reuse', text: 'Water is planned to be treated and used again where it is safe, so less fresh water is needed.' },
  { title: 'Electric mobility', text: 'Electric vehicles are planned for getting around the village.' },
  { title: 'Connectivity', text: 'High-speed internet across the estate lets people work from home and travel less.' },
] as const;

export const ARTICLE_6 = [
  { title: 'Article 6.2', text: 'Countries can transfer emissions reductions to one another. The same reduction cannot count towards two countries’ climate targets.' },
  { title: 'Article 6.4', text: 'Projects earn credits under a mechanism supervised by the United Nations, with the approval of the host country. This is the route we will follow.' },
  { title: 'Article 6.8', text: 'Countries can work together without trading credits, by sharing funding, technology and know-how. In the same spirit, we will share what we learn with families, farmers and schools.' },
] as const;

export const SOURCES = [
  { label: 'UNEP Emissions Gap Report 2026, figure 2.3', href: 'https://brasil.un.org/sites/default/files/2026-10/Emissions-Gap-Report-2026.pdf#page=31' },
  { label: 'Paris Agreement, Article 6', href: 'https://unfccc.int/process-and-meetings/the-paris-agreement/article6' },
  { label: 'UNFCCC activity cycle procedure for Article 6.4 projects', href: 'https://unfccc.int/sites/default/files/resource/A6.4-PROC-AC-002.pdf#page=12' },
  { label: 'India’s climate commitment', href: 'https://unfccc.int/sites/default/files/2026-04/INDIA%20NDC%202031-35.pdf' },
  { label: 'Living Building Challenge', href: 'https://living-future.org/lbc/' },
] as const;
