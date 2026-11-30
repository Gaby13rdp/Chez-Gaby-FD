// Tests de l'apparence : identités visuelles, contrastes (WCAG 2.2 AA),
// logos de saison et grilles équilibrées.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { construireTheme, verifierContrastes, contraste, IDENTITES, PALETTES, LOGOS } from '../scripts/lib/theme.mjs';
import { colonnes, cssGrilles, TYPES_GRILLES } from '../scripts/lib/grilles.mjs';
import { RACINE } from './site-temporaire.mjs';

const reglages = (t = {}) => ({ identite: 'chez-gaby', preset: 'auto', police_titres: 'auto', police_texte: 'auto', logo: 'auto', illustrations: 'auto', cadre_partage: 'auto', arrondi: 'auto', mode_sombre_auto: true, animations: true, logos_saison: { active: true, periodes: [] }, ...t });
const marque = { nom: 'Chez Gaby', logo_texte: 'Chez Gaby' };

test('chaque identité et chaque palette respectent les contrastes AA (clair et sombre)', () => {
  for (const identite of Object.keys(IDENTITES)) {
    for (const preset of ['auto', ...Object.keys(PALETTES)]) {
      const avertissements = [];
      const th = construireTheme(reglages({ identite, preset }), { marque, rapport: { avertissement: (m) => avertissements.push(m) } });
      assert.deepEqual(verifierContrastes(th), [], `${identite} / ${preset} (clair)`);
      if (th.sombreAuto) assert.deepEqual(verifierContrastes(th.sombreAuto), [], `${identite} / ${preset} (sombre)`);
      assert.deepEqual(avertissements.filter((m) => /contraste/.test(m)), [], `${identite} / ${preset}`);
    }
  }
});

test('charte Chez Gaby : couleurs officielles et texte des boutons lisible', () => {
  const th = construireTheme(reglages(), { marque });
  assert.equal(th.accent, '#123D8D');
  assert.equal(th.vif, '#F5B51B');
  assert.equal(th.fond, '#FAF6EE');
  assert.ok(contraste(th.accent, th.surAccent) >= 4.5);
  assert.ok(contraste(th.vif, th.surVif) >= 4.5);
  assert.equal(th.marque, true);
  assert.equal(th.illustrations, true);
});

test("l'apparence classique reprend les réglages d'origine", () => {
  const th = construireTheme(reglages({ identite: 'classique' }), { marque });
  assert.equal(th.preset, 'chaleureux');
  assert.equal(th.policeTitres, 'fraunces');
  assert.equal(th.policeTexte, 'inter');
  assert.equal(th.logo.type, 'texte');
  assert.equal(th.marque, false);
  assert.equal(th.illustrations, false);
  assert.equal(th.cadrePartage, null);
});

test('chaque élément se règle séparément', () => {
  const th = construireTheme(reglages({ identite: 'classique', police_titres: 'fraunces-doux', logo: 'chez-gaby', illustrations: 'oui' }), { marque });
  assert.equal(th.preset, 'chaleureux');
  assert.equal(th.policeTitres, 'fraunces-doux');
  assert.equal(th.logo.cle, 'chez-gaby');
  assert.equal(th.illustrations, true);
  const th2 = construireTheme(reglages({ preset: 'lumineux', police_texte: 'inter' }), { marque });
  assert.equal(th2.preset, 'lumineux');
  assert.equal(th2.policeTexte, 'inter');
  assert.equal(th2.policeTitres, 'fraunces-doux');
});

test('logos de saison : selon les dates, et le choix manuel reste prioritaire', () => {
  const periodes = [
    { logo: '24h-du-mans', du: '2027-06-05', au: '2027-06-14' },
    { logo: 'marche-de-noel', du: '11-21', au: '12-27' },
    { logo: 'fete-nationale', du: '07-10', au: '07-15' },
  ];
  const logo = (t, jour) => construireTheme(reglages({ logos_saison: { active: true, periodes }, ...t }), { marque, aujourdhui: jour }).logo;
  assert.equal(logo({}, '2027-06-10').cle, '24h-du-mans');
  assert.equal(logo({}, '2028-06-10').cle, 'chez-gaby', 'date précise : une seule année');
  assert.equal(logo({}, '2026-12-01').cle, 'marche-de-noel');
  assert.equal(logo({}, '2027-12-01').cle, 'marche-de-noel', '« MM-JJ » : chaque année');
  assert.equal(logo({}, '2027-07-14').cle, 'fete-nationale');
  assert.equal(logo({}, '2027-03-01').cle, 'chez-gaby');
  assert.equal(logo({ logo: 'le-mans-classic' }, '2027-06-10').cle, 'le-mans-classic', 'choix manuel prioritaire');
  assert.equal(logo({ logo: 'texte' }, '2027-06-10').type, 'texte');
  assert.equal(construireTheme(reglages({ logos_saison: { active: false, periodes } }), { marque, aujourdhui: '2027-06-10' }).logo.cle, 'chez-gaby');
  assert.equal(logo({}, '2027-06-10').saison.du, '2027-06-05');
});

test('logo personnalisé (marque > logo) : prioritaire sur tout le reste', () => {
  const th = construireTheme(reglages(), { marque: { ...marque, logo: 'mon-logo.svg' } });
  assert.equal(th.logo.type, 'fichier');
  assert.equal(th.logo.clair, 'mon-logo.svg');
});

test('les fichiers de chaque logo existent (bleu, crème, version complète)', () => {
  for (const [cle, L] of Object.entries(LOGOS)) {
    const fichiers = [`${L.fichier}.svg`, `${L.fichier}-creme.svg`, ...(L.complet ? [`${L.fichier}-complet.svg`, `${L.fichier}-complet-creme.svg`] : [])];
    for (const f of fichiers) assert.ok(existsSync(join(RACINE, 'public', f)), `${cle} : public/${f} manquant`);
  }
  for (const f of ['symbole-g.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icone-192.png', 'illustration-panorama-le-mans.svg']) {
    assert.ok(existsSync(join(RACINE, 'public/marque', f)), `public/marque/${f} manquant`);
  }
});

test('grilles équilibrées : 4 encadrés = 4 en ligne, 2 × 2 ou 1 colonne', () => {
  const B = TYPES_GRILLES.boites;
  assert.equal(colonnes(4, 1240, B).c, 4);
  assert.equal(colonnes(4, 788, B).c, 2);
  assert.equal(colonnes(4, 500, B).c, 2);
  assert.equal(colonnes(4, 300, B).c, 1);
  assert.equal(colonnes(3, 788, B).c, 3);
  assert.equal(colonnes(7, 1240, TYPES_GRILLES.cartes).c, 4, '7 cartes : 4 + 3');
});

test('grilles équilibrées : jamais un élément seul sur sa ligne (sauf centré)', () => {
  for (const [type, t] of Object.entries(TYPES_GRILLES)) {
    for (let n = 2; n <= t.nMax; n++) {
      for (let largeur = 200; largeur <= 1400; largeur += 7) {
        const { c, orphelin } = colonnes(n, largeur, t);
        const reste = n % c;
        assert.ok(c >= 1 && c <= n, `${type} n=${n} l=${largeur}`);
        if (c > 1 && reste === 1) assert.ok(orphelin, `${type} : ${n} éléments sur ${c} colonnes à ${largeur} px laissent un élément seul`);
        if (c > 1 && reste > 1) assert.ok(reste >= Math.ceil(c / 2), `${type} n=${n} l=${largeur} : dernière ligne trop vide`);
      }
    }
  }
});

test('grilles équilibrées : CSS généré protégé pour les anciens navigateurs', () => {
  const css = cssGrilles();
  assert.match(css, /^\/\* Grilles équilibrées/);
  assert.match(css, /@supports \(container-type: inline-size\)/);
  assert.match(css, /\.eq--boites>\.eq__liste:has\(>:nth-child\(4\):last-child\)\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\}/);
  assert.match(css, /:nth-child\(\d+ of :not\(\[hidden\]\)\)/, 'cartes filtrables');
});
