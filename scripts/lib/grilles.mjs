// GRILLES ÉQUILIBRÉES (cartes, encadrés, avis, pied de page…)
// ---------------------------------------------------------------------------
// Problème réglé : avec une grille « automatique », 4 encadrés pouvaient
// s'afficher en 3 + 1 (un encadré seul sur sa ligne). Ici, le nombre de
// colonnes dépend à la fois de la place disponible ET du nombre d'éléments
// visibles : 4 encadrés -> 4 sur une ligne, sinon 2 × 2, sinon 1 colonne ;
// 6 -> 3 + 3 ; 7 -> 4 + 3… sans jamais laisser un élément seul quand une
// disposition équilibrée existe. Si aucune n'existe (ex. 7 cartes sur une
// tablette), le dernier élément est centré (type « centre ») ou les éléments
// passent sur une colonne (types « colonne »).
//
// Fonctionne sans JavaScript (CSS : requêtes de conteneur et :has()), y
// compris quand des cartes sont masquées par les filtres (attribut hidden).
// Le CSS est généré à chaque construction (src/genere/grilles.css).
//
// Utilisation dans une page : <div class="eq eq--cartes"><div class="eq__liste grille">…</div></div>

export const TYPES_GRILLES = {
  // min : largeur confortable d'un élément ; minSerre : largeur minimale acceptable
  // filtrable : des éléments peuvent être masqués (filtres de la liste des logements)
  cartes: { min: 260, minSerre: 220, ecart: 24, repli: 'centre', nMax: 12, filtrable: true }, // logements, adresses, guides
  boites: { min: 220, minSerre: 180, ecart: 24, repli: 'colonne', egal: true, nMax: 8 },     // « Pourquoi réserver en direct », points forts
  avis: { min: 300, minSerre: 260, ecart: 24, repli: 'centre', nMax: 10 },
  tuiles: { min: 320, minSerre: 280, ecart: 24, repli: 'colonne', nMax: 6 },                // destinations
  groupes: { min: 300, minSerre: 270, ecart: 32, repli: 'colonne', nMax: 9 },               // « À proximité » (catégories)
  infos: { min: 190, minSerre: 150, ecart: 12, repli: 'colonne', egal: true, nMax: 4 },      // arrivée / départ / caution
  pied: { min: 190, minSerre: 160, ecart: 32, repli: 'colonne', nMax: 6 },                  // colonnes du pied de page
  photos: { min: 160, minSerre: 120, ecart: 12, repli: 'colonne', nMax: 6 },                // vignettes (page d'une adresse)
};
const LARGEUR_MAX = 1400;

const comparer = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };

/** Nombre de colonnes pour n éléments dans un conteneur de « largeur » pixels. */
export function colonnes(n, largeur, { min, minSerre, ecart, repli }) {
  const k1 = Math.max(1, Math.floor((largeur + ecart) / (min + ecart)));
  const k2 = Math.max(k1, Math.floor((largeur + ecart) / (minSerre + ecart)));
  if (n <= 1) return { c: 1, orphelin: false };
  if (n <= k1) return { c: n, orphelin: false };
  // Dernière ligne complète, ou au moins à moitié pleine (et jamais un seul élément)
  const equilibree = (c) => n % c === 0 || n % c >= Math.max(2, Math.ceil(c / 2));
  let meilleur = null;
  for (let c = k2; c >= 2; c--) {
    if (!equilibree(c)) continue;
    const rangs = Math.ceil(n / c);
    // Priorités : largeur confortable, peu de lignes, lignes pleines, plus de colonnes
    const score = [c <= k1 ? 0 : 1, rangs, c * rangs - n, -c];
    if (!meilleur || comparer(score, meilleur.score) < 0) meilleur = { c, score };
  }
  if (meilleur) return { c: meilleur.c, orphelin: false };
  if (repli === 'centre' && k1 >= 2) return { c: k1, orphelin: n % k1 === 1 };
  return { c: 1, orphelin: false };
}

/** CSS complet des grilles équilibrées. */
export function cssGrilles() {
  // Navigateurs trop anciens (sans requêtes de conteneur ni :has) : la grille
  // automatique de global.css s'applique telle quelle.
  const lignes = [
    '/* Grilles équilibrées — fichier généré par scripts/lib/grilles.mjs (ne pas modifier). */',
    '@supports (container-type: inline-size) and selector(:has(*)) and selector(:nth-child(1 of *)) {',
    '.eq { container-type: inline-size; min-width: 0; }',
    '.eq > .eq__liste { display: grid; grid-template-columns: minmax(0, 1fr); }',
  ];
  for (const [type, t] of Object.entries(TYPES_GRILLES)) {
    const liste = `.eq--${type}>.eq__liste`;
    // Élément n°n (parmi les visibles) ; « exactement n éléments visibles »
    const ieme = (n) => (t.filtrable ? `:nth-child(${n} of :not([hidden]))` : `:nth-child(${n})`);
    const exactement = (n) => (t.filtrable ? `:has(>${ieme(n)}:nth-last-child(1 of :not([hidden])))` : `:has(>:nth-child(${n}):last-child)`);
    lignes.push(`/* ${type} */`);
    lignes.push(`${liste}{column-gap:${t.ecart}px}`);
    if (t.egal) lignes.push(`${liste}{grid-auto-rows:1fr}`);
    // Au-delà de nMax éléments : grille automatique classique
    lignes.push(`@container (min-width:${t.min * 2 + t.ecart}px){${liste}:has(>${ieme(t.nMax + 1)}){grid-template-columns:repeat(auto-fill,minmax(${t.min}px,1fr))}}`);
    for (let n = 2; n <= t.nMax; n++) {
      let precedent = { c: 1, orphelin: false };
      for (let w = 0; w <= LARGEUR_MAX; w++) {
        const r = colonnes(n, w, t);
        if (r.c === precedent.c && r.orphelin === precedent.orphelin) continue;
        const sel = `${liste}${exactement(n)}`;
        const orphelin = r.orphelin
          ? `${sel}>${ieme(n)}{grid-column:1/-1;justify-self:center;width:calc((100% - ${(r.c - 1) * t.ecart}px)/${r.c})}`
          : (precedent.orphelin ? `${sel}>${ieme(n)}{grid-column:auto;justify-self:stretch;width:auto}` : '');
        lignes.push(`@container (min-width:${w}px){${sel}{grid-template-columns:repeat(${r.c},minmax(0,1fr))}${orphelin}}`);
        precedent = r;
      }
    }
  }
  lignes.push('}');
  return lignes.join('\n') + '\n';
}
