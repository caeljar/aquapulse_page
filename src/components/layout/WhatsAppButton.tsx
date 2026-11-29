import Button from '@/components/ui/Button';
import whatsAppLogoUrl from '@/assets/logo_whatsapp.svg';
import { useContent } from '@/context/ContentContext';

export default function WhatsAppButton() {
  const { site } = useContent();

  return (
    <Button href={site.waLink} className="wa" rel="noopener">
      <img src={whatsAppLogoUrl} alt="" width={20} height={20} aria-hidden="true" />
      {site.whatsappButtonLabel}
    </Button>
  );
}
