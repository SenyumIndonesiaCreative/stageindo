import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App, pathFor } from './App';
import { copy } from './data/copy';
import { shows } from './data/shows';
import { site } from './data/site';
import type { Lang } from './data/types';

export const languages: Lang[] = ['en', 'id'];

export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Title, description, social preview and language links, written into the static page. */
export function head(lang: Lang): string {
  const url = (l: Lang) => site.origin + pathFor(l);
  const image = `${site.origin}${site.base}${lang === 'en' ? 'og.jpg' : 'og-id.jpg'}`;
  const title = escape(copy.title[lang]);
  const description = escape(copy.description[lang]);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Stageindo',
    description: copy.description[lang],
    url: url(lang),
    image,
    email: site.email,
    telephone: `+${site.whatsapp}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Yogyakarta', addressCountry: 'ID' },
    parentOrganization: { '@type': 'Organization', name: 'Senyum Indonesia Creative' },
    sameAs: [site.instagram, site.youtube],
    knowsAbout: shows.map((show) => show.name),
  };
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url(lang)}" />`,
    ...languages.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url('en')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Stageindo" />`,
    `<meta property="og:locale" content="${lang === 'id' ? 'id_ID' : 'en_US'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url(lang)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="preconnect" href="https://lh3.googleusercontent.com" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
