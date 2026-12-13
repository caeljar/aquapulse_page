import { Fragment, type ReactNode } from 'react';
import Reveal from '@/components/ui/Reveal';
import { useContent } from '@/context/ContentContext';
import type { PortableTextBlock, PortableTextMarkDef } from '@/types';

function renderSpan(
  text: string,
  marks: string[] = [],
  markDefs: PortableTextMarkDef[] = [],
  key: string,
): ReactNode {
  return marks.reduce<ReactNode>((acc, mark) => {
    if (mark === 'strong') return <strong key={`${key}-strong`}>{acc}</strong>;
    if (mark === 'em') return <em key={`${key}-em`}>{acc}</em>;
    const def = markDefs.find((d) => d._key === mark);
    if (def?._type === 'link' && def.href) {
      return (
        <a key={`${key}-link`} href={def.href} rel="noopener noreferrer">
          {acc}
        </a>
      );
    }
    return acc;
  }, text);
}

function renderPortableBlock(block: PortableTextBlock, idx: number): ReactNode {
  const key = block._key ?? `block-${idx}`;
  const children = (block.children ?? []).map((span, sIdx) => (
    <Fragment key={span._key ?? `${key}-span-${sIdx}`}>
      {renderSpan(span.text ?? '', span.marks, block.markDefs, `${key}-${sIdx}`)}
    </Fragment>
  ));

  switch (block.style) {
    case 'h3':
      return <h3 key={key}>{children}</h3>;
    case 'h4':
      return <h4 key={key}>{children}</h4>;
    case 'blockquote':
      return <blockquote key={key}>{children}</blockquote>;
    default:
      return (
        <p key={key} className="prose">
          {children}
        </p>
      );
  }
}

export default function About() {
  const { home } = useContent();
  const { about } = home;

  return (
    <section className="about pt-s" id="nosotros">
      <div className="wrap">
        <Reveal>
          <h2>{about.title}</h2>
          {about.body && about.body.length > 0
            ? about.body.map((block, i) => renderPortableBlock(block, i))
            : about.fallbackParagraphs.map((paragraph, i) => (
                <p key={i} className="prose">
                  {paragraph}
                </p>
              ))}
          {about.imageUrl && (
            <img
              className="about-img"
              src={about.imageUrl}
              alt={about.imageAlt || about.title}
              loading="lazy"
            />
          )}
        </Reveal>
        <ul className="vals">
          {about.values.map((v, i) => (
            <Reveal as="li" i={i} key={v._key ?? v.title}>
              <b>{v.title}</b>
              {v.description}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
