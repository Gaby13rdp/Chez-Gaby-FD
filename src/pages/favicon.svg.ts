// Favicon généré : avec un logo de la charte, le symbole « G » sur fond crème ;
// sinon l'initiale du nom sur la couleur d'accent du thème.
import { D, C } from '../lib/site';
import symbole from '../../public/marque/symbole-g.svg?raw';

export function GET() {
  let svg: string;
  if (D.theme.logo?.type === 'image') {
    const interieur = symbole.replace(/^<svg[^>]*>(<title>[^<]*<\/title>)?/, '').replace(/<\/svg>\s*$/, '');
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FAF6EE"/><svg x="6" y="6" width="52" height="52" viewBox="0 0 255.3 251.3">${interieur}</svg></svg>`;
  } else {
    const initiale = (C.marque.logo_texte || C.marque.nom || '?').trim().charAt(0).toUpperCase().replace(/[<&>]/g, '');
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${D.theme.accent}"/><text x="32" y="44" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="38" font-weight="600" fill="${D.theme.surAccent}">${initiale}</text></svg>`;
  }
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
