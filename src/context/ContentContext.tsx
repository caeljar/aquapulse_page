import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultLandingContent } from '@/data/home';
import { fetchLandingContent } from '@/lib/content';
import { isSanityConfigured } from '@/lib/sanity';
import type { LandingContent } from '@/types';

const ContentContext = createContext<LandingContent>(defaultLandingContent);

export function ContentProvider({
  initialContent,
  children,
}: {
  initialContent?: LandingContent;
  children: ReactNode;
}) {
  const [content, setContent] = useState<LandingContent>(initialContent ?? defaultLandingContent);

  useEffect(() => {
    if (!isSanityConfigured) return;

    let active = true;
    fetchLandingContent().then((fresh) => {
      if (!active) return;
      setContent(fresh);
      if (fresh.site.seo.metaTitle) {
        document.title = fresh.site.seo.metaTitle;
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent(): LandingContent {
  return useContext(ContentContext);
}
