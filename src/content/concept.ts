export const CONCEPT_SECTIONS = [
  { id: 'philosophy', label: 'Prakriti philosophy' },
  { id: 'together', label: 'Living together' },
  { id: 'verticals', label: 'Ten verticals' },
  { id: 'net-zero', label: 'Net zero' },
  { id: 'certification', label: 'Certification' },
  { id: 'earth-nest', label: 'Earth Nest homes' },
] as const;

export const TOGETHER = [
  { title: 'Live together', text: 'A village where neighbours know each other, children learn from elders, and people help one another without giving up their privacy.' },
  { title: 'Grow old together', text: 'You do not have to arrive retired. Come while you are still working, get to know the people and the place, and settle in at your own pace.' },
  { title: 'Earn together', text: 'If you want to try something new, explore ideas with neighbours, farmers and local women, through growing, food processing or the village market. It is optional, and no income is promised.' },
] as const;

export const CERTIFICATION_STEPS = [
  { title: 'Follow the standard', text: 'We plan to design the project using the Living Building Challenge guidelines, with net zero as the goal.' },
  { title: 'Earn the certification', text: 'The finished project is then assessed against the standard on how it really performs.' },
  { title: 'Audit the carbon', text: 'A carbon audit follows, to measure our footprint and find out how many carbon credits the project could earn.' },
] as const;

export const NET_ZERO = [
  { img: 'solar', alt: 'Solar panels on the tiled roof of a farm cottage', title: 'Solar energy', text: 'Rooftop and ground-mounted solar panels power the community.' },
  { img: 'solar-floating', alt: 'A raft of solar panels on a village lake', title: 'Floating solar', text: 'Panels on the central lake make clean energy and shade the water, so less of it evaporates in the dry season.' },
  { img: 'solar-lights', alt: 'A garden path lit by solar street lights at dusk', title: 'Solar street lights', text: 'Paths, lanes and common areas are lit by LED lights that charge by day and glow through the night.' },
  { img: 'rainwater', alt: 'Rain running from a tiled roof into a storage tank', title: 'Rainwater harvesting', text: 'Rooftops and paths lead rain into storage tanks and recharge pits. The lake is the main reservoir.' },
  { img: 'biogas', alt: 'A small biogas dome beside a cattle shed', title: 'Biogas plant', text: 'Waste from the kitchen, dairy and farm becomes gas for cooking. What is left feeds the fields.' },
  { img: 'biochar', alt: 'Hands holding dark soil mixed with biochar', title: 'Biochar and carbon', text: 'Crop residues that would be burned become biochar, which returns to the soil and keeps carbon there.' },
] as const;
