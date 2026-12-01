// SÉLECTEUR DE DATES de la recherche (accueil) et des filtres (liste)
// ---------------------------------------------------------------------------
// Balisage : src/components/ChoixDates.astro. Un bouton ouvre une fenêtre
// avec le calendrier des fiches (moteur commun calendrier-plage.ts) :
// 1er clic = arrivée, 2e clic = départ, puis la fenêtre se ferme et le focus
// revient sur le bouton. Échap, la croix ou un clic à côté ferment sans rien
// changer. Les dates sont écrites dans les champs « arrivee » / « depart »
// du formulaire (AAAA-MM-JJ), qui sont envoyés comme avant ; un événement
// « change » prévient la page (filtres de la liste).

import { ajouterJours, ajouterMois, ecartJours, aujourdhui, estDateValide } from '../lib/partage/dates.js';
import { creerCalendrierPlage, type EtatPlage } from './calendrier-plage';

export function brancherChoixDates(racine: HTMLElement) {
  const T: Record<string, string> = JSON.parse(racine.dataset.textes || '{}');
  const champA = racine.querySelector<HTMLInputElement>('[data-date-arrivee]');
  const champD = racine.querySelector<HTMLInputElement>('[data-date-depart]');
  const bouton = racine.querySelector<HTMLButtonElement>('[data-ouvrir-dates]');
  const dialogue = racine.querySelector<HTMLDialogElement>('dialog');
  const cal = dialogue?.querySelector<HTMLElement>('[data-calendrier]');
  if (!champA || !champD || !bouton || !dialogue || !cal) return null;
  const consigne = cal.querySelector<HTMLElement>('[data-consigne]');
  const effacer = cal.querySelector<HTMLButtonElement>('[data-effacer-dates]');

  const locale = racine.dataset.locale || document.documentElement.lang || 'fr-FR';
  let fuseau: string | undefined;
  try { fuseau = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* fuseau par défaut */ }
  const today = aujourdhui(fuseau);
  const horizon = ajouterMois(today, Number(racine.dataset.horizonMois) || 18);
  const fmtCourt = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const fmtLong = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const court = (d: string) => fmtCourt.format(new Date(d + 'T00:00:00Z'));
  const nuits = (a: string, d: string) => { const n = ecartJours(a, d); return (T[n > 1 ? 'nuit_plusieurs' : 'nuit_un'] || '{n}').replace('{n}', String(n)); };

  // La fenêtre est rattachée à la page : elle n'hérite ainsi d'aucun style
  // de la barre de recherche (texte blanc du bandeau) ou de la barre de filtres.
  document.body.append(dialogue);
  champA.min = today; champD.min = today;

  const etat: EtatPlage = { arrivee: null, depart: null, mode: 'arrivee' };

  /** Dates déjà validées (celles du formulaire). */
  function lireChamps() {
    const a = champA!.value, d = champD!.value;
    const arrivee = estDateValide(a) && a >= today ? a : null;
    const depart = arrivee && estDateValide(d) && d > arrivee ? d : null;
    return { arrivee, depart };
  }

  function majBouton() {
    const { arrivee, depart } = lireChamps();
    const va = bouton!.querySelector('[data-valeur-arrivee]'), vd = bouton!.querySelector('[data-valeur-depart]'), vp = bouton!.querySelector('[data-valeur-plage]');
    if (va) va.textContent = arrivee ? court(arrivee) : T.choisir;
    if (vd) vd.textContent = depart ? court(depart) : T.choisir;
    if (vp) vp.textContent = arrivee && depart ? `${court(arrivee)} → ${court(depart)}` : arrivee ? `${court(arrivee)} → …` : T.dates;
    bouton!.querySelector<HTMLElement>('[data-prefixe-dates]')?.toggleAttribute('hidden', !arrivee);
    if (bouton!.classList.contains('puce')) bouton!.classList.toggle('active', !!(arrivee && depart));
  }

  function majConsigne() {
    if (consigne) consigne.textContent = etat.arrivee && etat.depart ? `${court(etat.arrivee)} → ${court(etat.depart)} · ${nuits(etat.arrivee, etat.depart)}` : etat.mode === 'depart' ? T.selection_depart : T.selection_arrivee;
    if (effacer) effacer.hidden = !etat.arrivee;
  }

  /** Écrit les dates dans le formulaire et prévient la page. */
  function ecrireChamps(arrivee: string | null, depart: string | null) {
    champA!.value = arrivee || '';
    champD!.min = arrivee ? ajouterJours(arrivee, 1) : today;
    champD!.value = depart || '';
    champD!.dispatchEvent(new Event('change', { bubbles: true }));
    majBouton();
  }

  const calendrier = creerCalendrierPlage({
    racine: cal,
    locale,
    premierJour: racine.dataset.premierJour === 'dimanche' ? 'dimanche' : 'lundi',
    moisOrdi: Number(racine.dataset.moisOrdi) || 2,
    moisMobile: Number(racine.dataset.moisMobile) || 1,
    aujourdhui: today,
    horizon,
    etat: () => etat,
    infoJour: (date) => {
      let libelle = fmtLong.format(new Date(date + 'T00:00:00Z'));
      if (date === etat.arrivee) libelle += ` (${T.arrivee})`;
      if (date === etat.depart) libelle += ` (${T.depart})`;
      return { selectionnable: date >= today && date <= horizon, libelle };
    },
    choisir: (date) => {
      if (etat.mode === 'depart' && etat.arrivee && date > etat.arrivee) {
        etat.depart = date; etat.mode = 'arrivee';
        majConsigne();
        calendrier.rendre(true);
        ecrireChamps(etat.arrivee, etat.depart);
        // Le séjour reste affiché un instant, puis la fenêtre se ferme
        setTimeout(() => dialogue.close(), 220);
      } else {
        etat.arrivee = date; etat.depart = null; etat.mode = 'depart';
        majConsigne();
        calendrier.rendre(true);
      }
    },
  });

  function ouvrir(mode: 'arrivee' | 'depart') {
    const { arrivee, depart } = lireChamps();
    etat.arrivee = arrivee; etat.depart = depart;
    etat.mode = arrivee && (!depart || mode === 'depart') ? 'depart' : 'arrivee';
    calendrier.vue.focus = mode === 'depart' && depart ? depart : null;
    calendrier.allerAuMois(arrivee || today);
    majConsigne();
    calendrier.rendre();
    dialogue!.showModal();
    calendrier.focusGrille();
  }

  bouton.addEventListener('click', (ev) => {
    ouvrir((ev.target as HTMLElement).closest('[data-moitie="depart"]') ? 'depart' : 'arrivee');
  });
  effacer?.addEventListener('click', () => {
    etat.arrivee = null; etat.depart = null; etat.mode = 'arrivee';
    ecrireChamps(null, null);
    majConsigne();
    calendrier.rendre();
    calendrier.focusGrille();
  });
  dialogue.querySelector('[data-fermer-dates]')?.addEventListener('click', () => dialogue.close());
  dialogue.addEventListener('click', (ev) => { if (ev.target === dialogue) dialogue.close(); });
  dialogue.addEventListener('close', () => { majBouton(); bouton.focus(); });
  // « Réinitialiser » (liste) et retour arrière du navigateur
  champA.form?.addEventListener('reset', () => setTimeout(majBouton));
  window.addEventListener('pageshow', majBouton);
  majBouton();
  return { majBouton };
}
