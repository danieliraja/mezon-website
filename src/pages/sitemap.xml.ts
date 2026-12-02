import type { APIRoute } from 'astro';
import { LANGS, HTML_LANG, DEFAULT_LANG, ROUTES, type PageKey, absolute } from '../i18n';

/** prioridade e frequência por página — ajuste ao criar novas páginas */
const pages: Array<{ page: PageKey; priority: string; changefreq: string }> = [
  { page: 'home',     priority: '1.0', changefreq: 'weekly'  },
  { page: 'services', priority: '0.9', changefreq: 'monthly' },
  { page: 'contact',  priority: '0.8', changefreq: 'monthly' },
  { page: 'privacy',  priority: '0.3', changefreq: 'yearly'  },
  { page: 'terms',    priority: '0.3', changefreq: 'yearly'  },
];

const loc = (path: string) => (path === '/' ? absolute('/') + '/' : absolute(path));

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];

  // Uma <url> por idioma, cada uma listando todas as versões (hreflang).
  const urls = pages
    .flatMap((p) =>
      LANGS.map((lang) => {
        const alts = LANGS.map(
          (l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${loc(ROUTES[p.page][l])}"/>`
        );
        alts.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(ROUTES[p.page][DEFAULT_LANG])}"/>`
        );
        return `  <url>
    <loc>${loc(ROUTES[p.page][lang])}</loc>
${alts.join('\n')}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`;
      })
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
