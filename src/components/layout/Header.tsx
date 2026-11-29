import Logo from './Logo';
import Button from '@/components/ui/Button';
import { useContent } from '@/context/ContentContext';

export default function Header() {
  const { site } = useContent();

  return (
    <header className="top">
      <div className="wrap">
        <Logo />
        <nav aria-label="Principal">
          <ul>
            {site.nav.map((n, i) => (
              <li key={n._key ?? `${n.href}-${i}`}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <Button href="#contacto">{site.headerCta}</Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
