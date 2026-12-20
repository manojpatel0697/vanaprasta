export const LEARNING_SECTIONS = [
  { id: 'crop-cycles', label: 'Crop cycles' },
  { id: 'school-visits', label: 'School visits' },
  { id: 'farm-to-school', label: 'The farm at school' },
  { id: 'observatory', label: 'Observatory' },
  { id: 'camps', label: 'School camps' },
] as const;

export const CROP_CYCLE = [
  { title: 'Sow', text: 'Children prepare a bed with the farmer and plant the seeds.' },
  { title: 'Tend', text: 'They come back to water, weed, measure and note what has changed.' },
  { title: 'Harvest, then sow again', text: 'They pick and taste what they grew, then start the next cycle with what they have learned.' },
] as const;

export const BRING_THE_FARM = [
  { title: 'A farmer in the classroom', text: 'A local grower would visit with seeds, soil and seedlings for children to see, smell and touch.' },
  { title: 'A small bed at school', text: 'Where a school has the space and wants it, children could grow a few crops in their own grounds.' },
  { title: 'Lessons that join up', text: 'Teachers could link the crop to science, maths, language and cooking.' },
] as const;
