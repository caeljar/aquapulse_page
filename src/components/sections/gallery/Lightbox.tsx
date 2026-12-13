import { useCallback, useEffect, useRef, type TouchEvent } from 'react';
import { cdnImg, SEASON_META } from '@/lib/gallery';
import type { Album } from '@/types';

interface LightboxProps {
  album: Album;
  photoIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

const SWIPE_THRESHOLD = 50;

export default function Lightbox({
  album,
  photoIndex,
  onChangeIndex,
  onClose,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const activeThumbRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = album.photos.length;
  const safeIndex = ((photoIndex % total) + total) % total;
  const photo = album.photos[safeIndex];
  const season = SEASON_META[album.season];
  const mainUrl = cdnImg(photo?.url, 1600);
  const mainAlt = photo?.alt || album.title;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    onChangeIndex((safeIndex - 1 + total) % total);
  }, [onChangeIndex, safeIndex, total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    onChangeIndex((safeIndex + 1) % total);
  }, [onChangeIndex, safeIndex, total]);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [goNext, goPrev, onClose]);

  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      inline: 'nearest',
      block: 'nearest',
    });
  }, [safeIndex]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    if (dx > 0) goPrev();
    else goNext();
  };

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-head">
          <div className="lightbox-heading">
            <h3 id="lightbox-title">{album.title}</h3>
            <span className="lightbox-count" aria-live="polite">
              {safeIndex + 1} / {total}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-close"
            aria-label="Cerrar visor"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div
          className="lightbox-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {total > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Foto anterior"
              onClick={goPrev}
            >
              ‹
            </button>
          )}

          <div className="lightbox-frame">
            {mainUrl ? (
              <img src={mainUrl} alt={mainAlt} />
            ) : (
              <div className={`lightbox-ph ${season.className}`} role="img" aria-label={mainAlt}>
                <span>{season.label}</span>
                <strong>{mainAlt}</strong>
              </div>
            )}
          </div>

          {total > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Foto siguiente"
              onClick={goNext}
            >
              ›
            </button>
          )}
        </div>

        {album.description && <p className="lightbox-desc prose">{album.description}</p>}

        {total > 1 && (
          <div className="lightbox-thumbs" role="tablist" aria-label="Miniaturas del álbum">
            {album.photos.map((p, idx) => {
              const thumbUrl = cdnImg(p.url, 160);
              const isActive = idx === safeIndex;
              return (
                <button
                  key={p._key ?? `${album._id}-thumb-${idx}`}
                  ref={isActive ? activeThumbRef : undefined}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver foto ${idx + 1} de ${total}`}
                  className={`lightbox-thumb${isActive ? ' active' : ''}${
                    thumbUrl ? '' : ` ${season.className}`
                  }`}
                  onClick={() => onChangeIndex(idx)}
                >
                  {thumbUrl ? (
                    <img src={thumbUrl} alt="" loading="lazy" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
