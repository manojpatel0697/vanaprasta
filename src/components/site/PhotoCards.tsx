import type { PhotoName } from '@/lib/photos';
import { PageLink } from './PageLink';
import { Photo } from './Photo';

export type PhotoCard = { img: PhotoName; alt: string; title: string; text?: string; position?: string; link?: { href: string; label: string } };

export function PhotoCards({ items }: { items: readonly PhotoCard[] }) {
  return (
    <div className={items.some(({ text }) => text) ? 'photo-cards' : 'photo-cards titles'}>
      {items.map(({ img, alt, title, text, position, link }) => (
        <article className="photo-card" key={title}>
          <Photo img={img} alt={alt} sizes="(max-width: 700px) 50vw, 33vw" style={{ objectPosition: position }} />
          <div><h3>{title}</h3>{text && <p>{text}</p>}{link && <PageLink className="card-link" href={link.href}>{link.label}</PageLink>}</div>
        </article>
      ))}
    </div>
  );
}
