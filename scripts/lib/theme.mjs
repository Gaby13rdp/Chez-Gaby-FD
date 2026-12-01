// THÈME : identités visuelles, couleurs, polices, logos, illustrations.
// ---------------------------------------------------------------------------
// Source unique utilisée par scripts/preparer.mjs (et par les tests).
// Réglages correspondants : config/site.yml > theme (voir docs/05).
//
// Une IDENTITÉ regroupe des valeurs par défaut (couleurs, polices, logo…).
// Chaque réglage de config/site.yml > theme vaut « auto » (= suivre
// l'identité choisie) ou une valeur précise (pour mélanger les identités).
//
// AJOUTER UNE TROISIÈME IDENTITÉ (voir docs/05, « Ajouter une identité ») :
//   1. un bloc dans IDENTITES ci-dessous ;
//   2. si elle a ses propres couleurs : une palette dans PALETTES ;
//   3. si elle a ses propres polices : POLICES_TITRES / POLICES_TEXTE
//      (+ fichiers de police dans src/styles/polices.css) ;
//   4. si elle a ses propres logos : fichiers dans public/marque/ et LOGOS ;
//   5. ajouter son nom aux listes de scripts/lib/schemas.mjs (theme), puis
//      npm test et npm run build.

import { dansPeriode } from '../../src/lib/partage/tarifs.js';

export const IDENTITES = {
  // Apparence d'origine du site (avant la charte graphique)
  classique: {
    libelle: "apparence d'origine du site",
    preset: 'chaleureux', police_titres: 'fraunces', police_texte: 'inter', arrondi: 'moyen',
    logo: 'texte', illustrations: 'non', cadre_partage: 'aucun',
  },
  // Charte graphique « Chez Gaby » (identité visuelle 2026)
  'chez-gaby': {
    libelle: 'charte graphique Chez Gaby (2026)',
    preset: 'chez-gaby', police_titres: 'fraunces-doux', police_texte: 'montserrat', arrondi: 'moyen',
    logo: 'chez-gaby', illustrations: 'oui', cadre_partage: '1',
  },
};

// ---- Couleurs ------------------------------------------------------------
// Champs : fond, fondAlt (sections alternées), surface (cartes), texte,
// texteDoux (texte secondaire), bordure, accent (boutons), surAccent (texte
// des boutons), titres, lien, vif (accent décoratif), erreur, succes,
// teinte* (fonds de messages), pied* (pied de page). Les palettes « classiques »
// n'indiquent que les 8 premiers : le reste est calculé comme avant la charte.
export const PALETTES = {
  lumineux: { fond: '#FFFFFF', fondAlt: '#F6F5F2', surface: '#FFFFFF', texte: '#1C1B19', texteDoux: '#5E5A55', bordure: '#E7E4DF', accent: '#2F6F62', sombre: false },
  chaleureux: { fond: '#FBF8F3', fondAlt: '#F3EDE3', surface: '#FFFFFF', texte: '#221E19', texteDoux: '#665E54', bordure: '#E8E0D4', accent: '#A84E28', sombre: false },
  'sombre-elegant': { fond: '#141311', fondAlt: '#1C1A17', surface: '#211F1B', texte: '#F2EDE5', texteDoux: '#B3AA9D', bordure: '#35312B', accent: '#D4B483', sombre: true },
  // Charte Chez Gaby : crème 60 %, bleu 30 %, jaune 10 % (diapo 8).
  // Variantes conformes WCAG AA (diapos 8-9) : bleu gris #718096 -> #57667B,
  // terracotta #C86C4A -> #A34B29, vert sauge #A7B89A -> #5A694E (textes seulement).
  'chez-gaby': {
    fond: '#FAF6EE', fondAlt: '#E9E1D6', surface: '#FFFFFF', texte: '#2B2E34', texteDoux: '#57667B', bordure: '#E9E1D6',
    accent: '#123D8D', surAccent: '#FAF6EE', titres: '#123D8D', lien: '#123D8D', vif: '#F5B51B', surVif: '#123D8D',
    erreur: '#A34B29', succes: '#5A694E', teinteErreur: '#C86C4A', teinteSucces: '#A7B89A', teinteAttention: '#F5B51B',
    piedFond: '#123D8D', piedTexte: '#FAF6EE', piedTexteDoux: '#D9E2F2', piedLien: '#FAF6EE', piedVif: '#F5B51B',
    sombre: false, marque: true,
    // Mode sombre du téléphone : « nuit bleue » (fond bleu nuit, texte crème, accents jaunes)
    nuit: {
      fond: '#0E2354', fondAlt: '#13295E', surface: '#16306A', texte: '#FAF6EE', texteDoux: '#C9D3E8', bordure: '#2B4680',
      accent: '#F5B51B', surAccent: '#0E2354', titres: '#FAF6EE', lien: '#F5B51B', vif: '#F5B51B', surVif: '#0E2354',
      erreur: '#F4A58A', succes: '#BFD1B1', teinteErreur: '#C86C4A', teinteSucces: '#A7B89A', teinteAttention: '#F5B51B',
      piedFond: '#0A1A40', piedTexte: '#FAF6EE', piedTexteDoux: '#C9D3E8', piedLien: '#FAF6EE', piedVif: '#F5B51B',
    },
  },
};

// ---- Polices (fichiers hébergés dans le site, voir src/styles/polices.css) ----
export const POLICES_TITRES = {
  // Remplace Recoleta (police de la charte, sous licence payante) : Fraunces
  // adoucie (axe SOFT), libre (SIL OFL), très proche à l'œil.
  // graisseNormale : textes en police de titre sans graisse imposée (menu mobile, grand « 404 »)
  'fraunces-doux': { famille: "'Fraunces Doux', Georgia, 'Times New Roman', serif", graisseNormale: 600, graisse: 680, graisseForte: 720, variation: "'SOFT' 100", espacement: '-0.012em' },
  fraunces: { famille: "'Fraunces Variable', Georgia, 'Times New Roman', serif", graisseNormale: 400, graisse: 500, graisseForte: 600, variation: 'normal', espacement: '-0.012em' },
  playfair: { famille: "'Playfair Display Variable', Georgia, serif", graisseNormale: 400, graisse: 500, graisseForte: 600, variation: 'normal', espacement: '-0.012em' },
  cormorant: { famille: "'Cormorant Garamond Variable', Georgia, serif", graisseNormale: 400, graisse: 500, graisseForte: 600, variation: 'normal', espacement: '-0.012em' },
};
export const POLICES_TEXTE = {
  montserrat: { famille: "'Montserrat Variable', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", fonctions: 'normal' },
  inter: { famille: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", fonctions: "'cv11', 'ss01'" },
  systeme: { famille: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif", fonctions: 'normal' },
};
const RAYONS = { aucun: ['0px', '0px', '0px'], petit: ['4px', '8px', '10px'], moyen: ['8px', '14px', '20px'], grand: ['12px', '22px', '30px'] };

// ---- Logos (fichiers dans public/marque/, composés d'après la charte) --------
// « horizontal » : en-tête (symbole + mot-symbole sur 2 lignes) ; « complet » :
// logo d'événement tel que dessiné (symbole, mot-symbole, légende), au pied de
// page. Chaque fichier existe en version bleue (fond clair) et « -creme » (fond foncé).
export const LOGOS = {
  'chez-gaby': { fichier: 'marque/logo-chez-gaby', largeur: 572, hauteur: 251, titre: 'Chez Gaby' },
  '24h-du-mans': { fichier: 'marque/logo-24h-du-mans', largeur: 756, hauteur: 251, complet: [400, 379], titre: 'Chez Gaby — 24 Heures du Mans' },
  'le-mans-classic': { fichier: 'marque/logo-le-mans-classic', largeur: 1107, hauteur: 251, complet: [400, 239], titre: 'Chez Gaby — Le Mans Classic' },
  'fete-nationale': { fichier: 'marque/logo-fete-nationale', largeur: 654, hauteur: 251, complet: [400, 411], titre: 'Chez Gaby — Fête nationale' },
  'marche-de-noel': { fichier: 'marque/logo-marche-de-noel', largeur: 598, hauteur: 251, complet: [400, 409], titre: 'Chez Gaby — Marché de Noël' },
};
export const LOGOS_SAISON = Object.keys(LOGOS).filter((k) => k !== 'chez-gaby');

// ---- Contrastes (WCAG 2.2) -----------------------------------------------
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export function luminance(hex) {
  const c = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export function contraste(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
/** Mélange de couleurs comme color-mix(in srgb, a p%, b). */
export function melange(a, p, b) {
  return '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * p + parseInt(b.slice(i, i + 2), 16) * (1 - p)).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const assombrir = (hex, f) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
const eclaircir = (hex, f) => '#' + [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (255 - v) * f).toString(16).padStart(2, '0'); }).join('');

/**
 * Bordure des champs de saisie (formulaires, cases de dates, filtres) :
 * contraste d'au moins 3:1 avec la carte et avec le fond (WCAG 2.2, critère
 * 1.4.11). Teinte du texte secondaire mélangée à la carte, le moins foncée
 * possible pour garder des contours discrets.
 */
export function bordureChamp(p) {
  if (p.bordureChamp) return p.bordureChamp;
  for (let i = 0; i <= 50; i++) {
    const c = melange(p.texteDoux, Math.min(1, 0.3 + i * 0.02), p.surface);
    if (contraste(c, p.surface) >= 3 && contraste(c, p.fond) >= 3) return c;
  }
  return p.texteDoux;
}

/**
 * Paires texte / fond à contrôler (WCAG 2.2 AA : 4,5:1 pour le texte,
 * 3:1 pour les icônes et éléments d'interface). Renvoie les paires en défaut.
 */
export function verifierContrastes(p) {
  const fonds = [['fond', p.fond], ['fond alterné', p.fondAlt], ['carte', p.surface]];
  const paires = [];
  for (const [nf, f] of fonds) {
    paires.push([`texte sur ${nf}`, p.texte, f, 4.5], [`texte secondaire sur ${nf}`, p.texteDoux, f, 4.5],
      [`titres sur ${nf}`, p.titres, f, 4.5], [`liens sur ${nf}`, p.lien, f, 4.5]);
  }
  paires.push(
    ['texte des boutons', p.surAccent, p.accent, 4.5],
    ['texte sur fond « vif »', p.surVif, p.vif, 4.5],
    ['messages d’erreur', p.erreur, p.surface, 4.5], ['messages d’erreur sur le fond', p.erreur, p.fond, 4.5],
    ['messages de confirmation', p.succes, p.surface, 4.5],
    ['texte d’un message d’erreur', p.texte, melange(p.teinteErreur, 0.12, p.surface), 4.5],
    ['texte d’un message d’attention', p.texte, melange(p.teinteAttention, 0.16, p.surface), 4.5],
    ['texte d’un message de confirmation', p.texte, melange(p.teinteSucces, 0.12, p.surface), 4.5],
    ['pastille de remise', p.lien, melange(p.accent, 0.14, p.surface), 4.5],
    ['icônes des encadrés', p.lien, melange(p.accent, 0.12, p.surface), 3],
    ['texte du pied de page', p.piedTexte, p.piedFond, 4.5], ['texte secondaire du pied de page', p.piedTexteDoux, p.piedFond, 4.5],
    ['liens du pied de page', p.piedLien, p.piedFond, 4.5], ['contour de focus (pied de page)', p.piedVif, p.piedFond, 3],
    ['bordure des champs de saisie', bordureChamp(p), p.surface, 3], ['bordure des champs sur le fond', bordureChamp(p), p.fond, 3],
  );
  return paires.map(([nom, a, b, min]) => ({ nom, a, b, min, ratio: Math.round(contraste(a, b) * 100) / 100 })).filter((x) => x.ratio < x.min);
}

// ---- Construction du thème ------------------------------------------------
const valeur = (v, identite, cle) => (v === undefined || v === null || v === '' || v === 'auto' ? identite[cle] : v);

/** Complète une palette « classique » (8 couleurs) comme le faisait le modèle avant la charte. */
function completerPalette(base, t, signaler) {
  const p = { ...base };
  if (t.couleur_accent) p.accent = t.couleur_accent;
  p.surAccent ??= contraste(p.accent, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#1A1714';
  if (!p.lien) {
    let lien = p.accent, n = 0;
    while (contraste(lien, p.fond) < 4.5 && n++ < 30) lien = p.sombre ? eclaircir(lien, 0.08) : assombrir(lien, 0.92);
    if (lien !== p.accent) signaler(`la couleur d'accent ${p.accent} est peu lisible en texte sur le fond : les liens utilisent ${lien} (contraste 4,5:1).`);
    p.lien = lien;
  }
  p.titres ??= p.texte;
  p.vif ??= p.accent; p.surVif ??= p.surAccent;
  p.erreur ??= p.sombre ? '#F2A7A0' : '#B3261E'; p.succes ??= p.sombre ? '#9FD3A3' : '#2E7D32';
  p.teinteErreur ??= '#C0392B'; p.teinteSucces ??= '#2E7D32'; p.teinteAttention ??= '#E0A100';
  p.piedFond ??= p.fondAlt; p.piedTexte ??= p.texte; p.piedTexteDoux ??= p.texteDoux; p.piedLien ??= p.texte; p.piedVif ??= p.lien;
  return p;
}

/** Mode sombre automatique d'une palette claire (calcul d'origine du modèle, ou palette « nuit » de la charte). */
function paletteSombre(p, t) {
  if (p.sombre || !t.mode_sombre_auto) return null;
  if (p.nuit) return { ...p.nuit, sombre: true };
  // Liens assez clairs sur le fond ET sur les pastilles teintées (contraste 4,5:1)
  const surface = '#22201C', teinte = melange(p.accent, 0.14, surface);
  let lienSombre = eclaircir(p.accent, 0.15), k = 0;
  while ((contraste(lienSombre, '#151412') < 4.5 || contraste(lienSombre, teinte) < 4.5) && k++ < 30) lienSombre = eclaircir(lienSombre, 0.1);
  return completerPalette({ fond: '#151412', fondAlt: '#1D1B18', surface, texte: '#F1ECE4', texteDoux: '#B5AC9F', bordure: '#37332D', accent: p.accent, lien: lienSombre, surAccent: p.surAccent, sombre: true }, {}, () => {});
}

/** Logo affiché : choix manuel, ou logo de saison pendant les périodes (si logo: auto). */
export function resoudreLogo(t, identite, marque, aujourdhui) {
  if (marque?.logo) return { type: 'fichier', clair: marque.logo, sombre: marque.logo, largeur: 160, hauteur: 40, titre: marque.logo_texte || marque.nom, saison: null };
  let cle = valeur(t.logo, identite, 'logo');
  let saison = null;
  if ((t.logo === 'auto' || !t.logo) && cle === 'chez-gaby' && t.logos_saison?.active) {
    for (const p of t.logos_saison.periodes || []) {
      if (p?.logo && p.du && p.au && dansPeriode(aujourdhui, p.du, p.au)) { saison = { logo: p.logo, du: p.du, au: p.au }; cle = p.logo; break; }
    }
  }
  if (cle === 'texte' || !LOGOS[cle]) return { type: 'texte', titre: marque?.logo_texte || marque?.nom, saison: null };
  const L = LOGOS[cle];
  return {
    type: 'image', cle, titre: L.titre, largeur: L.largeur, hauteur: L.hauteur, saison,
    clair: `${L.fichier}.svg`, sombre: `${L.fichier}-creme.svg`,
    complet: L.complet ? { clair: `${L.fichier}-complet.svg`, sombre: `${L.fichier}-complet-creme.svg`, largeur: L.complet[0], hauteur: L.complet[1] } : null,
  };
}

/**
 * Construit le thème à partir de config/site.yml > theme.
 * @param {object} t        réglages « theme » validés
 * @param {object} options  { rapport, marque, aujourdhui ('AAAA-MM-JJ', Europe/Paris) }
 */
export function construireTheme(t, { rapport = null, marque = {}, aujourdhui = new Date().toISOString().slice(0, 10) } = {}) {
  const identite = IDENTITES[t.identite] || IDENTITES.classique;
  const preset = valeur(t.preset, identite, 'preset');
  const policeTitres = valeur(t.police_titres, identite, 'police_titres');
  const policeTexte = valeur(t.police_texte, identite, 'police_texte');
  const arrondi = valeur(t.arrondi, identite, 'arrondi');
  const illustrations = valeur(t.illustrations, identite, 'illustrations') === 'oui';
  const cadrePartage = String(valeur(t.cadre_partage, identite, 'cadre_partage'));
  const signaler = (msg) => rapport?.avertissement(`Thème : ${msg}`);

  const base = completerPalette(PALETTES[preset] || PALETTES.chaleureux, t, signaler);
  if (contraste(base.accent, base.surAccent) < 4.5) signaler(`la couleur d'accent ${base.accent} offre un contraste faible avec le texte des boutons. Choisissez une couleur plus foncée ou plus claire.`);
  const sombreAuto = paletteSombre(base, t);
  // Bordure des champs de saisie (3:1), mode clair et mode sombre
  base.bordureChamp = bordureChamp(base);
  if (sombreAuto) sombreAuto.bordureChamp = bordureChamp(sombreAuto);
  // Pied de page foncé ? (choix du logo crème ou du logo bleu)
  base.piedSombre = luminance(base.piedFond) < 0.2;
  if (sombreAuto) sombreAuto.piedSombre = luminance(sombreAuto.piedFond) < 0.2;
  // Contrôle automatique des contrastes (WCAG 2.2 AA), mode clair et mode sombre
  for (const [quoi, p] of [['', base], [' (mode sombre)', sombreAuto]]) {
    if (!p) continue;
    for (const d of verifierContrastes(p)) signaler(`contraste insuffisant${quoi} : ${d.nom} (${d.a} sur ${d.b} : ${String(d.ratio).replace('.', ',')}:1, minimum ${String(d.min).replace('.', ',')}:1).`);
  }
  const pt = POLICES_TITRES[policeTitres] || POLICES_TITRES.fraunces;
  const px = POLICES_TEXTE[policeTexte] || POLICES_TEXTE.inter;
  const logo = resoudreLogo(t, identite, marque, aujourdhui);
  return {
    ...base, sombreAuto, identite: t.identite in IDENTITES ? t.identite : 'classique', preset,
    polices: { titres: pt.famille, texte: px.famille },
    typo: { titresGraisseNormale: pt.graisseNormale, titresGraisse: pt.graisse, titresGraisseForte: pt.graisseForte, titresVariation: pt.variation, titresEspacement: pt.espacement, texteFonctions: px.fonctions },
    rayons: RAYONS[arrondi] || RAYONS.moyen, policeTitres, policeTexte, animations: t.animations,
    marque: !!base.marque, illustrations, cadrePartage: cadrePartage === 'aucun' ? null : cadrePartage, logo,
    // Panorama du Mans sur fond sombre : version jaune (par défaut) ou crème (public/marque/)
    croquisSombre: t.croquis_fond_sombre === 'creme' ? 'creme' : 'jaune',
  };
}
