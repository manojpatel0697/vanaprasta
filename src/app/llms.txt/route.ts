import { ARTICLES } from '@/content/journal';
import { MEMBER_FAQ } from '@/content/members';
import { CONTACT_EMAIL, INSTAGRAM, SITE_URL } from '@/content/site';

export const dynamic = 'force-static';

const PAGES = [
  ['/', 'Home', 'The 10 verticals of life at Vanaprastha, a day there, and the first village.'],
  ['/concept', 'Our concept', 'The Prakriti philosophy, the ten verticals and Earth Nest homes.'],
  ['/philosophy', 'Our philosophy', 'A modern village with an ancient soul, open to every faith and culture.'],
  ['/projects', 'Our Projects', 'The first village, and what else is planned at Vanaprastha.'],
  ['/eco-village', 'Eco Village', 'The first project: about 250 acres at Doddenahalli, Tumakuru, Karnataka, with miniature farms in four plot sizes, homes, a village square, an observatory and an Enchanted Forest of fireflies.'],
  ['/farm-studio', 'Farm Studio', 'Choose a plot size and plants, and see a farm take shape.'],
  ['/home-studio', 'Home Studio', 'Choose a terracotta, rammed earth or mud house and its rooms.'],
  ['/agri-startup-village', 'Agri Startup Village', 'A proposed food processing centre for enterprises by local women and farmers.'],
  ['/resort', 'Prakriti Resort', 'A proposed nature retreat on a working farm.'],
  ['/learning', 'Learning Beyond Classrooms', 'Proposed school visits led by farmers.'],
  ['/social-impact', 'Social impact', 'Training and shared enterprise for women and farmers.'],
  ['/kalari', 'Kalari Training & Wellness Centre', 'A proposed two-acre Kalaripayattu and wellness centre with Siddha treatment and Kalari massage, for every age from seven to seventy.'],
  ['/clinic', 'Namma Clinic', 'A proposed rural clinic for the community and neighbouring villages.'],
  ['/net-zero', 'Net zero', 'How the community plans to measure and cut its footprint.'],
  ['/journal', 'Journal', 'Notes on farming, homes and the way of living.'],
  ['/members', 'For members', 'Who it is for, common questions, and the interest list.'],
  ['/developers', 'License the model', 'Three levels of support for developers and landowners.'],
  ['/contact', 'Contact', 'Write to the team.'],
] as const;

/** A short guide to the site for AI assistants, see llmstxt.org. */
export function GET() {
  const link = ([path, name, text]: readonly [string, string, string]) => `- [${name}](${SITE_URL ?? ''}${path}): ${text}`;
  const text = [
    '# Vanaprastha', '',
    '> Vanaprastha is a planned farming community for people of every age, created as a concept by Sathyakkam V. It is at the planning stage and not built yet.', '',
    '## Pages', '', ...PAGES.map(link), '',
    '## Articles', '', ...ARTICLES.map(({ slug, title, summary }) => link([`/journal/${slug}`, title, summary])), '',
    '## Questions and answers', '', ...MEMBER_FAQ.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
    '## Contact', '', `- Email: ${CONTACT_EMAIL}`, `- Instagram: ${INSTAGRAM.url}`, '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
