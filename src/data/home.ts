import { site, nav } from '@/data/site';
import { programs } from '@/data/programs';
import { mainOffer, otherOffers } from '@/data/offers';
import { testimonials } from '@/data/testimonials';
import { faqs } from '@/data/faqs';
import { fallbackAlbums } from '@/data/albums';
import type { HomeContent, LandingContent, SiteConfig } from '@/types';

const DEFAULT_SEO_URL = 'https://www.clubazulejo.com';

export const defaultSiteConfig: SiteConfig = {
  url: site.url,
  name: site.name,
  short: site.short,
  subtitle: 'Escuela de Natación',
  logoAlt: site.short,
  phone: site.phone,
  phoneHref: site.phoneHref,
  whatsapp: site.whatsapp,
  whatsappText: site.whatsappText,
  whatsappButtonLabel: 'WhatsApp',
  waLink: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText)}`,
  email: 'recepcion@clubazulejo.com',
  hours: site.hours,
  address: { ...site.address },
  social: { ...site.social },
  reviewsUrl: site.reviewsUrl,
  rating: { ...site.rating },
  formAction: site.formAction,
  mapSrc: site.mapSrc,
  headerCta: 'Clase gratis',
  nav: nav.map((item, i) => ({ _key: `nav-${i}`, ...item })),
  footerDescription: 'Clases de natación para niños y adultos mayores en Lindavista, CDMX.',
  privacyLabel: 'Privacidad',
  loadingLabel: 'Cargando',
  seo: {
    metaTitle: 'Club Azulejo | Escuela de natación en Lindavista, CDMX',
    metaDescription:
      'Escuela de natación en Lindavista, CDMX: clases para preescolares, niños y AquaBienestar para adultos mayores. Reserva tu clase muestra gratis.',
    ogImage: `${DEFAULT_SEO_URL}/favicon.ico`,
  },
};

export const defaultHomeContent: HomeContent = {
  hero: {
    title: 'Escuela de natación en Lindavista, CDMX:',
    titleHighlight: 'clases para niños y adultos mayores',
    lead: 'En Club Azulejo aprendes a nadar paso a paso, en un ambiente familiar y cuidado. Programas para preescolares, niños y AquaBienestar para adultos mayores.',
    primaryCta: 'Reservar clase muestra gratis',
    secondaryCta: 'Ver programas',
    ratingSuffix: 'opiniones en Google',
    ticket: {
      eyebrow: '¿PRIMERA VEZ EN EL CLUB?',
      title: 'Clase muestra gratuita',
      text: 'Conoce la alberca, al equipo y el programa ideal para ti o tu familia, sin compromiso.',
      cta: 'Reservar mi lugar',
      note: 'Recepción te responde en menos de 30 minutos.',
    },
  },
  trust: {
    title: 'Por qué elegirnos',
    items: [
      {
        _key: 'trust-0',
        title: `${site.rating.value} ★ en Google`,
        subtitle: `${site.rating.count} opiniones de familias`,
      },
      {
        _key: 'trust-1',
        title: 'Clase muestra gratis',
        subtitle: 'Sin compromiso',
      },
      {
        _key: 'trust-2',
        title: 'Respuesta en 30 min',
        subtitle: 'Recepción en horario de atención',
      },
    ],
  },
  facilities: {
    title: 'Instalaciones de nuestra escuela de natación en Lindavista',
    intro:
      '[Describe la alberca: medidas, profundidades, vestidores, área para familias, estacionamiento. Texto pendiente del club.]',
    images: [
      {
        _key: 'photo-0',
        alt: 'Alberca principal',
        caption: 'Alberca principal climatizada todo el año',
        placeholder: '[Foto: alberca principal]',
      },
      {
        _key: 'photo-1',
        alt: 'Vestidores',
        caption: 'Vestidores amplios y seguros para familias',
        placeholder: '[Foto: vestidores]',
      },
      {
        _key: 'photo-2',
        alt: 'Área de espera',
        caption: 'Área de espera con vista directa a la alberca',
        placeholder: '[Foto: área de espera]',
      },
    ],
    showMoreLabel: 'Ver más',
    showLessLabel: 'Ver menos',
  },
  programs: {
    title: 'Programas de natación para niños y adultos mayores',
    intro: 'Grupos por edad y nivel. Si no sabes cuál elegir, te orientamos en la clase muestra.',
    cardCta: 'Reservar clase',
    programs: programs.map((p, i) => ({ _key: `program-${i}`, ...p })),
  },
  offers: {
    enabled: true,
    title: 'Ofertas y promociones del Club Azulejo',
    mainOffer: { _key: 'offer-main', ...mainOffer, isMain: true },
    otherOffers: otherOffers.map((o, i) => ({ _key: `offer-${i}`, ...o })),
  },
  gallery: {
    enabled: true,
    title: 'Eventos en el Club Azulejo',
    intro:
      'Navidad, Día de Muertos, Amor y Amistad y nuestras muestras en la alberca: revive los momentos que compartimos en familia.',
    stripTitle: 'Así se vive un evento',
    viewLabel: 'Ver álbum',
    showAllLabel: 'Ver todos los álbumes',
    showLessLabel: 'Ver menos',
    maxAlbums: 3,
    highlightCount: 8,
  },
  testimonials: {
    title: 'Lo que dicen las familias del Club Azulejo',
    ratingSuffix: 'opiniones en Google',
    reviewCta: 'Deja tu reseña',
    testimonials: testimonials.map((t, i) => ({ _key: `testimonial-${i}`, ...t })),
  },
  about: {
    title: 'Club Azulejo, escuela de natación en Lindavista',
    fallbackParagraphs: [
      '[Historia del club: cuándo nació, quién lo fundó y qué lo mueve. Texto pendiente del cliente.]',
      'Enseñamos natación a niños y adultos mayores de la colonia Lindavista y de toda la alcaldía Gustavo A. Madero.',
    ],
    values: [
      {
        _key: 'val-0',
        title: 'Ambiente familiar',
        description: 'Un lugar cercano donde todos te conocen por tu nombre.',
      },
      {
        _key: 'val-1',
        title: 'Atención por nivel',
        description: 'Grupos organizados por edad y avance. [Confirmar tamaño de grupo.]',
      },
      {
        _key: 'val-2',
        title: 'AquaBienestar',
        description: 'Un programa pensado para los adultos mayores, a su ritmo.',
      },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre las clases de natación',
    faqs: faqs.map((f, i) => ({ _key: `faq-${i}`, ...f })),
  },
  contact: {
    title: 'Contacta al Club Azulejo, escuela de natación en Lindavista',
    intro:
      'Reserva tu clase muestra gratis. Recepción te responde en menos de 30 minutos en horario de atención.',
    form: {
      nameLabel: 'Nombre',
      phoneLabel: 'Teléfono o WhatsApp',
      emailLabel: 'Correo electrónico',
      programLabel: 'Me interesa',
      programPlaceholder: 'Selecciona una opción',
      programOptions: [
        'Preescolares (3 a 6 años)',
        'Niños (6 a 10 años)',
        'AquaBienestar (adultos mayores)',
        'Aún no sé, necesito orientación',
      ],
      ageLabel: 'Edad de quien va a nadar',
      messageLabel: 'Mensaje (opcional)',
      submitLabel: 'Reservar mi clase gratis',
      privacyNote: 'Usamos tus datos solo para contactarte sobre tu clase.',
      privacyLinkLabel: 'Aviso de privacidad',
    },
    whatsappCta: 'Escribir por WhatsApp',
  },
};

export const defaultLandingContent: LandingContent = {
  site: defaultSiteConfig,
  home: defaultHomeContent,
  albums: fallbackAlbums,
  source: 'fallback',
};
