// Injects SSR React HTML, Sanity SEO metadata, initial hydration payload, JSON-LD,
// robots.txt, and sitemap.xml into dist/.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function serializeForScript(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

const { render } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href);
const file = 'dist/index.html';
const { html, jsonLd, content, siteUrl, seo, siteName } = await render();

const normalizedBase = siteUrl.replace(/\/+$/, '');
const canonicalUrl = `${normalizedBase}/`;
const sitemapUrl = `${normalizedBase}/sitemap.xml`;
const lastmod = new Date().toISOString().slice(0, 10);

const safeTitle = escapeHtml(seo.metaTitle);
const safeDesc = escapeHtml(seo.metaDescription);
const safeSiteName = escapeHtml(siteName);
const safeCanonical = escapeHtml(canonicalUrl);
const safeOgImage = escapeHtml(seo.ogImage);

const out = fs
  .readFileSync(file, 'utf8')
  .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${safeTitle}</title>`)
  .replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    () => `<meta name="description" content="${safeDesc}" />`,
  )
  .replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    () => `<link rel="canonical" href="${safeCanonical}" />`,
  )
  .replace(
    /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:site_name" content="${safeSiteName}" />`,
  )
  .replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:title" content="${safeTitle}" />`,
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:description" content="${safeDesc}" />`,
  )
  .replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:url" content="${safeCanonical}" />`,
  )
  .replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:image" content="${safeOgImage}" />`,
  )
  .replace('<!--app-html-->', () => html)
  .replace(
    '<!--json-ld-->',
    () => `<script type="application/ld+json">${jsonLd.replaceAll('<', '\\u003c')}</script>`,
  )
  .replace(
    '<!--initial-data-->',
    () => `<script>window.__INITIAL_DATA__=${serializeForScript(content)};</script>`,
  );

fs.writeFileSync(file, out);

// Single source of truth for robots.txt and sitemap.xml (excludes noindex /aviso-de-privacidad/)
fs.writeFileSync(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`,
);
fs.writeFileSync(
  'dist/sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${safeCanonical}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    '  </url>',
    '</urlset>',
    '',
  ].join('\n'),
);
console.log('Prerender complete: dist/index.html + robots.txt + sitemap.xml');
