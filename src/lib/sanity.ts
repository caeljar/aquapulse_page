import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder, isImageWithAsset } from '@sanity/image-url';
import type { SanityImageField } from '@/types';

const env = typeof import.meta !== 'undefined' ? import.meta.env : undefined;

export const SANITY_PROJECT_ID = env?.VITE_SANITY_PROJECT_ID?.trim() || '';
export const SANITY_DATASET = env?.VITE_SANITY_DATASET?.trim() || '';
export const SANITY_API_VERSION = '2026-02-01';

export const isSanityConfigured = Boolean(SANITY_PROJECT_ID && SANITY_DATASET);

export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: SANITY_API_VERSION,
      useCdn: true,
    })
  : null;

const imageBuilder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function buildImageUrl(
  image: SanityImageField | null | undefined,
  options?: { width?: number; height?: number; fit?: 'crop' | 'max' | 'clip' },
): string | undefined {
  if (!imageBuilder || !image || !isImageWithAsset(image)) return undefined;
  let builder = imageBuilder.image(image).auto('format');
  if (options?.width) builder = builder.width(options.width);
  if (options?.height) builder = builder.height(options.height);
  if (options?.fit) builder = builder.fit(options.fit);
  return builder.url();
}

export const LANDING_QUERY = /* groq */ `{
  "site": *[_type == "siteSettings"][0]{
    url,
    name,
    short,
    subtitle,
    logo{
      alt,
      crop,
      hotspot,
      asset->{ _id, url, metadata { lqip, dimensions } }
    },
    phone,
    phoneHref,
    whatsapp,
    whatsappText,
    whatsappButtonLabel,
    email,
    hours,
    address,
    social,
    reviewsUrl,
    rating,
    formAction,
    mapSrc,
    headerCta,
    nav[]{ _key, label, href },
    footerDescription,
    privacyLabel,
    loadingLabel,
    seo{
      metaTitle,
      metaDescription,
      ogImage{
        alt,
        crop,
        hotspot,
        asset->{ _id, url, metadata { lqip, dimensions } }
      }
    }
  },
  "home": *[_type == "homePage"][0]{
    hero,
    trust{
      title,
      items[]{ _key, title, subtitle }
    },
    facilities{
      title,
      intro,
      showMoreLabel,
      showLessLabel,
      images[]{
        _key,
        alt,
        caption,
        crop,
        hotspot,
        asset->{ _id, url, metadata { lqip, dimensions } }
      }
    },
    programs{
      title,
      intro,
      cardCta,
      programs[]{ _key, title, age, text, price, schedule, featured, tag, order }
    },
    offers{
      enabled,
      title,
      intro,
      offers[]{ _key, title, text, cta, isMain, order }
    },
    gallery{
      enabled,
      title,
      intro,
      stripTitle,
      viewLabel,
      showAllLabel,
      showLessLabel,
      maxAlbums,
      highlightCount
    },
    testimonials{
      title,
      ratingSuffix,
      reviewCta,
      testimonials[]{ _key, quote, author, order }
    },
    about{
      title,
      body,
      values[]{ _key, title, description },
      image{
        alt,
        crop,
        hotspot,
        asset->{ _id, url, metadata { lqip, dimensions } }
      }
    },
    faq{
      title,
      intro,
      faqs[]{ _key, q, a, order }
    },
    contact{
      title,
      intro,
      formTitle,
      form,
      whatsappCta
    }
  },
  "albums": *[_type == "eventAlbum" && showOnSite == true && consent == true && count(photos) > 0] | order(date desc){
    _id,
    title,
    season,
    year,
    date,
    description,
    "cover": cover{
      alt,
      caption,
      "url": asset->url,
      "w": asset->metadata.dimensions.width,
      "h": asset->metadata.dimensions.height
    },
    "photos": photos[]{
      _key,
      alt,
      caption,
      "url": asset->url,
      "w": asset->metadata.dimensions.width,
      "h": asset->metadata.dimensions.height
    }
  }
}`;
