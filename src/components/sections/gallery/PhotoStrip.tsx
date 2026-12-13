import { cdnImg, pickHighlights, SEASON_META } from '@/lib/gallery';
import type { Album } from '@/types';

interface PhotoStripProps {
  title: string;
  albums: Album[];
  count: number;
  onSelect: (albumIndex: number, photoIndex: number, opener: HTMLElement) => void;
}

export default function PhotoStrip({ title, albums, count, onSelect }: PhotoStripProps) {
  const highlights = pickHighlights(albums, count);
  if (highlights.length === 0) return null;

  return (
    <div className="gallery-strip-wrap">
      <h3 className="gallery-strip-title">{title}</h3>
      <div className="gallery-strip" role="list" aria-label={title}>
        {highlights.map((item) => {
          const src = cdnImg(item.photo.url, 480);
          const season = SEASON_META[item.album.season];
          const label =
            item.photo.caption ||
            item.photo.alt ||
            `${item.album.title} — foto ${item.photoIndex + 1}`;

          return (
            <figure
              key={item.key}
              role="listitem"
              className={`strip-item cap-fig${src ? '' : ` strip-ph ${season.className}`}`}
            >
              <button
                type="button"
                className="strip-trigger"
                aria-label={`Abrir ${label}`}
                onClick={(e) => onSelect(item.albumIndex, item.photoIndex, e.currentTarget)}
              >
                {src ? (
                  <img
                    src={src}
                    alt={item.photo.alt || item.album.title}
                    loading="lazy"
                    width={item.photo.w}
                    height={item.photo.h}
                  />
                ) : (
                  <span className="strip-ph-text">
                    <small>{season.label}</small>
                    <strong>{item.photo.alt || item.album.title}</strong>
                  </span>
                )}
              </button>
              {item.photo.caption && (
                <figcaption className="cap-overlay">{item.photo.caption}</figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </div>
  );
}
