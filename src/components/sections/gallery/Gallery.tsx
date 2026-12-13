import { useCallback, useRef, useState } from 'react';
import { useContent } from '@/context/ContentContext';
import PhotoStrip from './PhotoStrip';
import AlbumCard from './AlbumCard';
import Lightbox from './Lightbox';

export default function Gallery() {
  const { home, albums } = useContent();
  const { gallery } = home;

  const [showAll, setShowAll] = useState(false);
  const [viewer, setViewer] = useState<{ albumIndex: number; photoIndex: number } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openViewer = useCallback((albumIndex: number, photoIndex: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setViewer({ albumIndex, photoIndex });
  }, []);

  const closeViewer = useCallback(() => {
    setViewer(null);
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener) {
      requestAnimationFrame(() => opener.focus());
    }
  }, []);

  if (albums.length === 0) return null;

  const visibleAlbums = showAll ? albums : albums.slice(0, gallery.maxAlbums);
  const hasMore = albums.length > gallery.maxAlbums;
  const activeAlbum = viewer ? albums[viewer.albumIndex] : undefined;

  return (
    <section className="sky pt-s gallery" id="eventos">
      <div className="wrap">
        <h2>{gallery.title}</h2>
        <p className="prose">{gallery.intro}</p>

        <PhotoStrip
          title={gallery.stripTitle}
          albums={albums}
          count={gallery.highlightCount}
          onSelect={openViewer}
        />

        <div className="album-grid">
          {visibleAlbums.map((album, i) => (
            <AlbumCard
              key={album._id}
              album={album}
              index={i}
              viewLabel={gallery.viewLabel}
              onOpen={(opener) => openViewer(i, 0, opener)}
            />
          ))}
        </div>

        {hasMore && (
          <div className="gallery-actions">
            <button
              type="button"
              className="btn btn-o gallery-more"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? gallery.showLessLabel : gallery.showAllLabel}
            </button>
          </div>
        )}
      </div>

      {viewer && activeAlbum && (
        <Lightbox
          album={activeAlbum}
          photoIndex={viewer.photoIndex}
          onChangeIndex={(nextIdx) =>
            setViewer((prev) => (prev ? { ...prev, photoIndex: nextIdx } : prev))
          }
          onClose={closeViewer}
        />
      )}
    </section>
  );
}
