import Reveal from '@/components/ui/Reveal';
import { useContent } from '@/context/ContentContext';

export default function TrustBar() {
  const { home } = useContent();
  const { trust } = home;

  return (
    <section className="trust" aria-label={trust.title}>
      <div className="wrap">
        <ul>
          {trust.items.map((item, i) => (
            <Reveal as="li" i={i} key={item._key ?? item.title}>
              <b>{item.title}</b>
              {item.subtitle}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
