import { PageLink } from './PageLink';
import { Photo } from './Photo';

export function StudioLinks() {
  return (
    <div className="fork below">
      <PageLink href="/farm-studio" className="f-member"><Photo img="farm-overview" alt="" /><h3>Farm Studio</h3><p>Choose your trees, vegetables and berries, and see your farm take shape.</p><span className="go">Design your farm</span></PageLink>
      <PageLink href="/home-studio" className="f-dev"><Photo img="home-rammed-earth" alt="" /><h3>Home Studio</h3><p>Choose a terracotta, rammed earth or mud house, and the finishes you like.</p><span className="go">Design your home</span></PageLink>
    </div>
  );
}
