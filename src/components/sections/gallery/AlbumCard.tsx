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
  const dateText = formatDate(album.date, album.year);
  const photoCount = album.photos.length;
  const countText = photoCount === 1 ? '1 foto' : `${photoCount} fotos`;

  return (
    <Reveal i={index} className="album-reveal">
      <button
        type="button"
        className="album-card"
        onClick={(e) => onOpen(e.currentTarget)}
        aria-label={`${album.title}, ${season.label}, ${dateText}, ${countText}`}
      >
        <div className={`album-cover${coverUrl ? '' : ` album-ph ${season.className}`}`}>
          {coverUrl ? (
            <img src={coverUrl} alt="" loading="lazy" />
          ) : (
            <span className="album-ph-label" aria-hidden="true">
              {album.title}
            </span>
          )}
          <span className="album-badge">{season.label}</span>
        </div>

        <div className="album-body">
          <h3 className="album-title">{album.title}</h3>
          <p className="album-meta">
            {dateText} · {countText}
          </p>
          <span className="album-cta" aria-hidden="true">
            {viewLabel} →
          </span>
        </div>
      </button>
    </Reveal>
  );
}
