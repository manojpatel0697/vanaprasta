import { FIRST_PROJECT } from '@/content/site';
import { PageLink } from './PageLink';
import { Photo } from './Photo';

export function FirstProject() {
  return (
    <article className="proj first">
      <Photo img="eco-village" alt="Tiled farm homes among trees around a lake, seen from above" style={{ objectPosition: '50% 35%' }} sizes="(max-width: 1240px) 100vw, 1200px" />
      <div><span className="tba">At the planning stage</span><span className="size">{FIRST_PROJECT.name}</span><p>{FIRST_PROJECT.size}. Location to be announced.</p><PageLink className="btn btn-primary" href="/eco-village">Explore the village</PageLink></div>
    </article>
  );
}
