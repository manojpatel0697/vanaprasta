import type { PhotoCard } from '@/components/site/PhotoCards';
import type { PhotoName } from '@/lib/photos';

export const STARTUP_SECTIONS = [
  { id: 'stake', label: 'A stake for makers' },
  { id: 'connections', label: 'Café, market and biochar' },
  { id: 'crop', label: 'From crop to café' },
  { id: 'activities', label: 'Activities' },
  { id: 'making', label: 'How it is made' },
  { id: 'tributes', label: 'Our inspiration' },
] as const;

export const STARTUP_FACTS = [
  { value: '50 to 60', label: 'activities planned' },
  { value: '500+', label: 'product and by-product ideas' },
  { value: 'Women-led', label: 'cooperative proposed' },
  { value: 'Small batches', label: 'tested before anything is launched' },
] as const;

export const STAKE = [
  { title: 'Build on skills already here', text: 'Paid work comes with training in food hygiene, recipes, equipment, packing, costing and selling. Traditional recipes are credited, and used only with consent.' },
  { title: 'Give credit and a share', text: 'A label can say who made the batch, if the maker agrees. Pay for work is kept separate from any share in the cooperative.' },
  { title: 'Let members shape the business', text: 'Members should have a say in what is made, how it is priced and how value is shared, with clear accounts and rules.' },
  { title: 'More ways for farmers to earn', text: 'Suitable produce is bought from nearby growers on clear quality and price terms, and they can take part in what is made from it. They can also lead farm visits for children and families.' },
  { title: 'Help makers become entrepreneurs', text: 'A shared kitchen, packing and storage help interested members lead their own product lines, sold through the café, Nammura Santhe and other buyers.' },
  { title: 'Waste less', text: 'By-products stay in use where it is practical and safe, as compost, biogas or garden inputs.' },
] as const;

/** How the cooperative would fit with the rest of the village. */
export const CONNECTIONS = [
  { title: 'The community café', text: 'The café would cook with what local growers bring and what the cooperative makes.' },
  { title: 'Nammura Santhe', text: 'Growers and makers would sell directly at the weekly market by the lake.' },
  { title: 'The biochar pilot', text: 'Growers would bring crop residues and help run a small unit. Vanaprastha plans to be its first buyer.' },
  { title: 'A place for local growers', text: 'Growers from nearby villages could take part as suppliers, trainers or members, with a say in how the work is run.' },
  { title: 'Sharing the benefits', text: 'We propose that the value created together is shared, on terms that members agree and can check.' },
  { title: 'Starting small', text: 'Each part would begin as a pilot, and grow only if it works for the people in it.' },
] as const;

export const CROP_STEPS = [
  { title: 'Farmers grow tomatoes', text: 'They come from the village and from growers nearby.' },
  { title: 'Fresh chutney for the café', text: 'One part is made fresh and served at the community café.' },
  { title: 'Ketchup for the shelf', text: 'Another batch is tested and bottled at the processing centre, then brought back to the café.' },
] as const;

export const ACTIVITIES: { img: PhotoName; title: string; lines: string[] }[] = [
  { img: 'make-oils', title: 'Oils, grains and pulses', lines: ['Cold-pressed oils', 'Wheat and cereal flours', 'Millet flours', 'Cleaned whole millets', 'Rice and grain pantry', 'Pulse milling and blends'] },
  { img: 'make-spices', title: 'Spices, herbs and extracts', lines: ['Single spices', 'Regional masalas', 'Finishing seasonings', 'Dried culinary herbs', 'Herbal infusions', 'Aromatic distillation trials'] },
  { img: 'make-vegetables', title: 'Vegetables', lines: ['Vegetable powders', 'Dehydrated vegetables', 'Frozen vegetables', 'Vegetable purées and bases', 'Sauces and condiments', 'Soup and broth mixes'] },
  { img: 'make-fruit', title: 'Fruit', lines: ['Freeze-dried fruits', 'Freeze-dried fruit powders', 'Frozen fruits', 'Fruit pulp and purée', 'Fruit preserves', 'Fruit snacks and toppings'] },
  { img: 'make-pickles', title: 'Traditional foods', lines: ['Pickles', 'Papads and fryums', 'Chutneys and podis', 'Batter and starter kitchen', 'Ready-to-cook breakfast mixes', 'Cultured vegetables and vinegars'] },
  { img: 'make-bakery', title: 'Bakery and cereals', lines: ['Artisan breads', 'Cookies and crackers', 'Muffins and cakes', 'Croutons and toast snacks', 'Granola and muesli', 'Noodles and pasta'] },
  { img: 'make-snacks', title: 'Snacks and nuts', lines: ['Vacuum-fried snacks', 'Baked and hot-air snacks', 'Puffed grain snacks', 'Roasted pulses and seeds', 'Nuts and trail mixes', 'Nut and seed spreads'] },
  { img: 'make-dairy', title: 'Dairy, eggs and alternatives', lines: ['Fluid dairy and cultured drinks', 'Curds and yoghurt', 'Fresh cheeses and paneer', 'Butter, ghee and dairy sweets', 'Frozen desserts', 'Plant-based dairy alternatives'] },
  { img: 'make-honey', title: 'Honey, drinks and sweets', lines: ['Honey and apiary', 'Fruit beverages and concentrates', 'Coffee, cocoa and warm drinks', 'Jaggery and sweet pantry', 'Laddus and traditional sweets', 'Fruit-based sweets'] },
  { img: 'make-ready', title: 'Ready foods and by-products', lines: ['Ready-to-cook meal mixes', 'Cooked meal pilots', 'Farm-to-table packs', 'Food-grade by-product trials', 'Garden inputs', 'Gift packs and market editions'] },
];

export const MAKING: PhotoCard[] = [
  { img: 'process-pounding', alt: 'A mechanical pestle pounding red chillies in a stone mortar', title: 'Pounded spices', text: 'A falling pestle pounds the spices in a stone mortar.' },
  { img: 'process-roasting', alt: 'A woman lifting roasted groundnuts from hot sand', title: 'Hot-sand roasting', text: 'Nuts are roasted in hot sand, then lifted out with a sieve.' },
  { img: 'process-pulping', alt: 'Mango pulp pouring from a steel pulping machine', title: 'Fruit pulping', text: 'Ripe mangoes become a smooth pulp.' },
  { img: 'process-sandige', alt: 'Small portions of sandige drying on a round bamboo tray', title: 'Sandige and vadams', text: 'Small portions are shaped and dried in the sun.' },
  { img: 'process-beekeeping', alt: 'A beekeeper holding a frame of honeycomb beside the hives', title: 'Beekeeping', text: 'From tending the hives to gathering honey and wax.' },
  { img: 'process-testing', alt: 'A woman in a lab coat and gloves checking a packed food sample', title: 'Testing every batch', text: 'Each sample is checked against its batch.' },
];

type Tribute = { img: PhotoName; alt: string; kind: string; name: string; text: string; credit: { label: string; href: string }; licence: { label: string; href?: string } };

/** The photo credits are a condition of the licences. Keep them with the photos. */
export const TRIBUTES: Tribute[] = [
  {
    img: 'tribute-jrd', alt: 'Indian postage stamp showing J. R. D. Tata', kind: 'A tribute', name: 'J. R. D. Tata',
    text: 'Build for the people who come after us. For Vanaprastha, that means caring for the land and passing on the skills needed to run what we build.',
    credit: { label: 'India Post stamp, Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Stamp_of_India_-_2009_-_Colnect_139942_-_J_R_D_Tata.jpeg' },
    licence: { label: 'GODL India', href: 'https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf' },
  },
  {
    img: 'tribute-ratan', alt: 'Portrait of Ratan Tata', kind: 'A tribute', name: 'Ratan Tata',
    text: 'Let compassion guide enterprise. The way we treat growers, workers and their families matters as much as the quality of what we make.',
    credit: { label: 'U.S. Embassy New Delhi, Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Ratan_Tata_photo.jpg' },
    licence: { label: 'Public domain' },
  },
  {
    img: 'tribute-murthy', alt: 'Portrait of N. R. Narayana Murthy', kind: 'A dedication', name: 'N. R. Narayana Murthy',
    text: 'Put compassionate capitalism into practice. Build viable businesses and give the people who create the value a real chance to share in it.',
    credit: { label: 'Ps482207, Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Narayana_Murthy_CIF_(cropped).JPG' },
    licence: { label: 'CC BY-SA 4.0', href: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  },
];
