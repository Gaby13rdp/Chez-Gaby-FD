// ÉQUIVALENT INDICATIF EN EUROS (prix en roupies de la Villa Sagara…)
// ---------------------------------------------------------------------------
// Taux de référence de la Banque centrale européenne (publiés chaque jour
// ouvré vers 16 h, heure de Paris), relus à chaque construction du site, donc
// au moins toutes les 4 h. Si la BCE ne répond pas, ou avec « source: fixe »,
// le taux de secours de config/site.yml > equivalent_euros est utilisé.
// Le prix dans la devise du logement reste toujours le prix de référence :
// l'équivalent en euros n'est qu'une indication pour le voyageur.

export const URL_BCE = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';

/** Lit le fichier quotidien de la BCE : { date: 'AAAA-MM-JJ', taux: { USD: 1.17, IDR: 20136.83, … } } (null si illisible). */
export function lireTauxBce(xml) {
  const texte = String(xml || '');
  const date = texte.match(/time=['"](\d{4}-\d{2}-\d{2})['"]/)?.[1];
  const taux = {};
  for (const m of texte.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"](\d+(?:\.\d+)?)['"]/g)) {
    const v = Number(m[2]);
    if (v > 0) taux[m[1]] = v;
  }
  return date && Object.keys(taux).length ? { date, taux } : null;
}

/**
 * Taux à utiliser pour chaque devise des logements (unités de la devise pour 1 €).
 * @param {object} reglage  config/site.yml > equivalent_euros (validé)
 * @param {string[]} devises devises des logements publiés
 * @param {object} options  { rapport, horsLigne, telecharger, aujourdhui }
 * @returns {Promise<Record<string, { taux: number, date: string, source: 'BCE' | 'secours' }>>}
 */
export async function tauxEquivalentEuros(reglage, devises, { rapport = null, horsLigne = false, telecharger = fetch, aujourdhui = new Date().toISOString().slice(0, 10) } = {}) {
  const resultat = {};
  const aConvertir = [...new Set((devises || []).map((d) => String(d || '').toUpperCase()))].filter((d) => d && d !== 'EUR');
  if (!reglage?.active || !aConvertir.length) return resultat;
  const secours = Object.fromEntries((reglage.taux_secours || []).filter((x) => x?.devise && Number(x.taux) > 0).map((x) => [String(x.devise).toUpperCase(), x]));

  let bce = null;
  let raison = '';
  if (reglage.source !== 'fixe') {
    if (horsLigne) raison = 'lecture désactivée pour cette vérification';
    else {
      try {
        const r = await telecharger(URL_BCE, { signal: AbortSignal.timeout(10000), headers: { Accept: 'application/xml, text/xml;q=0.9, */*;q=0.5' } });
        if (!r.ok) throw new Error(`erreur HTTP ${r.status}`);
        bce = lireTauxBce(await r.text());
        if (!bce) raison = 'réponse illisible';
      } catch (e) {
        raison = e?.name === 'TimeoutError' ? 'pas de réponse après 10 secondes' : (e?.cause?.code || e?.message || String(e));
      }
    }
  }

  for (const d of aConvertir) {
    if (bce?.taux[d]) { resultat[d] = { taux: bce.taux[d], date: bce.date, source: 'BCE' }; continue; }
    const s = secours[d];
    if (!s) {
      rapport?.avertissement(`Équivalent en euros : aucun taux pour la devise ${d} (BCE ${raison || 'sans cette devise'}, et pas de taux de secours dans config/site.yml > equivalent_euros). L'équivalent en euros n'est pas affiché.`);
      continue;
    }
    resultat[d] = { taux: Number(s.taux), date: s.date, source: 'secours' };
    if (reglage.source !== 'fixe' && !horsLigne) {
      rapport?.avertissement(`Équivalent en euros : taux de la BCE indisponible (${raison || `devise ${d} absente`}) : le taux de secours du ${s.date} est utilisé (config/site.yml > equivalent_euros). Rien à faire si cela reste ponctuel.`);
    }
    const age = (Date.parse(`${aujourdhui}T00:00:00Z`) - Date.parse(`${s.date}T00:00:00Z`)) / 86400000;
    if (reglage.source === 'fixe' && age > 92) {
      rapport?.avertissement(`Équivalent en euros : le taux ${d} date du ${s.date}, il y a plus de 3 mois. Mettez-le à jour dans config/site.yml > equivalent_euros (taux de référence de la BCE), ou passez « source: bce ».`);
    }
  }
  return resultat;
}
