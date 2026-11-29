import { useContent } from '@/context/ContentContext';

export default function Footer() {
  const { site } = useContent();

  return (
    <footer className="site">
      <div className="wrap">
        <p>
          <strong>{site.name}</strong>
          <br />
          {site.footerDescription}
        </p>
        <p>
          {site.address.street}, {site.address.locality}
          <br />
          <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
        </p>
        <p>
          <a href={site.social.instagram} target='_blank' rel="noopener noreferrer">
            Instagram
          </a>{' '}
          ·{' '}
          <a href={site.social.facebook} target='_blank' rel="noopener noreferrer">
            Facebook
          </a>{' '}
          · <a href="/aviso-de-privacidad/">{site.privacyLabel}</a>
        </p>
      </div>
    </footer>
  );
}
