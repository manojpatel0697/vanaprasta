export const RESORT_FACTS = [
  { value: '50', label: 'guest rooms proposed', color: '#B8E65A' },
  { value: '5 acres', label: 'set aside for the resort and restaurant', color: '#FFC83D' },
  { value: 'Net-zero', label: 'is the operating goal', color: '#FF7A4D' },
  { value: 'Open to all', label: 'plot owners and public guests', color: '#8FE0C0' },
] as const;

export const RESORT_AMENITIES = [
  { title: 'Prakriti Spa', text: 'Ayurvedic treatments and massage, with each session suited to the guest.' },
  { title: 'Steam and sauna', text: 'Steam rooms and dry saunas for deep relaxation after a day in the farm air.' },
  { title: 'Farm-to-table restaurant', text: 'Seasonal produce, community dairy and orchard harvests, cooked in the Prakriti kitchen.' },
  { title: 'Wellness pavilion', text: 'A quiet open-air pavilion among the trees for yoga, breathwork and guided meditation.' },
  { title: 'Retreats and gatherings', text: 'Small group retreats, farm immersion weekends and private gatherings. The resort is sized for intimacy, not scale.' },
  { title: 'Net-zero design', text: 'Solar energy, rainwater harvesting, composting and no single-use plastics.' },
] as const;

export const RESORT_PHOTOS = [
  { img: 'resort-reception.jpg', alt: 'An open reception hall with a stone desk and cane lamps', caption: 'A warm welcome' },
  { img: 'resort-garden.jpg', alt: 'A tiled cottage beside a garden at sunset', caption: 'Rooms in the garden' },
  { img: 'berry-farm.jpg', alt: 'Rows of blueberry bushes beside a tiled cottage', caption: 'On a working farm' },
] as const;
