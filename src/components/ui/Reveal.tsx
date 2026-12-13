import { useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  i?: number;
  threshold?: number;
  rootMargin?: string;
};

/** Wraps an element and triggers its fade-in reveal when it enters the viewport. */
export default function Reveal({
  as: Tag = 'div',
  i = 0,
  threshold = 0.15,
  rootMargin = '0px',
  className = '',
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold]);

  return (
    <Tag
      ref={ref}
      className={`rv ${className}`.trim()}
      style={{ '--i': i } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
