import { VIDEO_TOURS } from '@/content/eco-village';
import { type PhotoName, photoUrl } from '@/lib/photos';

export type VideoTour = { file: string; cover: PhotoName; title: string; text: string };

/** Nothing but the cover picture loads until the visitor presses play. Films with a soundtrack keep it. */
export function VideoTours({ items = VIDEO_TOURS, sound = false }: { items?: readonly VideoTour[]; sound?: boolean }) {
  return (
    <div className={items.length === 2 ? 'tours pair' : 'tours'}>
      {items.map(({ file, cover, title, text }) => (
        <figure key={file}>
          <video controls playsInline muted={!sound} preload="none" poster={photoUrl(cover)} aria-label={title}><source src={`/img/${file}.mp4`} type="video/mp4" /></video>
          <figcaption><b>{title}</b><span>{text}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
