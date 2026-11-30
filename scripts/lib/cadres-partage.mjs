// IMAGES DE PARTAGE ENCADRÉES (Open Graph : aperçus WhatsApp, Facebook…)
// ---------------------------------------------------------------------------
// Reprend les « propositions d'encadrements d'annonces » de la charte
// (diapo 13) : la photo de couverture dans un cadre bleu, avec un onglet
// portant le logo. 4 variantes (réglage theme > cadre_partage : 1 à 4) :
//   1 = onglet en bas à gauche      2 = onglet en bas, au centre
//   3 = coin arrondi en bas à gauche 4 = onglet en haut à gauche
// Les images sont créées à partir de og.jpg (1200 × 630) et mises en cache
// dans public/img/<photo>/ ; le nom contient une empreinte du cadre et du
// logo, donc un changement de logo ou de variante les recrée.

import sharp from 'sharp';
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { chemin } from './outils.mjs';

const L = 1200, H = 630, T = 20, R = 28; // largeur, hauteur, épaisseur du cadre, arrondi de la photo
const TW = 300, TH = 124, RT = 52;       // onglet : largeur, hauteur, arrondi
const VERSION = 'c1';
const LOGO = 'public/marque/logo-chez-gaby-creme.svg';
const LARGEUR_LOGO = 214;

function formeOnglet(v) {
  const bas = H - T, haut = bas - TH;
  switch (String(v)) {
    case '2': { const x0 = (L - TW) / 2, x1 = x0 + TW; return { d: `M${x0} ${H}V${haut + RT}A${RT} ${RT} 0 0 1 ${x0 + RT} ${haut}H${x1 - RT}A${RT} ${RT} 0 0 1 ${x1} ${haut + RT}V${H}Z`, x: x0, y: haut }; }
    case '3': { const r = TH - 8; return { d: `M0 ${H}V${haut}H${T + TW - r}A${r} ${r} 0 0 1 ${T + TW} ${haut + r}V${H}Z`, x: T, y: haut }; }
    case '4': return { d: `M0 0H${T + TW}V${T + TH - RT}A${RT} ${RT} 0 0 1 ${T + TW - RT} ${T + TH}H0Z`, x: T, y: T };
    default: return { d: `M0 ${H}V${haut}H${T + TW - RT}A${RT} ${RT} 0 0 1 ${T + TW} ${haut + RT}V${H}Z`, x: T, y: haut };
  }
}

function svgCadre(v, couleur) {
  const cadre = `M0 0H${L}V${H}H0Z M${T + R} ${T}H${L - T - R}A${R} ${R} 0 0 1 ${L - T} ${T + R}V${H - T - R}A${R} ${R} 0 0 1 ${L - T - R} ${H - T}H${T + R}A${R} ${R} 0 0 1 ${T} ${H - T - R}V${T + R}A${R} ${R} 0 0 1 ${T + R} ${T}Z`;
  const o = formeOnglet(v);
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}"><path fill="${couleur}" fill-rule="evenodd" d="${cadre}"/><path fill="${couleur}" d="${o.d}"/></svg>`, onglet: o };
}

/** Prépare le calque (cadre + logo) d'une variante, ou null si le logo est absent. */
export async function preparerCadre(variante, { couleur = '#123D8D', rapport } = {}) {
  const fichierLogo = chemin(LOGO);
  if (!existsSync(fichierLogo)) { rapport?.avertissement(`Images de partage : logo introuvable (${LOGO}), cadre non appliqué.`); return null; }
  const svgLogo = readFileSync(fichierLogo);
  const { svg, onglet } = svgCadre(variante, couleur);
  const logo = await sharp(svgLogo, { density: 300 }).resize({ width: LARGEUR_LOGO }).png().toBuffer();
  const { height: hl } = await sharp(logo).metadata();
  const left = Math.round(onglet.x + (TW - LARGEUR_LOGO) / 2 - (variante === '3' ? 10 : 0));
  const top = Math.round(onglet.y + (TH - hl) / 2);
  const calque = await sharp(Buffer.from(svg)).composite([{ input: logo, left, top }]).png().toBuffer();
  const empreinte = createHash('sha1').update(VERSION).update(String(variante)).update(couleur).update(svgLogo).digest('hex').slice(0, 8);
  return { calque, nom: `og-cadre${variante}-${empreinte}.jpg` };
}

/** Image de partage encadrée d'une photo (dossier public/img/<cle>/). Renvoie le chemin public, ou null. */
export async function encadrer(cle, cadre) {
  if (!cadre) return null;
  const dossier = chemin('public', 'img', cle);
  const source = `${dossier}/og.jpg`;
  if (!existsSync(source)) return null;
  const cible = `${dossier}/${cadre.nom}`;
  if (!existsSync(cible)) {
    for (const f of readdirSync(dossier)) if (/^og-cadre.*\.jpg$/.test(f)) rmSync(`${dossier}/${f}`, { force: true });
    await sharp(source).composite([{ input: cadre.calque }]).jpeg({ quality: 82, mozjpeg: true }).toFile(cible);
  }
  return `img/${cle}/${cadre.nom}`;
}
