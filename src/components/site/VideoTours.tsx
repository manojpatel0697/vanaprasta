import { VIDEO_TOURS } from '@/content/eco-village';
import { photoUrl } from '@/lib/photos';

/** Nothing but the cover picture loads until the visitor presses play. */
export function VideoTours() {
  return (
    <div className="tours">
      {VIDEO_TOURS.map(({ file, cover, title, text }) => (
        <figure key={file}>
          <video controls playsInline muted preload="none" poster={photoUrl(cover)} aria-label={title}><source src={`/img/${file}.mp4`} type="video/mp4" /></video>
          <figcaption><b>{title}</b><span>{text}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
