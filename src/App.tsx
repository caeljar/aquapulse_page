import { useCallback, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import LoadingCurtain from '@/components/ui/LoadingCurtain';
import Home from '@/pages/Home';
import { ContentProvider, useContentStatus } from '@/context/ContentContext';
import type { LandingContent } from '@/types';

function AppShell() {
  const { isReady } = useContentStatus();
  const [curtainVisible, setCurtainVisible] = useState(false);

  const handleCurtainVisibility = useCallback((visible: boolean) => {
    setCurtainVisible(visible);
  }, []);

  return (
    <>
      <LoadingCurtain onVisibilityChange={handleCurtainVisibility} />
      <div
        className={!isReady && !curtainVisible ? 'page-shell--pending' : undefined}
        aria-hidden={curtainVisible || undefined}
      >
        <a className="skip" href="#main">
          Saltar al contenido
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Home />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}

export default function App({ initialContent }: { initialContent?: LandingContent }) {
  return (
    <ContentProvider initialContent={initialContent}>
      <AppShell />
    </ContentProvider>
  );
}
