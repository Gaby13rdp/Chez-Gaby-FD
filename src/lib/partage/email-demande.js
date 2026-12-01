// E-MAILS DE DEMANDE (formulaire de réservation et de contact)
// ---------------------------------------------------------------------------
// Ils sont lus par le propriétaire : objet et contenu toujours en français,
// quelle que soit la langue de la page du voyageur (une ligne « Langue du
// voyageur » l'indique quand ce n'est pas le français).
// - Objet court et lisible : « Demande – Le 47 – 18 au 20 déc. »
// - Contenu : chaque information une seule fois, dans l'ordre de lecture.

import { formaterMontant, equivalentEuros } from './tarifs.js';

const NOMS_LANGUES = { en: 'anglais', id: 'indonésien' };
const versDate = (iso) => new Date(`${iso}T00:00:00Z`);
const moisCourt = new Intl.DateTimeFormat('fr-FR', { month: 'short', timeZone: 'UTC' });
const dateLongue = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;

/** « 1er » pour le premier jour du mois, sinon le numéro. */
const jour = (d) => (d.getUTCDate() === 1 ? '1er' : String(d.getUTCDate()));
const jourMois = (d, avecAnnee) => `${jour(d)} ${moisCourt.format(d)}${avecAnnee ? ` ${d.getUTCFullYear()}` : ''}`;

/** « 18 au 20 déc. », « 30 nov. au 2 déc. », « 30 déc. 2026 au 2 janv. 2027 ». */
export function periodeCourte(arrivee, depart) {
  const a = versDate(arrivee);
  const d = versDate(depart);
  const memeAnnee = a.getUTCFullYear() === d.getUTCFullYear();
  if (memeAnnee && a.getUTCMonth() === d.getUTCMonth()) return `${jour(a)} au ${jourMois(d, false)}`;
  return `${jourMois(a, !memeAnnee)} au ${jourMois(d, !memeAnnee)}`;
}

/** « vendredi 18 décembre 2026 » (avec « 1er » le premier du mois). */
export function dateEnLettres(iso) {
  const d = versDate(iso);
  return dateLongue.format(d).replace(/(^|\s)1(\s)/, '$11er$2');
}

/**
 * Objet de l'e-mail.
 * @param {{ type: 'reservation' | 'contact', logement?: string, arrivee?: string, depart?: string, nom?: string, langue?: string }} o
 */
export function objetEmail({ type, logement = '', arrivee = '', depart = '', nom = '', langue = 'fr' }) {
  const morceaux = type === 'reservation'
    ? ['Demande', logement, arrivee && depart ? periodeCourte(arrivee, depart) : 'dates à préciser']
    : ['Message', nom, logement];
  if (NOMS_LANGUES[langue]) morceaux.push(`en ${NOMS_LANGUES[langue]}`);
  return morceaux.map((m) => String(m || '').trim()).filter(Boolean).join(' – ');
}

/** Détail du prix indicatif (devis calculé par calculerDevis). */
export function texteDevis(dv, { devise = 'EUR', conversion = null, mention = '' } = {}) {
  if (!dv) return '';
  const m = (x) => formaterMontant(x, devise, 'fr');
  const remises = { semaine: 'Remise séjour de 7 nuits et plus', mois: 'Remise séjour de 28 nuits et plus', anticipee: 'Remise réservation anticipée', 'derniere-minute': 'Remise dernière minute' };
  const lignes = [`Total : ${m(dv.total)}`];
  const euros = equivalentEuros(dv.total, devise, conversion);
  if (euros != null) lignes[0] += ` (≈ ${formaterMontant(euros, 'EUR', 'fr')}, indicatif)`;
  lignes.push(`Hébergement : ${dv.nuits} × ${m(Math.round((dv.hebergement / dv.nuits) * 100) / 100)} (moyenne par nuit) = ${m(dv.hebergement)}`);
  if (dv.remise?.montant) lignes.push(`${remises[dv.remise.motifs?.[0]] || 'Remise'} : −${m(dv.remise.montant)}`);
  if (dv.supplementVoyageurs) lignes.push(`Voyageurs supplémentaires : ${m(dv.supplementVoyageurs)}`);
  if (dv.menage) lignes.push(`Frais de ménage : ${m(dv.menage)}`);
  if (dv.fraisAnimaux) lignes.push(`Frais animaux : ${m(dv.fraisAnimaux)}`);
  if (dv.taxeSejour) lignes.push(`Taxe de séjour : ${m(dv.taxeSejour)}`);
  if (dv.caution) lignes.push(`Dépôt de garantie (non encaissé) : ${m(dv.caution)}`);
  if (mention) lignes.push(mention);
  return lignes.join('\n');
}

/**
 * Séjour demandé : logement, dates, voyageurs, prix indicatif (clés en français,
 * affichées telles quelles dans l'e-mail).
 */
export function champsSejour({ logement = '', arrivee = '', depart = '', nuits = 0, adultes = 0, enfants = 0, animaux = 0, devis = '' }) {
  const c = {};
  if (logement) c.Logement = logement;
  c.Dates = arrivee && depart ? `du ${dateEnLettres(arrivee)} au ${dateEnLettres(depart)} (${pluriel(nuits, 'nuit', 'nuits')})` : 'à préciser';
  c.Voyageurs = [pluriel(adultes, 'adulte', 'adultes'), enfants ? pluriel(enfants, 'enfant', 'enfants') : '', animaux ? pluriel(animaux, 'animal', 'animaux') : '']
    .filter(Boolean).join(' + ');
  if (devis) c['Prix indicatif'] = devis;
  return c;
}

/**
 * Contenu complet envoyé au service d'e-mail : séjour éventuel, puis
 * coordonnées et message du voyageur. « email » garde ce nom : le service
 * s'en sert comme adresse de réponse.
 */
export function champsEmail({ sejour = {}, logement = '', nom = '', email = '', telephone = '', heureArrivee = '', message = '', langue = 'fr' }) {
  const c = { ...sejour };
  if (logement && !c.Logement) c.Logement = logement;
  c.Nom = nom;
  c.email = email;
  if (telephone) c['Téléphone'] = telephone;
  if (heureArrivee) c["Heure d'arrivée"] = heureArrivee;
  if (message) c.Message = message;
  if (NOMS_LANGUES[langue]) c['Langue du voyageur'] = `${NOMS_LANGUES[langue]} (demande envoyée depuis la page en ${NOMS_LANGUES[langue]})`;
  return c;
}

/** Les mêmes informations en texte (envoi par le logiciel de messagerie). */
export function texteEmail(champs) {
  return Object.entries(champs).map(([k, v]) => (String(v).includes('\n') ? `${k === 'email' ? 'E-mail' : k} :\n${v}` : `${k === 'email' ? 'E-mail' : k} : ${v}`)).join('\n');
}
