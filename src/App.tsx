import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import Home from '@/pages/Home';
import { ContentProvider } from '@/context/ContentContext';
import type { LandingContent } from '@/types';

export default function App({ initialContent }: { initialContent?: LandingContent }) {
  return (
    <ContentProvider initialContent={initialContent}>
      <a className="skip" href="#main">Saltar al contenido</a>
      <Header />
      <main id="main"><Home /></main>
      <Footer />
      <WhatsAppButton />
    </ContentProvider>
  );
}
