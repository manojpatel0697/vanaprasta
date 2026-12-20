export const CONCEPT_SECTIONS = [
  { id: 'philosophy', label: 'Prakriti philosophy' },
  { id: 'founding', label: 'Founding philosophy' },
  { id: 'verticals', label: 'Life @ Vanaprastha' },
  { id: 'net-zero', label: 'Net zero' },
  { id: 'earth-nest', label: 'Earth Nest homes' },
] as const;

export const NET_ZERO = [
  { img: 'solar', alt: 'Solar panels on the tiled roof of a farm cottage', title: 'Solar energy', text: 'Rooftop and ground-mounted solar panels are planned to power the community.' },
  { img: 'solar-floating', alt: 'A raft of solar panels on a village lake', title: 'Floating solar', text: 'Panels on the central lake would make clean energy and shade the water, so less of it evaporates in the dry season.' },
  { img: 'solar-lights', alt: 'A garden path lit by solar street lights at dusk', title: 'Solar street lights', text: 'LED lights that charge by day are planned for the paths, lanes and common areas.' },
  { img: 'rainwater', alt: 'Rain running from a tiled roof into a storage tank', title: 'Rainwater harvesting', text: 'Rooftops and paths are planned to lead rain into storage tanks and recharge pits, with the lake as the main reservoir.' },
  { img: 'biogas', alt: 'A small biogas dome beside a cattle shed', title: 'Biogas plant', text: 'Waste from the kitchen, dairy and farm would become gas for cooking, and what is left would feed the fields.' },
  { img: 'biochar', alt: 'Hands holding dark soil mixed with biochar', title: 'Biochar and carbon', text: 'Crop residues that might be burned would become biochar, which returns to the soil and keeps carbon there.' },
] as const;
