import Link from 'next/link';

/** The logo takes the colour of the text around it, so it works on photos and on light backgrounds. */
function BrandLogo({ tagline }: { tagline?: boolean }) {
  return <span role="img" aria-label="Vanaprastha.life" className={tagline ? 'brand-logo with-tagline' : 'brand-logo'} />;
}

export function Brand({ tagline }: { tagline?: boolean }) {
  return <Link href="/" className="brand" aria-label="Vanaprastha home"><BrandLogo tagline={tagline} /></Link>;
}
