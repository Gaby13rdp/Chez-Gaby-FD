// E-mails de demande : objet court en français, contenu sans doublon.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { periodeCourte, dateEnLettres, objetEmail, champsSejour, champsEmail, texteDevis, texteEmail } from '../src/lib/partage/email-demande.js';

test('période courte : même mois, mois différents, années différentes, 1er du mois', () => {
  assert.equal(periodeCourte('2026-12-18', '2026-12-20'), '18 au 20 déc.');
  assert.equal(periodeCourte('2027-02-27', '2027-03-02'), '27 févr. au 2 mars');
  assert.equal(periodeCourte('2026-12-30', '2027-01-02'), '30 déc. 2026 au 2 janv. 2027');
  assert.equal(periodeCourte('2027-05-01', '2027-05-03'), '1er au 3 mai');
  assert.equal(periodeCourte('2027-04-29', '2027-05-01'), '29 avr. au 1er mai');
  assert.equal(dateEnLettres('2027-01-01'), 'vendredi 1er janvier 2027');
  assert.equal(dateEnLettres('2026-12-18'), 'vendredi 18 décembre 2026');
});

test('objet : demande datée, sans dates, message de contact, page en anglais', () => {
  assert.equal(objetEmail({ type: 'reservation', logement: 'Le 47', arrivee: '2026-12-18', depart: '2026-12-20' }), 'Demande – Le 47 – 18 au 20 déc.');
  assert.equal(objetEmail({ type: 'reservation', logement: 'Villa Sagara' }), 'Demande – Villa Sagara – dates à préciser');
  assert.equal(objetEmail({ type: 'reservation', logement: 'Le 47', arrivee: '2026-12-18', depart: '2026-12-20', langue: 'en' }), 'Demande – Le 47 – 18 au 20 déc. – en anglais');
  assert.equal(objetEmail({ type: 'contact', nom: ' Marie Durand ', logement: '' }), 'Message – Marie Durand');
  assert.equal(objetEmail({ type: 'contact', nom: 'John', logement: 'Le 37 Gare', langue: 'en' }), 'Message – John – Le 37 Gare – en anglais');
});

test('contenu : chaque information une seule fois, clés en français, « email » pour la réponse', () => {
  const devis = { nuits: 2, hebergement: 94, total: 101.5, remise: { montant: 0, motifs: [] }, supplementVoyageurs: 0, menage: 0, fraisAnimaux: 0, taxeSejour: 7.5, caution: 300 };
  const sejour = champsSejour({ logement: 'Le 47', arrivee: '2026-12-18', depart: '2026-12-20', nuits: 2, adultes: 2, enfants: 1, animaux: 0, devis: texteDevis(devis) });
  const c = champsEmail({ sejour, nom: 'Marie Durand', email: 'marie@example.org', telephone: '', heureArrivee: '18:00', message: 'Bonjour', langue: 'en' });
  assert.deepEqual(Object.keys(c), ['Logement', 'Dates', 'Voyageurs', 'Prix indicatif', 'Nom', 'email', "Heure d'arrivée", 'Message', 'Langue du voyageur']);
  assert.equal(c.Dates, 'du vendredi 18 décembre 2026 au dimanche 20 décembre 2026 (2 nuits)');
  assert.equal(c.Voyageurs, '2 adultes + 1 enfant');
  assert.match(c['Prix indicatif'], /^Total : 101,50 €\nHébergement : 2 × 47 € \(moyenne par nuit\) = 94 €\nTaxe de séjour : 7,50 €\nDépôt de garantie \(non encaissé\) : 300 €$/);
  // aucune valeur répétée (le nom n'apparaît qu'une fois, pas de récapitulatif en double)
  const valeurs = Object.values(c);
  assert.equal(new Set(valeurs).size, valeurs.length);
  assert.match(texteEmail(c), /^Logement : Le 47\nDates : du vendredi/);
  assert.match(texteEmail(c), /\nE-mail : marie@example\.org\n/);
});

test('contenu : roupies avec équivalent indicatif en euros', () => {
  const devis = { nuits: 4, hebergement: 10000000, total: 10000000, remise: { montant: 0, motifs: [] }, supplementVoyageurs: 0, menage: 0, fraisAnimaux: 0, taxeSejour: 0, caution: 0 };
  const t = texteDevis(devis, { devise: 'IDR', conversion: { IDR: { taux: 20000 } } });
  assert.match(t, /^Total : 10 000 000 IDR \(≈ 500 €, indicatif\)/);
});
