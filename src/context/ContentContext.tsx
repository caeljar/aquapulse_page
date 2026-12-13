import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultLandingContent } from '@/data/home';
import { fetchLandingContent } from '@/lib/content';
import { isSanityConfigured } from '@/lib/sanity';
import type { LandingContent } from '@/types';

interface ContentState {
  content: LandingContent;
  /** True once final content is available (either prerendered Sanity data or resolved client fetch). */
  isReady: boolean;
  /** True once the client-side sync with Sanity has completed (or when Sanity is not configured). */
  isSynced: boolean;
}

const ContentContext = createContext<ContentState>({
  content: defaultLandingContent,
  isReady: true,
  isSynced: true,
});

export function ContentProvider({
  initialContent,
  children,
}: {
  initialContent?: LandingContent;
  children: ReactNode;
}) {
  const hasPrerenderedSanity = initialContent?.source === 'sanity';
  const [content, setContent] = useState<LandingContent>(initialContent ?? defaultLandingContent);
  const [isReady, setIsReady] = useState<boolean>(
    hasPrerenderedSanity || !isSanityConfigured,
  );
  const [isSynced, setIsSynced] = useState<boolean>(!isSanityConfigured);

  useEffect(() => {
    if (!isSanityConfigured) {
      setIsReady(true);
      setIsSynced(true);
      return;
    }

    let active = true;
    fetchLandingContent().then((fresh) => {
      if (!active) return;
      setContent(fresh);
      setIsReady(true);
      setIsSynced(true);
      if (fresh.site.seo.metaTitle) {
        document.title = fresh.site.seo.metaTitle;
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <ContentContext.Provider value={{ content, isReady, isSynced }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent(): LandingContent {
  return useContext(ContentContext).content;
}

export function useContentStatus(): { isReady: boolean; isSynced: boolean } {
  const { isReady, isSynced } = useContext(ContentContext);
  return { isReady, isSynced };
}
