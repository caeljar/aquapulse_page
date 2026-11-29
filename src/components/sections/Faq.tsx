import FaqItem from './FaqItem';
import { useContent } from '@/context/ContentContext';

export default function Faq() {
  const { home } = useContent();
  const { faq } = home;

  return (
    <section className="sky faq pt-s" id="preguntas">
      <div className="wrap">
        <h2>{faq.title}</h2>
        {faq.intro && <p>{faq.intro}</p>}
        {faq.faqs.map((f) => (
          <FaqItem key={f._key ?? f.q} {...f} />
        ))}
      </div>
    </section>
  );
}
