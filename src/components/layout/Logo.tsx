import logoUrl from '@/assets/logo_club_azulejo_clean.webp';
import { useContent } from '@/context/ContentContext';

export default function Logo() {
  const { site } = useContent();
  const src = site.logoUrl || logoUrl;

  return (
    <a className="logo" href="#inicio" aria-label={`${site.short}, inicio`}>
      <img src={src} alt="" width={36} height={36} aria-hidden="true" />
      <span>
        <b>{site.short}</b>
        <small>{site.subtitle}</small>
      </span>
    </a>
  );
}
