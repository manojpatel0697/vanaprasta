import { BUSINESS, EXPLORE_LINKS, JOIN_LINKS, LEGAL_LINKS } from '@/content/site';
import { Brand } from './Brand';
import { CookieSettings } from './CookieConsent';
import { EmailLink } from './EmailLink';
import { InstagramLink } from './InstagramLink';
import { CurrentYear } from './CurrentYear';
import { PageLink } from './PageLink';
import { PhoneItem } from './PhoneLinks';

const LinkList = ({ links }: { links: readonly { href: string; label: string }[] }) => (
  <ul>{links.map(({ href, label }) => <li key={href}><PageLink href={href}>{label}</PageLink></li>)}</ul>
);

/** The ad landing pages use the short version, so visitors stay on the form. */
export function SiteFooter({ withLinks }: { withLinks?: boolean }) {
  return (
    <footer>
      <div className={withLinks ? 'wrap full' : 'wrap'}>
        <div><Brand tagline /><p>A replicable model for like-minded farming communities. A concept by Sathyakkam V.</p></div>
        {withLinks && (
          <>
            <div className="explore"><h2>Explore</h2><LinkList links={EXPLORE_LINKS} /></div>
            <div><h2>Take part</h2><LinkList links={JOIN_LINKS} /></div>
            <div><h2>Talk to us</h2><ul><PhoneItem /><li><EmailLink /></li><li><InstagramLink /></li></ul></div>
          </>
        )}
        <div className="legal-links">{LEGAL_LINKS.map(({ href, label }) => <PageLink key={href} href={href}>{label}</PageLink>)}<CookieSettings /></div>
        <p className="copy">&copy; <CurrentYear built={new Date().getFullYear()} /> {BUSINESS.legalName}. Images are illustrative and show the intended way of life, not a finished project.{BUSINESS.reraNumber && ` RERA registration: ${BUSINESS.reraNumber}.`}</p>
      </div>
    </footer>
  );
}
