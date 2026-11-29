import Button from '@/components/ui/Button';
import WaveDivider from '@/components/ui/WaveDivider';
import { useContent } from '@/context/ContentContext';

export default function Hero() {
  const { site, home } = useContent();
  const { hero } = home;

  return (
    <section className="hero navy" id="inicio">
      <div className="wrap">
        <div>
          <h1>
            <span>{hero.title}</span>
            {hero.titleHighlight && (
              <span>
                <em>{hero.titleHighlight}</em>
              </span>
            )}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="ctas">
            <Button href="#contacto">{hero.primaryCta}</Button>
            <Button href="#programas" variant="o">
              {hero.secondaryCta}
            </Button>
          </div>
          <span className="pill">
            <b>★ {site.rating.value}</b> · {site.rating.count} {hero.ratingSuffix}
          </span>
        </div>
        <aside className="ticket" aria-label={hero.ticket.title}>
          <span className="eyebrow">{hero.ticket.eyebrow}</span>
          <b>{hero.ticket.title}</b>
          <p>{hero.ticket.text}</p>
          <Button href="#contacto">{hero.ticket.cta}</Button>
          <small>{hero.ticket.note}</small>
        </aside>
      </div>
      <WaveDivider to="#fff" />
      <WaveDivider to="#fff" />
    </section>
  );
}
