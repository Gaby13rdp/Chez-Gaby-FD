// Tests de l'équivalent indicatif en euros (prix en roupies de la villa) :
// lecture du fichier de la BCE, repli sur le taux de secours, arrondi.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lireTauxBce, tauxEquivalentEuros, URL_BCE } from '../scripts/lib/taux-change.mjs';
import { equivalentEuros, formaterMontant } from '../src/lib/partage/tarifs.js';

// Extrait au format du fichier quotidien publié par la BCE (eurofxref-daily.xml)
const XML_BCE = `<?xml version="1.0" encoding="UTF-8"?>
<gesmes:Envelope xmlns:gesmes="http://www.gesmes.org/xml/2002-08-01" xmlns="http://www.ecb.int/vocabulary/2002-08-01/eurofxref">
  <gesmes:subject>Reference rates</gesmes:subject>
  <gesmes:Sender><gesmes:name>European Central Bank</gesmes:name></gesmes:Sender>
  <Cube>
    <Cube time='2026-11-27'>
      <Cube currency='USD' rate='1.1690'/>
      <Cube currency='JPY' rate='181.25'/>
      <Cube currency='IDR' rate='20136.83'/>
    </Cube>
  </Cube>
</gesmes:Envelope>`;

const reglage = (o = {}) => ({ active: true, source: 'bce', taux_secours: [{ devise: 'IDR', taux: 19500, date: '2026-10-01' }], ...o });
const rapportTest = () => { const r = { avertissements: [] }; r.avertissement = (m) => r.avertissements.push(m); return r; };
const reponse = (texte, ok = true, status = 200) => async (url) => { assert.equal(url, URL_BCE); return { ok, status, text: async () => texte }; };

test('lecture du fichier de la BCE : date et taux par devise', () => {
  assert.deepEqual(lireTauxBce(XML_BCE), { date: '2026-11-27', taux: { USD: 1.169, JPY: 181.25, IDR: 20136.83 } });
  assert.equal(lireTauxBce('<html>Service indisponible</html>'), null);
  assert.equal(lireTauxBce(''), null);
});

test('taux BCE utilisé quand la BCE répond ; aucune lecture pour des prix en euros', async () => {
  const r = rapportTest();
  assert.deepEqual(await tauxEquivalentEuros(reglage(), ['EUR', 'IDR', 'IDR'], { rapport: r, telecharger: reponse(XML_BCE) }),
    { IDR: { taux: 20136.83, date: '2026-11-27', source: 'BCE' } });
  assert.deepEqual(r.avertissements, []);
  let appels = 0;
  assert.deepEqual(await tauxEquivalentEuros(reglage(), ['EUR'], { telecharger: async () => { appels++; } }), {});
  assert.equal(appels, 0, 'pas de lecture de la BCE sans prix dans une autre devise');
  assert.deepEqual(await tauxEquivalentEuros(reglage({ active: false }), ['IDR'], { telecharger: async () => { appels++; } }), {});
  assert.equal(appels, 0);
});

test('BCE en panne ou illisible -> taux de secours et avertissement clair', async () => {
  for (const telecharger of [reponse('', false, 503), reponse('<html>maintenance</html>'), async () => { throw new TypeError('fetch failed'); }]) {
    const r = rapportTest();
    assert.deepEqual(await tauxEquivalentEuros(reglage(), ['IDR'], { rapport: r, telecharger, aujourdhui: '2026-12-01' }),
      { IDR: { taux: 19500, date: '2026-10-01', source: 'secours' } });
    assert.equal(r.avertissements.length, 1);
    assert.match(r.avertissements[0], /taux de la BCE indisponible .* taux de secours du 2026-10-01 est utilisé/);
  }
  // Sans taux de secours pour la devise : équivalent masqué, avec explication
  const r = rapportTest();
  assert.deepEqual(await tauxEquivalentEuros(reglage({ taux_secours: [] }), ['IDR'], { rapport: r, telecharger: reponse('', false, 500) }), {});
  assert.match(r.avertissements[0], /aucun taux pour la devise IDR/);
});

test('source « fixe » : jamais de lecture de la BCE ; rappel si le taux a plus de 3 mois', async () => {
  let appels = 0;
  const r = rapportTest();
  const res = await tauxEquivalentEuros(reglage({ source: 'fixe' }), ['IDR'], { rapport: r, telecharger: async () => { appels++; }, aujourdhui: '2027-02-15' });
  assert.equal(appels, 0);
  assert.deepEqual(res, { IDR: { taux: 19500, date: '2026-10-01', source: 'secours' } });
  assert.equal(r.avertissements.length, 1);
  assert.match(r.avertissements[0], /date du 2026-10-01, il y a plus de 3 mois/);
  const r2 = rapportTest();
  await tauxEquivalentEuros(reglage({ source: 'fixe' }), ['IDR'], { rapport: r2, aujourdhui: '2026-11-15' });
  assert.deepEqual(r2.avertissements, []);
});

test('vérification hors ligne (validation seule) : taux de secours sans avertissement de panne', async () => {
  const r = rapportTest();
  assert.deepEqual(await tauxEquivalentEuros(reglage(), ['IDR'], { rapport: r, horsLigne: true, telecharger: async () => { throw new Error('ne doit pas être appelé'); } }),
    { IDR: { taux: 19500, date: '2026-10-01', source: 'secours' } });
  assert.deepEqual(r.avertissements, []);
});

test('équivalent en euros : arrondi à l’euro, à la dizaine au-delà de 1 000 €, rien pour l’euro', () => {
  const conversion = { IDR: { taux: 20136.83 } };
  assert.equal(equivalentEuros(2550000, 'IDR', conversion), 127);
  assert.equal(equivalentEuros(10200000, 'IDR', conversion), 507);
  assert.equal(equivalentEuros(25000000, 'IDR', conversion), 1240);
  assert.equal(equivalentEuros(2550000, 'idr', conversion), 127, 'code de devise en minuscules accepté');
  assert.equal(equivalentEuros(150, 'EUR', conversion), null);
  assert.equal(equivalentEuros(2550000, 'IDR', {}), null);
  assert.equal(equivalentEuros(2550000, 'IDR', null), null);
  assert.equal(formaterMontant(equivalentEuros(2550000, 'IDR', conversion), 'EUR', 'fr').replace(/\s/g, ' '), '127 €');
});
