import Reveal from '@/components/ui/Reveal';
import { useContent } from '@/context/ContentContext';

export default function Facilities() {
  const { home } = useContent();
  const { facilities } = home;

  return (
    <section id="instalaciones">
      <div className="wrap">
        <h2>{facilities.title}</h2>
        <p>{facilities.intro}</p>
        <div className="gal">
          {facilities.images.map((photo, i) => (
            <Reveal
              i={i}
              key={photo._key}
              className={photo.url ? 'ph has-img' : 'ph'}
            >
              {photo.url ? (
                <img src={photo.url} alt={photo.alt} loading="lazy" />
              ) : (
                photo.caption
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
