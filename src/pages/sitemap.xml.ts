// Plan du site (sitemap.xml) avec les versions linguistiques (hreflang).
// Seules les pages indexables y figurent (aucune en mode démonstration).
// Pas de date <lastmod> : le site est reconstruit toutes les 4 heures (synchronisation
// des calendriers), une date de construction n'indiquerait pas un vrai changement.
import { D, urlAbsolue } from '../lib/site';

const echapper = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function GET() {
  const pages = D.routes.filter((r: any) => !r.noindex && r.sitemap);
  const urls = pages.map((r: any) => {
    const alternatives = Object.entries(r.alternatives || {});
    // Mêmes versions linguistiques que dans les pages, x-default compris
    // (version par défaut = langue principale du site).
    if (alternatives.length > 1 && r.alternatives[D.langueDefaut]) alternatives.push(['x-default', r.alternatives[D.langueDefaut]]);
    const liens = alternatives.length > 1
      ? alternatives.map(([l, c]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${echapper(urlAbsolue(c as string))}"/>`).join('\n') + '\n'
      : '';
    return `  <url>\n    <loc>${echapper(urlAbsolue(r.chemin))}</loc>\n${liens}  </url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
