import ProgramCard from './ProgramCard';
import { useContent } from '@/context/ContentContext';

export default function Programs() {
  const { home } = useContent();
  const { programs } = home;

  return (
    <section className="sky pt-s" id="programas">
      <div className="wrap">
        <h2>{programs.title}</h2>
        <p>{programs.intro}</p>
        <div className="cards">
          {programs.programs.map((p, i) => (
            <ProgramCard
              key={p._key ?? p.title}
              program={p}
              index={i}
              ctaLabel={programs.cardCta}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
