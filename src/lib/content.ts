import { defaultHomeContent, defaultLandingContent, defaultSiteConfig } from '@/data/home';
import { buildImageUrl, LANDING_QUERY, sanityClient } from '@/lib/sanity';
import type {
  AboutValue,
  Album,
  AlbumPhoto,
  FacilityPhoto,
  FaqEntry,
  HomeContent,
  LandingContent,
  NavItem,
  Offer,
  PortableTextBlock,
  Program,
  SanityImageField,
  Season,
  SiteConfig,
  Testimonial,
  TrustItem,
} from '@/types';

interface RawSiteSettings {
  url?: string | null;
  name?: string | null;
  short?: string | null;
  subtitle?: string | null;
  logo?: SanityImageField | null;
  phone?: string | null;
  phoneHref?: string | null;
  whatsapp?: string | null;
  whatsappText?: string | null;
  whatsappButtonLabel?: string | null;
  email?: string | null;
  hours?: string | null;
  address?: Partial<SiteConfig['address']> | null;
  social?: Partial<SiteConfig['social']> | null;
  reviewsUrl?: string | null;
  rating?: { value?: string | null; count?: number | null } | null;
  formAction?: string | null;
  mapSrc?: string | null;
  headerCta?: string | null;
  nav?: Array<Partial<NavItem>> | null;
  footerDescription?: string | null;
  privacyLabel?: string | null;
  loadingLabel?: string | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    ogImage?: SanityImageField | null;
  } | null;
}

interface RawHomePage {
  hero?: {
    title?: string | null;
    titleHighlight?: string | null;
    lead?: string | null;
    primaryCta?: string | null;
    secondaryCta?: string | null;
    ratingSuffix?: string | null;
    ticket?: {
      eyebrow?: string | null;
      title?: string | null;
      text?: string | null;
      cta?: string | null;
      note?: string | null;
    } | null;
  } | null;
  trust?: {
    title?: string | null;
    items?: Array<Partial<TrustItem>> | null;
  } | null;
  facilities?: {
    title?: string | null;
    intro?: string | null;
    showMoreLabel?: string | null;
    showLessLabel?: string | null;
    images?: Array<SanityImageField> | null;
  } | null;
  programs?: {
    title?: string | null;
    intro?: string | null;
    cardCta?: string | null;
    programs?: Array<Partial<Program>> | null;
  } | null;
  offers?: {
    enabled?: boolean | null;
    title?: string | null;
    intro?: string | null;
    offers?: Array<Partial<Offer>> | null;
  } | null;
  gallery?: {
    enabled?: boolean | null;
    title?: string | null;
    intro?: string | null;
    stripTitle?: string | null;
    viewLabel?: string | null;
    showAllLabel?: string | null;
    showLessLabel?: string | null;
    maxAlbums?: number | null;
    highlightCount?: number | null;
  } | null;
  testimonials?: {
    title?: string | null;
    ratingSuffix?: string | null;
    reviewCta?: string | null;
    testimonials?: Array<Partial<Testimonial>> | null;
  } | null;
  about?: {
    title?: string | null;
    body?: PortableTextBlock[] | null;
    values?: Array<Partial<AboutValue>> | null;
    image?: SanityImageField | null;
  } | null;
  faq?: {
    title?: string | null;
    intro?: string | null;
    faqs?: Array<Partial<FaqEntry>> | null;
  } | null;
  contact?: {
    title?: string | null;
    intro?: string | null;
    formTitle?: string | null;
    form?: {
      nameLabel?: string | null;
      phoneLabel?: string | null;
      emailLabel?: string | null;
      programLabel?: string | null;
      programPlaceholder?: string | null;
      programOptions?: Array<string | null> | null;
      ageLabel?: string | null;
      messageLabel?: string | null;
      submitLabel?: string | null;
      privacyNote?: string | null;
      privacyLinkLabel?: string | null;
    } | null;
    whatsappCta?: string | null;
  } | null;
}

interface RawAlbumPhoto {
  _key?: string | null;
  alt?: string | null;
  caption?: string | null;
  url?: string | null;
  w?: number | null;
  h?: number | null;
}

interface RawAlbum {
  _id?: string | null;
  title?: string | null;
  season?: string | null;
  year?: number | null;
  date?: string | null;
  description?: string | null;
  cover?: RawAlbumPhoto | null;
  photos?: Array<RawAlbumPhoto | null> | null;
}

export interface RawSanityLanding {
  site?: RawSiteSettings | null;
  home?: RawHomePage | null;
  albums?: Array<RawAlbum | null> | null;
}

function str(value: string | null | undefined, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;
}

function optStr(value: string | null | undefined): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function num(value: number | null | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function clampedInt(
  value: number | null | undefined,
  fallback: number,
  min: number,
  max: number,
): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

const VALID_SEASONS = new Set<Season>(['amor-amistad', 'dia-de-muertos', 'navidad', 'otro']);

function normalizeSeason(value: string | null | undefined): Season {
  return value && VALID_SEASONS.has(value as Season) ? (value as Season) : 'otro';
}

function normalizeAlbumPhoto(raw: RawAlbumPhoto | null | undefined, index?: number): AlbumPhoto | null {
  const url = optStr(raw?.url);
  if (!url) return null;
  return {
    _key: optStr(raw?._key) ?? (index !== undefined ? `photo-${index}` : undefined),
    url,
    alt: optStr(raw?.alt),
    caption: optStr(raw?.caption),
    w: typeof raw?.w === 'number' && Number.isFinite(raw.w) ? raw.w : undefined,
    h: typeof raw?.h === 'number' && Number.isFinite(raw.h) ? raw.h : undefined,
  };
}

function mergeAlbums(rawAlbums: Array<RawAlbum | null> | null | undefined): Album[] {
  return (rawAlbums ?? []).flatMap((album, idx) => {
    const title = optStr(album?.title);
    if (!title) return [];
    const photos = (album?.photos ?? []).flatMap((p, pIdx) => {
      const normalized = normalizeAlbumPhoto(p, pIdx);
      return normalized ? [normalized] : [];
    });
    if (photos.length === 0) return [];
    const cover = normalizeAlbumPhoto(album?.cover) ?? undefined;
    return [
      {
        _id: optStr(album?._id) ?? `album-${idx}`,
        title,
        season: normalizeSeason(album?.season),
        year: num(album?.year, new Date().getFullYear()),
        date: optStr(album?.date),
        description: optStr(album?.description),
        cover,
        photos,
      },
    ];
  });
}

function sortByOrder<T extends { order?: number }>(items: T[]): T[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const ao = typeof a.item.order === 'number' ? a.item.order : Number.MAX_SAFE_INTEGER;
      const bo = typeof b.item.order === 'number' ? b.item.order : Number.MAX_SAFE_INTEGER;
      return ao !== bo ? ao - bo : a.index - b.index;
    })
    .map(({ item }) => item);
}

function mergeSite(raw?: RawSiteSettings | null): SiteConfig {
  const d = defaultSiteConfig;
  const url = str(raw?.url, d.url).replace(/\/+$/, '');
  const whatsapp = str(raw?.whatsapp, d.whatsapp);
  const whatsappText = str(raw?.whatsappText, d.whatsappText);
  const validNav: NavItem[] = (raw?.nav ?? [])
    .filter((n): n is NavItem => Boolean(optStr(n?.label) && optStr(n?.href)))
    .map((n, i) => ({
      _key: n._key ?? `nav-${i}`,
      label: n.label.trim(),
      href: n.href.trim(),
    }));

  const logoUrl = buildImageUrl(raw?.logo, { width: 144, height: 144, fit: 'max' });
  const ogImageUrl = buildImageUrl(raw?.seo?.ogImage, { width: 1200, height: 630, fit: 'crop' });

  return {
    url,
    name: str(raw?.name, d.name),
    short: str(raw?.short, d.short),
    subtitle: str(raw?.subtitle, d.subtitle),
    logoUrl,
    logoAlt: str(raw?.logo?.alt, str(raw?.short, d.logoAlt)),
    phone: str(raw?.phone, d.phone),
    phoneHref: str(raw?.phoneHref, d.phoneHref),
    whatsapp,
    whatsappText,
    whatsappButtonLabel: str(raw?.whatsappButtonLabel, d.whatsappButtonLabel),
    waLink: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`,
    email: str(raw?.email, d.email),
    hours: str(raw?.hours, d.hours),
    address: {
      street: str(raw?.address?.street, d.address.street),
      colony: str(raw?.address?.colony, d.address.colony),
      locality: str(raw?.address?.locality, d.address.locality),
      region: str(raw?.address?.region, d.address.region),
      zip: str(raw?.address?.zip, d.address.zip),
    },
    social: {
      instagram: str(raw?.social?.instagram, d.social.instagram),
      facebook: str(raw?.social?.facebook, d.social.facebook),
    },
    reviewsUrl: str(raw?.reviewsUrl, d.reviewsUrl),
    rating: {
      value: str(raw?.rating?.value, d.rating.value),
      count: num(raw?.rating?.count, d.rating.count),
    },
    formAction: str(raw?.formAction, d.formAction),
    mapSrc: str(raw?.mapSrc, d.mapSrc),
    headerCta: str(raw?.headerCta, d.headerCta),
    nav: validNav.length > 0 ? validNav : d.nav,
    footerDescription: str(raw?.footerDescription, d.footerDescription),
    privacyLabel: str(raw?.privacyLabel, d.privacyLabel),
    loadingLabel: str(raw?.loadingLabel, d.loadingLabel),
    seo: {
      metaTitle: str(raw?.seo?.metaTitle, d.seo.metaTitle),
      metaDescription: str(raw?.seo?.metaDescription, d.seo.metaDescription),
      ogImage: ogImageUrl || d.seo.ogImage,
    },
  };
}

function mergeHome(raw: RawHomePage | null | undefined, mergedSite: SiteConfig): HomeContent {
  const d = defaultHomeContent;

  // Trust items (if Sanity has none, sync the rating fallback dynamically with mergedSite.rating)
  const rawTrustItems: TrustItem[] = (raw?.trust?.items ?? [])
    .filter((item) => Boolean(optStr(item?.title)))
    .map((item, i) => ({
      _key: item._key ?? `trust-${i}`,
      title: item.title!.trim(),
      subtitle: optStr(item.subtitle) ?? '',
    }));

  const fallbackTrustItems: TrustItem[] = [
    {
      _key: 'trust-0',
      title: `${mergedSite.rating.value} ★ en Google`,
      subtitle: `${mergedSite.rating.count} opiniones de familias`,
    },
    ...d.trust.items.slice(1),
  ];

  // Facilities images (square ceramic tiles honoring Sanity hotspot)
  const rawFacilityPhotos: FacilityPhoto[] = (raw?.facilities?.images ?? []).flatMap((img, i) => {
    const url = buildImageUrl(img, { width: 900, height: 900, fit: 'crop' });
    if (!url) return [];
    const caption = optStr(img.caption);
    const hotspot = img.hotspot;
    const objectPosition =
      hotspot && typeof hotspot.x === 'number' && typeof hotspot.y === 'number'
        ? `${Math.round(hotspot.x * 100)}% ${Math.round(hotspot.y * 100)}%`
        : undefined;
    return [
      {
        _key: img._key ?? `facility-img-${i}`,
        url,
        alt: optStr(img.alt) ?? caption ?? `Instalación ${i + 1}`,
        caption,
        objectPosition,
      },
    ];
  });

  // Programs
  const rawPrograms: Program[] = sortByOrder(
    (raw?.programs?.programs ?? [])
      .filter((p) => Boolean(optStr(p?.title)))
      .map((p, i) => ({
        _key: p._key ?? `program-${i}`,
        title: p.title!.trim(),
        age: optStr(p.age) ?? '',
        text: optStr(p.text) ?? '',
        price: optStr(p.price) ?? '',
        schedule: optStr(p.schedule) ?? '',
        featured: Boolean(p.featured),
        tag: optStr(p.tag),
        order: typeof p.order === 'number' ? p.order : undefined,
      })),
  );

  // Offers
  const rawOffers: Offer[] = sortByOrder(
    (raw?.offers?.offers ?? [])
      .filter((o) => Boolean(optStr(o?.title)))
      .map((o, i) => ({
        _key: o._key ?? `offer-${i}`,
        title: o.title!.trim(),
        text: optStr(o.text) ?? '',
        cta: optStr(o.cta),
        isMain: Boolean(o.isMain),
        order: typeof o.order === 'number' ? o.order : undefined,
      })),
  );

  let resolvedMainOffer = d.offers.mainOffer;
  let resolvedOtherOffers = d.offers.otherOffers;
  if (rawOffers.length > 0) {
    const mainIdx = rawOffers.findIndex((o) => o.isMain);
    const chosenIdx = mainIdx >= 0 ? mainIdx : 0;
    const chosen = rawOffers[chosenIdx];
    resolvedMainOffer = {
      ...chosen,
      cta: str(chosen.cta, d.offers.mainOffer.cta ?? 'Reservar ahora'),
    };
    resolvedOtherOffers = rawOffers.filter((_, idx) => idx !== chosenIdx);
  }

  // Testimonials
  const rawTestimonials: Testimonial[] = sortByOrder(
    (raw?.testimonials?.testimonials ?? [])
      .filter((t) => Boolean(optStr(t?.quote) && optStr(t?.author)))
      .map((t, i) => ({
        _key: t._key ?? `testimonial-${i}`,
        quote: t.quote!.trim(),
        author: t.author!.trim(),
        order: typeof t.order === 'number' ? t.order : undefined,
      })),
  );

  // About
  const rawBody = (raw?.about?.body ?? []).filter(
    (b): b is PortableTextBlock => b?._type === 'block' && Array.isArray(b.children),
  );
  const rawAboutValues: AboutValue[] = (raw?.about?.values ?? [])
    .filter((v) => Boolean(optStr(v?.title)))
    .map((v, i) => ({
      _key: v._key ?? `about-val-${i}`,
      title: v.title!.trim(),
      description: optStr(v.description) ?? '',
    }));
  const aboutImageUrl = buildImageUrl(raw?.about?.image, { width: 960, height: 600, fit: 'crop' });

  // FAQs
  const rawFaqs: FaqEntry[] = sortByOrder(
    (raw?.faq?.faqs ?? [])
      .filter((f) => Boolean(optStr(f?.q) && optStr(f?.a)))
      .map((f, i) => ({
        _key: f._key ?? `faq-${i}`,
        q: f.q!.trim(),
        a: f.a!.trim(),
        order: typeof f.order === 'number' ? f.order : undefined,
      })),
  );

  // Contact form options
  const rawProgramOptions = (raw?.contact?.form?.programOptions ?? [])
    .map((opt) => (typeof opt === 'string' ? opt.trim() : ''))
    .filter((opt) => opt.length > 0);

  return {
    hero: {
      title: str(raw?.hero?.title, d.hero.title),
      titleHighlight: str(raw?.hero?.titleHighlight, d.hero.titleHighlight),
      lead: str(raw?.hero?.lead, d.hero.lead),
      primaryCta: str(raw?.hero?.primaryCta, d.hero.primaryCta),
      secondaryCta: str(raw?.hero?.secondaryCta, d.hero.secondaryCta),
      ratingSuffix: str(raw?.hero?.ratingSuffix, d.hero.ratingSuffix),
      ticket: {
        eyebrow: str(raw?.hero?.ticket?.eyebrow, d.hero.ticket.eyebrow),
        title: str(raw?.hero?.ticket?.title, d.hero.ticket.title),
        text: str(raw?.hero?.ticket?.text, d.hero.ticket.text),
        cta: str(raw?.hero?.ticket?.cta, d.hero.ticket.cta),
        note: str(raw?.hero?.ticket?.note, d.hero.ticket.note),
      },
    },
    trust: {
      title: str(raw?.trust?.title, d.trust.title),
      items: rawTrustItems.length > 0 ? rawTrustItems : fallbackTrustItems,
    },
    facilities: {
      title: str(raw?.facilities?.title, d.facilities.title),
      intro: str(raw?.facilities?.intro, d.facilities.intro),
      images: rawFacilityPhotos.length > 0 ? rawFacilityPhotos : d.facilities.images,
      showMoreLabel: str(raw?.facilities?.showMoreLabel, d.facilities.showMoreLabel),
      showLessLabel: str(raw?.facilities?.showLessLabel, d.facilities.showLessLabel),
    },
    programs: {
      title: str(raw?.programs?.title, d.programs.title),
      intro: str(raw?.programs?.intro, d.programs.intro),
      cardCta: str(raw?.programs?.cardCta, d.programs.cardCta),
      programs: rawPrograms.length > 0 ? rawPrograms : d.programs.programs,
    },
    offers: {
      enabled: raw?.offers?.enabled !== false,
      title: str(raw?.offers?.title, d.offers.title),
      intro: optStr(raw?.offers?.intro),
      mainOffer: resolvedMainOffer,
      otherOffers: resolvedOtherOffers,
    },
    gallery: {
      enabled: raw?.gallery?.enabled !== false,
      title: str(raw?.gallery?.title, d.gallery.title),
      intro: str(raw?.gallery?.intro, d.gallery.intro),
      stripTitle: str(raw?.gallery?.stripTitle, d.gallery.stripTitle),
      viewLabel: str(raw?.gallery?.viewLabel, d.gallery.viewLabel),
      showAllLabel: str(raw?.gallery?.showAllLabel, d.gallery.showAllLabel),
      showLessLabel: str(raw?.gallery?.showLessLabel, d.gallery.showLessLabel),
      maxAlbums: clampedInt(raw?.gallery?.maxAlbums, d.gallery.maxAlbums, 1, 24),
      highlightCount: clampedInt(raw?.gallery?.highlightCount, d.gallery.highlightCount, 1, 24),
    },
    testimonials: {
      title: str(raw?.testimonials?.title, d.testimonials.title),
      ratingSuffix: str(raw?.testimonials?.ratingSuffix, d.testimonials.ratingSuffix),
      reviewCta: str(raw?.testimonials?.reviewCta, d.testimonials.reviewCta),
      testimonials: rawTestimonials.length > 0 ? rawTestimonials : d.testimonials.testimonials,
    },
    about: {
      title: str(raw?.about?.title, d.about.title),
      body: rawBody.length > 0 ? rawBody : undefined,
      fallbackParagraphs: d.about.fallbackParagraphs,
      values: rawAboutValues.length > 0 ? rawAboutValues : d.about.values,
      imageUrl: aboutImageUrl,
      imageAlt: optStr(raw?.about?.image?.alt) ?? str(raw?.about?.title, d.about.title),
    },
    faq: {
      title: str(raw?.faq?.title, d.faq.title),
      intro: optStr(raw?.faq?.intro),
      faqs: rawFaqs.length > 0 ? rawFaqs : d.faq.faqs,
    },
    contact: {
      title: str(raw?.contact?.title, d.contact.title),
      intro: str(raw?.contact?.intro, d.contact.intro),
      formTitle: optStr(raw?.contact?.formTitle),
      form: {
        nameLabel: str(raw?.contact?.form?.nameLabel, d.contact.form.nameLabel),
        phoneLabel: str(raw?.contact?.form?.phoneLabel, d.contact.form.phoneLabel),
        emailLabel: str(raw?.contact?.form?.emailLabel, d.contact.form.emailLabel),
        programLabel: str(raw?.contact?.form?.programLabel, d.contact.form.programLabel),
        programPlaceholder: str(
          raw?.contact?.form?.programPlaceholder,
          d.contact.form.programPlaceholder,
        ),
        programOptions:
          rawProgramOptions.length > 0 ? rawProgramOptions : d.contact.form.programOptions,
        ageLabel: str(raw?.contact?.form?.ageLabel, d.contact.form.ageLabel),
        messageLabel: str(raw?.contact?.form?.messageLabel, d.contact.form.messageLabel),
        submitLabel: str(raw?.contact?.form?.submitLabel, d.contact.form.submitLabel),
        privacyNote: str(raw?.contact?.form?.privacyNote, d.contact.form.privacyNote),
        privacyLinkLabel: str(
          raw?.contact?.form?.privacyLinkLabel,
          d.contact.form.privacyLinkLabel,
        ),
      },
      whatsappCta: str(raw?.contact?.whatsappCta, d.contact.whatsappCta),
    },
  };
}

export function mergeLandingContent(raw?: RawSanityLanding | null): LandingContent {
  const mergedSite = mergeSite(raw?.site);
  const mergedHome = mergeHome(raw?.home, mergedSite);
  const mergedAlbums = raw == null ? defaultLandingContent.albums : mergeAlbums(raw.albums);
  const hasLiveDoc = Boolean(raw?.site || raw?.home || (raw?.albums && raw.albums.length > 0));
  return {
    site: mergedSite,
    home: mergedHome,
    albums: mergedAlbums,
    source: hasLiveDoc ? 'sanity' : 'fallback',
  };
}

export async function fetchLandingContent(): Promise<LandingContent> {
  if (!sanityClient) {
    console.warn(
      '[Sanity] Missing VITE_SANITY_PROJECT_ID or VITE_SANITY_DATASET. Using local fallback content.',
    );
    return mergeLandingContent(null);
  }

  try {
    const raw = await sanityClient.fetch<RawSanityLanding>(LANDING_QUERY);
    return mergeLandingContent(raw);
  } catch (error) {
    console.warn('[Sanity] Using local fallback content:', error);
    return mergeLandingContent(null);
  }
}
