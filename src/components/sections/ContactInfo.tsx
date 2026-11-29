import Button from '@/components/ui/Button';
import whatsAppLogoUrl from '@/assets/logo_whatsapp.svg';
import { useContent } from '@/context/ContentContext';

export default function ContactInfo() {
  const { site, home } = useContent();
  const a = site.address;

  return (
    <div>
      <iframe
        className="map"
        title={`Mapa de ${site.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={site.mapSrc}
      />
      <address>
        <strong>{site.name}</strong>
        <br />
        {a.street}, {a.colony}
        <br />
        {a.locality}, {a.region} {a.zip}
        <br />
        Tel. <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
      </address>
      <p>{site.hours}</p>
      <Button href={site.waLink} variant="o" rel="noopener">
        {home.contact.whatsappCta}{' '}
        <img src={whatsAppLogoUrl} alt="" width={20} height={20} aria-hidden="true" />
      </Button>
    </div>
  );
}
