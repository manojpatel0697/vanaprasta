import type { PhotoCard } from '@/components/site/PhotoCards';
import type { VideoTour } from '@/components/site/VideoTours';

export const KALARI_SECTIONS = [
  { id: 'warrior', label: 'The warrior within' },
  { id: 'practice', label: 'The practice' },
  { id: 'any-age', label: 'Seven or seventy' },
  { id: 'wellness', label: 'Siddha & massage' },
  { id: 'films', label: 'Films' },
] as const;

export const KALARI_FACTS = [
  { value: '2 acres', label: 'proposed for the centre' },
  { value: 'Every age', label: 'from seven to seventy' },
  { value: 'Your pace', label: 'under a teacher’s guidance' },
  { value: 'Body and mind', label: 'courage, discipline and calm' },
] as const;

export const KALARI_VALUES = [
  { title: 'Courage', text: 'Facing fears, weaknesses and limits, rather than other people.' },
  { title: 'Self-discipline', text: 'Steady practice that carries into the rest of the day.' },
  { title: 'Patience', text: 'Progress that comes with time, not with competition.' },
  { title: 'Mental resilience', text: 'Staying calm and steady when things do not go your way.' },
  { title: 'Emotional balance', text: 'Choosing how to respond when life gets hard.' },
  { title: 'Restraint and humility', text: 'Knowing your strength, and the power of not using it.' },
] as const;

export const KALARI_PRACTICE: PhotoCard[] = [
  { img: 'kalari-gada', alt: 'Two older adults balancing on one leg with wooden maces, beside a teacher', title: 'Strength at every age', text: 'Gada conditioning for balance, core strength and confidence.' },
  { img: 'kalari-young', alt: 'Children and teenagers standing with wooden sticks in front of their teacher', title: 'The young warrior', text: 'Age-appropriate movement builds coordination, patience and focus.' },
  { img: 'kalari-archery', alt: 'A young woman and an older man drawing bows towards a straw target', title: 'Dhanurvidya', text: 'Traditional archery. Stillness before action, with concentration and precision.' },
  { img: 'kalari-conditioning', alt: 'A teacher watching a student train against a padded post', title: 'Strength with control', text: 'Traditional physical conditioning, under the guidance of a teacher.' },
  { img: 'kalari-shakti', alt: 'Women of different ages stretching and balancing in an open training hall', title: 'Shakti', text: 'Courage, confidence and self-defence for women, and the strength to shape their own lives.' },
];

export const KALARI_WELLNESS: PhotoCard[] = [
  { img: 'kalari-oils', alt: 'A man grinding herbs with a stone mortar beside brass vessels', title: 'Siddha treatment', text: 'Traditional Siddha therapies with time-honoured oils and botanicals, under qualified guidance.' },
  { img: 'kalari-uzhichil', alt: 'A woman giving another woman a shoulder massage', title: 'Kalari massage', text: 'Kalari Uzhichil, the traditional Kalari massage, with Marma therapies.' },
  { img: 'kalari-herbs', alt: 'An older man holding a medicinal plant in a herb garden', title: 'The medicinal herb garden', text: 'Medicinal plants grown on site for the Siddha oils and treatments.' },
];

export const KALARI_FILMS: VideoTour[] = [
  { file: 'kalari-film', cover: 'kalari-film-cover', title: 'Kalari Village', text: 'The forms, the training and the wellness practices we plan for. Made by computer. About 2 minutes.' },
  { file: 'kalari-collab', cover: 'kalari-collab-cover', title: 'Why Kalari?', text: 'Curly Gurly’s collab with Life @ Vanaprastha. 38 seconds.' },
];
