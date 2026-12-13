import Logo from './Logo';
import Button from '@/components/ui/Button';
import { useContent } from '@/context/ContentContext';

export default function Header() {
  const { site, home, albums } = useContent();
  const showOffers = home.offers.enabled;
  const showEvents = home.gallery.enabled && albums.length > 0;

  const navItems = site.nav.filter((item) => {
    if (item.href === '#ofertas' && !showOffers) return false;
    if (item.href === '#eventos' && !showEvents) return false;
    return true;
  });

  return (
    <header className="top">
      <div className="wrap">
        <Logo />
        <nav aria-label="Principal">
          <ul>
            {navItems.map((n, i) => (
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
