import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { useContent } from '@/context/ContentContext';

export default function Testimonials() {
  const { site, home } = useContent();
  const { testimonials } = home;

  return (
    <section className="navy pt-s" id="opiniones">
      <div className="wrap">
        <h2>{testimonials.title}</h2>
        <div className="q">
          {testimonials.testimonials.map((t, i) => (
            <Reveal as="blockquote" i={i} key={t._key ?? t.author}>
              <p>“{t.quote}”</p>
              <footer>{t.author}</footer>
            </Reveal>
          ))}
        </div>
        <div className="g">
          <b>{site.rating.value} ★</b>
          <span>
            {site.rating.count} {testimonials.ratingSuffix}
          </span>
          <Button href={site.reviewsUrl} variant="o" rel="noopener">
            {testimonials.reviewCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
