import { defaultLandingContent } from '@/data/home';
import type { LandingContent } from '@/types';

export function localBusinessSchema(content: LandingContent = defaultLandingContent) {
  const { site, home } = content;
  const siteUrl = site.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['SportsClub', 'LocalBusiness'],
        '@id': `${siteUrl}/#club`,
        name: site.name,
        url: siteUrl,
        logo: site.logoUrl || `${siteUrl}/logo-club-azulejo.png`,
        image: site.seo.ogImage || `${siteUrl}/og-club-azulejo.jpg`,
        description: site.seo.metaDescription,
        telephone: site.phoneHref,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.zip,
          addressCountry: 'MX',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 0, longitude: 0 },
        areaServed: ['Lindavista', 'Gustavo A. Madero', 'Ciudad de México'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Programas de natación',
          itemListElement: [
            ...(home.offers.enabled
              ? [
                  {
                    '@type': 'Offer',
                    name: home.offers.mainOffer.title,
                    price: '0',
                    priceCurrency: 'MXN',
                    itemOffered: { '@type': 'Service', name: 'Clase muestra de natación' },
                  },
                ]
              : []),
            ...home.programs.programs.map((p) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: p.title },
            })),
          ],
        },
        sameAs: [site.social.instagram, site.social.facebook].filter(Boolean),
      },
    ],
  };
}
