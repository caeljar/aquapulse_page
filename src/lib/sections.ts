import type { ComponentType } from 'react';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import Facilities from '@/components/sections/Facilities';
import Programs from '@/components/sections/Programs';
import Offers from '@/components/sections/Offers';
import Gallery from '@/components/sections/gallery/Gallery';
import Testimonials from '@/components/sections/Testimonials';
import About from '@/components/sections/About';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import type { LandingContent } from '@/types';

export interface PageSectionEntry {
  key: string;
  Component: ComponentType;
  bg: '#14335f' | '#fff' | '#eaf2fa';
  /** Hero renders its own built-in wave divider into #fff. */
  hasOwnBottomWave?: boolean;
  isVisible?: (content: LandingContent) => boolean;
}

export const HOME_SECTION_REGISTRY: readonly PageSectionEntry[] = [
  { key: 'hero', Component: Hero, bg: '#14335f', hasOwnBottomWave: true },
  { key: 'trust', Component: TrustBar, bg: '#fff' },
  { key: 'facilities', Component: Facilities, bg: '#fff' },
  { key: 'programs', Component: Programs, bg: '#eaf2fa' },
  {
    key: 'offers',
    Component: Offers,
    bg: '#fff',
    isVisible: (content) => content.home.offers.enabled,
  },
  {
    key: 'gallery',
    Component: Gallery,
    bg: '#eaf2fa',
    isVisible: (content) => content.home.gallery.enabled && content.albums.length > 0,
  },
  { key: 'testimonials', Component: Testimonials, bg: '#14335f' },
  { key: 'about', Component: About, bg: '#fff' },
  { key: 'faq', Component: Faq, bg: '#eaf2fa' },
  { key: 'contact', Component: Contact, bg: '#14335f' },
];
