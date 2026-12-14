export interface Program {
  _key?: string;
  age: string;
  title: string;
  text: string;
  price: string;
  schedule: string;
  featured?: boolean;
  tag?: string;
  order?: number;
}

export interface Offer {
  _key?: string;
  title: string;
  text: string;
  cta?: string;
  isMain?: boolean;
  order?: number;
}

export interface Testimonial {
  _key?: string;
  quote: string;
  author: string;
  order?: number;
}

export interface FaqEntry {
  _key?: string;
  q: string;
  a: string;
  order?: number;
}

export interface SanityImageAssetRef {
  _id?: string | null;
  _ref?: string;
  url?: string | null;
  metadata?: {
    lqip?: string | null;
    dimensions?: {
      width?: number | null;
      height?: number | null;
    } | null;
  } | null;
}

export interface SanityImageField {
  _key?: string;
  _type?: 'image';
  asset?: SanityImageAssetRef | null;
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  } | null;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  } | null;
  alt?: string;
  caption?: string;
}

export interface PortableTextSpan {
  _key?: string;
  _type: 'span';
  text?: string;
  marks?: string[];
}

export interface PortableTextMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

export interface PortableTextBlock {
  _key?: string;
  _type: 'block';
  style?: string;
  children?: PortableTextSpan[];
  markDefs?: PortableTextMarkDef[];
}

export interface NavItem {
  _key?: string;
  href: string;
  label: string;
}

export interface SiteSeo {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
}

export interface SiteConfig {
  url: string;
  name: string;
  short: string;
  subtitle: string;
  logoUrl?: string;
  logoAlt: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappText: string;
  whatsappButtonLabel: string;
  waLink: string;
  email: string;
  hours: string;
  address: {
    street: string;
    colony: string;
    locality: string;
    region: string;
    zip: string;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  reviewsUrl: string;
  rating: {
    value: string;
    count: number;
  };
  formAction: string;
  mapSrc: string;
  headerCta: string;
  nav: NavItem[];
  footerDescription: string;
  privacyLabel: string;
  loadingLabel: string;
  seo: SiteSeo;
}

export interface HeroContent {
  title: string;
  titleHighlight: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  ratingSuffix: string;
  ticket: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    note: string;
  };
}

export interface TrustItem {
  _key?: string;
  title: string;
  subtitle: string;
}

export interface TrustContent {
  title: string;
  items: TrustItem[];
}

export interface FacilityPhoto {
  _key: string;
  url?: string;
  alt: string;
  caption?: string;
  placeholder?: string;
  objectPosition?: string;
}

export interface FacilitiesContent {
  title: string;
  intro: string;
  images: FacilityPhoto[];
  showMoreLabel: string;
  showLessLabel: string;
}

export interface ProgramsContent {
  title: string;
  intro: string;
  cardCta: string;
  programs: Program[];
}

export interface OffersContent {
  enabled: boolean;
  title: string;
  intro?: string;
  mainOffer: Offer;
  otherOffers: Offer[];
}

export interface TestimonialsContent {
  title: string;
  ratingSuffix: string;
  reviewCta: string;
  testimonials: Testimonial[];
}

export interface AboutValue {
  _key?: string;
  title: string;
  description: string;
}

export interface AboutContent {
  title: string;
  body?: PortableTextBlock[];
  fallbackParagraphs: string[];
  values: AboutValue[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface FaqContent {
  title: string;
  intro?: string;
  faqs: FaqEntry[];
}

export interface ContactContent {
  title: string;
  intro: string;
  formTitle?: string;
  form: {
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    programLabel: string;
    programPlaceholder: string;
    programOptions: string[];
    ageLabel: string;
    messageLabel: string;
    submitLabel: string;
    privacyNote: string;
    privacyLinkLabel: string;
  };
  whatsappCta: string;
}

export type Season = 'amor-amistad' | 'dia-de-muertos' | 'navidad' | 'otro';

export interface AlbumPhoto {
  _key?: string;
  url?: string;
  alt?: string;
  caption?: string;
  w?: number;
  h?: number;
}

export interface Album {
  _id: string;
  title: string;
  season: Season;
  year: number;
  date?: string;
  description?: string;
  cover?: AlbumPhoto;
  photos: AlbumPhoto[];
}

export interface GallerySection {
  enabled: boolean;
  title: string;
  intro: string;
  stripTitle: string;
  viewLabel: string;
  showAllLabel: string;
  showLessLabel: string;
  maxAlbums: number;
  highlightCount: number;
}

export interface HomeContent {
  hero: HeroContent;
  trust: TrustContent;
  facilities: FacilitiesContent;
  programs: ProgramsContent;
  offers: OffersContent;
  gallery: GallerySection;
  testimonials: TestimonialsContent;
  about: AboutContent;
  faq: FaqContent;
  contact: ContactContent;
}

export interface LandingContent {
  site: SiteConfig;
  home: HomeContent;
  albums: Album[];
  source?: 'sanity' | 'fallback';
}
