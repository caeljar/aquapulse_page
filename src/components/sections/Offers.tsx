import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { useContent } from '@/context/ContentContext';

export default function Offers() {
  const { home } = useContent();
  const { offers } = home;

  return (
    <section className="pt-s" id="ofertas">
      <div className="wrap">
        <h2>{offers.title}</h2>
        {offers.intro && <p className="prose">{offers.intro}</p>}
        <div className="offers">
          <Reveal className="offer big">
            <b>{offers.mainOffer.title}</b>
            <p className="prose">{offers.mainOffer.text}</p>
            <Button href="#contacto" variant="">
              {offers.mainOffer.cta ?? 'Reservar ahora'}
            </Button>
          </Reveal>
          {offers.otherOffers.map((o, i) => (
            <Reveal key={o._key ?? o.title} i={i + 1} className="offer">
              <h3>{o.title}</h3>
              <p className="prose">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
