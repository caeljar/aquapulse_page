import Reveal from '@/components/ui/Reveal';
import { cdnImg, formatDate, SEASON_META } from '@/lib/gallery';
import type { Album } from '@/types';

interface AlbumCardProps {
  album: Album;
  index: number;
  viewLabel: string;
  onOpen: (opener: HTMLElement) => void;
}

export default function AlbumCard({ album, index, viewLabel, onOpen }: AlbumCardProps) {
  const season = SEASON_META[album.season];
  const coverPhoto = album.cover?.url ? album.cover : album.photos[0];
  const coverUrl = cdnImg(coverPhoto?.url, 720);
  const caption = album.cover?.caption || coverPhoto?.caption;
  const dateText = formatDate(album.date, album.year);
  const photoCount = album.photos.length;
  const countText = photoCount === 1 ? '1 foto' : `${photoCount} fotos`;

  return (
    <Reveal as="article" i={index} className="album-reveal">
      <div className="album-card">
        <figure className={`album-cover cap-fig${coverUrl ? '' : ` album-ph ${season.className}`}`}>
          {coverUrl ? (
            <img src={coverUrl} alt="" loading="lazy" />
          ) : (
            <span className="album-ph-label" aria-hidden="true">
              {album.title}
            </span>
          )}
          <span className="album-badge">{season.label}</span>
          {caption && <figcaption className="cap-overlay">{caption}</figcaption>}
        </figure>

        <div className="album-body">
          <h3 className="album-title">
            <button
              type="button"
              className="album-trigger"
              onClick={(e) => onOpen(e.currentTarget)}
              aria-label={`${album.title}, ${season.label}, ${dateText}, ${countText}`}
            >
              {album.title}
            </button>
          </h3>
          <p className="album-meta">
            {dateText} · {countText}
          </p>
          <span className="album-cta" aria-hidden="true">
            {viewLabel} →
          </span>
        </div>
      </div>
    </Reveal>
  );
}
