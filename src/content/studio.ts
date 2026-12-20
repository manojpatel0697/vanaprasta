import type { PhotoName } from '@/lib/photos';

/** The four plot sizes in the working plan. 1 gunta is 1,089 sq ft. As a design target, the home covers about a tenth of the plot. */
export const PLOTS = [
  { id: 'g5', size: '5.5 guntas', area: 'About 6,000 sq ft', place: 'Orchard Courts', growBox: 'One GrowBox', home: 'about 600 sq ft', larger: false },
  { id: 'g10', size: '10 guntas', area: 'About 10,900 sq ft', place: 'Garden Streets', growBox: 'Two connected GrowBoxes', home: 'about 1,100 sq ft', larger: true },
  { id: 'g20', size: '20 guntas', area: 'About 21,800 sq ft', place: 'Grove Lanes, by invitation', growBox: 'GrowBox layout to be confirmed', home: 'about 2,200 sq ft', larger: true },
  { id: 'g40', size: 'One acre', area: 'About 43,600 sq ft', place: 'The One-Acre Estates, by invitation', growBox: 'GrowBox layout to be confirmed', home: 'about 4,400 sq ft', larger: true },
] as const;
export type PlotId = (typeof PLOTS)[number]['id'];
export const DEFAULT_PLOT: PlotId = 'g5';
export const plotOf = (id: PlotId) => PLOTS.find((plot) => plot.id === id) ?? PLOTS[0];

type PlantType = {
  name: string; text: string; plants: readonly string[];
  place: 'land' | 'container';
  /** Offered as well on plots of 10 guntas and more. */
  larger?: readonly string[];
};

/** The ten growing categories. Plant names are unique, because a farm is stored as a list of them. */
export const PLANT_TYPES: readonly PlantType[] = [
  { name: 'Timber trees', text: 'Planted along the edge of your land.', place: 'land', plants: ['Teak', 'Silver oak', 'Mahogany', 'Malabar neem'] },
  { name: 'Fruit trees', text: 'Your own small orchard, for shade and fruit.', place: 'land', plants: ['Mango', 'Guava', 'Sapota', 'Lime', 'Papaya', 'Jackfruit'] },
  { name: 'Hydroponic plants', text: 'Grown in water and not in soil.', place: 'container', plants: ['Lettuce', 'Cherry tomatoes', 'Cucumber', 'French beans'] },
  { name: 'Aeroponic plants', text: 'Grown on a tower, with a mist that feeds the roots.', place: 'container', plants: ['Basil', 'Kale', 'Rocket', 'Celery'] },
  { name: 'Aquaponic plants', text: 'Grown over a fish tank, which feeds the plants.', place: 'container', plants: ['Pak choi', 'Swiss chard', 'Water spinach'] },
  { name: 'Microgreens', text: 'Tiny greens on lit shelves, cut when they are young.', place: 'container', plants: ['Radish', 'Mustard', 'Sunflower', 'Beetroot'] },
  { name: 'Greens and herbs', text: 'For everyday cooking.', place: 'container', plants: ['Coriander (dhania)', 'Mint (pudina)', 'Fenugreek (methi)', 'Spinach (palak)'] },
  { name: 'Chillies', text: 'From mild to very hot.', place: 'container', plants: ['Green chilli', 'Byadagi chilli', 'Bird’s eye chilli'] },
  { name: 'Bell peppers', text: 'Also called capsicum.', place: 'container', plants: ['Green peppers', 'Red peppers', 'Yellow peppers'] },
  { name: 'Berries', text: 'Strawberries for every farm, and more berries on plots of 10 guntas and above.', place: 'container', plants: ['Sweet Charlie strawberries', 'Winter Dawn strawberries', 'Camarosa strawberries'], larger: ['Blueberries', 'Raspberries', 'Blackberries'] },
];

export const typesFor = (plot: PlotId) =>
  PLANT_TYPES.map((type) => (type.larger && plotOf(plot).larger ? { ...type, plants: [...type.plants, ...type.larger] } : type));
export const everyPlant = (plot: PlotId) => typesFor(plot).flatMap(({ plants }) => plants);
/** The first two plants of every category, and two more berries on the larger plots. */
export const suggestedMix = (plot: PlotId) =>
  PLANT_TYPES.flatMap(({ plants, larger = [] }) => [...plants.slice(0, 2), ...(plotOf(plot).larger ? larger.slice(0, 2) : [])]);

/** The chosen plants, category by category. Categories with nothing chosen are left out. */
export const chosenTypes = (plot: PlotId, chosen: readonly string[]) =>
  typesFor(plot).map((type) => ({ ...type, plants: type.plants.filter((plant) => chosen.includes(plant)) })).filter((type) => type.plants.length);

/** One line for the team's email. */
export const farmText = (id: PlotId, chosen: readonly string[]) => {
  const { size, place, growBox } = plotOf(id);
  return [`${size} (${place})`, growBox, ...chosenTypes(id, chosen).map(({ name, plants }) => `${name}: ${plants.join(', ')}`)].join('. ');
};

type House = { name: string; text: string; img: PhotoName; alt: string };
export const HOUSES: readonly House[] = [
  { name: 'Terracotta house', text: 'Red clay roof tiles over hand-finished lime walls.', img: 'home-villa', alt: 'A single-storey villa with a red tiled roof and solar panels' },
  { name: 'Rammed earth house', text: 'Thick walls of pressed earth, with the layers left on show.', img: 'home-rammed-earth', alt: 'A modern house with banded walls of rammed earth and a shaded veranda' },
  { name: 'Mud house', text: 'Soft, rounded walls of clay and straw, plastered by hand.', img: 'home-mud', alt: 'A mud house with rounded clay walls and a country-tile roof' },
];

/** Questions with one answer each. `phrase` completes the sentence that describes the home. */
export const HOME_QUESTIONS = [
  { id: 'heart', title: 'The heart of the home', options: [
    { name: 'Wide veranda', phrase: 'with a wide, shaded veranda' },
    { name: 'Planted courtyard', phrase: 'around a planted courtyard' },
    { name: 'Garden living room', phrase: 'with a living room that opens to the garden' },
  ] },
  { id: 'walls', title: 'Walls inside', options: [
    { name: 'Araish, polished lime', phrase: 'polished Araish lime walls' },
    { name: 'Soft lime plaster', phrase: 'soft lime plaster walls' },
    { name: 'Natural earth', phrase: 'natural earth walls' },
  ] },
  { id: 'floor', title: 'Floors', options: [
    { name: 'Red oxide', phrase: 'red oxide floors' },
    { name: 'Terracotta tiles', phrase: 'terracotta tile floors' },
    { name: 'Natural stone', phrase: 'natural stone floors' },
  ] },
] as const;
type QuestionId = (typeof HOME_QUESTIONS)[number]['id'];

type Extra = { name: string; img?: PhotoName };
export const HOME_EXTRAS: readonly Extra[] = [
  { name: 'Library and workstation', img: 'home-library' },
  { name: 'Open kitchen and dining', img: 'home-kitchen' },
  { name: 'Garden bath', img: 'home-bath' },
  { name: 'Steam shower' },
  { name: 'Guest room' },
  { name: 'Home theatre' },
  { name: 'Garden gazebo' },
];

export type HomeDesign = { house: string; extras: readonly string[] } & Record<QuestionId, string>;
export const DEFAULT_HOME: HomeDesign = {
  house: 'Terracotta house', heart: 'Wide veranda', walls: 'Araish, polished lime', floor: 'Red oxide', extras: ['Library and workstation', 'Open kitchen and dining'],
};

export const houseOf = (home: HomeDesign) => HOUSES.find(({ name }) => name === home.house) ?? HOUSES[0]!;

export function homeSentence(home: HomeDesign) {
  const [heart, walls, floor] = HOME_QUESTIONS.map(({ id, options }) => (options.find(({ name }) => name === home[id]) ?? options[0]).phrase);
  return `A ${houseOf(home).name.toLowerCase()} ${heart}. It has ${walls} and ${floor}.`;
}

/** One line for the team's email. */
export const homeText = (id: PlotId, home: HomeDesign) => {
  const { size, place, home: area } = plotOf(id);
  return `${size} (${place}), home covering ${area}. ${homeSentence(home)} Solar-ready.${home.extras.length ? ` Also: ${home.extras.join(', ')}.` : ''}`;
};
