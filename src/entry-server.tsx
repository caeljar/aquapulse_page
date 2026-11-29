import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { localBusinessSchema } from '@/lib/schema';
import { fetchLandingContent } from '@/lib/content';

export async function render() {
  const content = await fetchLandingContent();
  return {
    html: renderToString(
      <StrictMode>
        <App initialContent={content} />
      </StrictMode>,
    ),
    jsonLd: JSON.stringify(localBusinessSchema(content)),
    content,
    siteUrl: content.site.url.replace(/\/+$/, ''),
    seo: content.site.seo,
    siteName: content.site.name,
  };
}
