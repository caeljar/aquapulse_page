import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { useContent } from '@/context/ContentContext';

const MOBILE_LIMIT = 5;

export default function Facilities() {
  const { home } = useContent();
  const { facilities } = home;
  const [expanded, setExpanded] = useState(false);

  const total = facilities.images.length;
  const dataCount = Math.min(Math.max(total, 1), 12);
  const hasExtra = total > MOBILE_LIMIT;

  return (
    <section id="instalaciones">
      <div className="wrap">
        <h2>{facilities.title}</h2>
        <p className="prose">{facilities.intro}</p>
        <div
          id="facilities-grid"
          className={`tile-wall${expanded ? ' is-expanded' : ''}`}
          data-count={dataCount}
        >
          {facilities.images.map((photo, i) => {
            const isExtra = i >= MOBILE_LIMIT;
            const classes = [
              'tile',
              'cap-fig',
              photo.url ? 'has-img' : 'tile-ph',
              isExtra ? 'tile-extra' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Reveal
                as="figure"
                i={i}
                threshold={0.01}
                rootMargin="0px 0px 80px 0px"
                key={photo._key}
                className={classes}
                tabIndex={photo.caption ? 0 : undefined}
              >
                {photo.url ? (
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    style={
                      photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined
                    }
                  />
                ) : (
                  <span className="tile-ph-label">{photo.placeholder || photo.alt}</span>
                )}
                {photo.caption && <figcaption className="cap-overlay">{photo.caption}</figcaption>}
              </Reveal>
            );
          })}
        </div>

        {hasExtra && (
          <div className="tile-toggle-wrap">
            <button
              type="button"
              className="btn btn-o tile-toggle"
              aria-expanded={expanded}
              aria-controls="facilities-grid"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? facilities.showLessLabel : facilities.showMoreLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
