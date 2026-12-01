// CALENDRIER DE PLAGE DE DATES (arrivée → départ)
// ---------------------------------------------------------------------------
// Moteur commun à la fiche logement (disponibilités, devis : reservation.ts),
// à la recherche de l'accueil et à la barre de filtres de la liste
// (choix-dates.ts). Il dessine N mois (balisage de Calendrier.astro) et gère
// la souris et le clavier :
//   flèches = jour / semaine, Page précédente / suivante = mois,
//   Début / Fin = début / fin de semaine, Entrée ou Espace = choisir.
// La page fournit l'état (arrivée, départ, étape), l'état de chaque jour
// (choisissable ou non, libellé lu par les lecteurs d'écran) et ce qu'il faut
// faire quand une date est choisie.

import { ajouterJours, ajouterMois, jourSemaine } from '../lib/partage/dates.js';

export interface EtatPlage { arrivee: string | null; depart: string | null; mode: 'arrivee' | 'depart' }
export interface InfoJour { selectionnable: boolean; departSeul?: boolean; libelle: string }
export interface OptionsCalendrier {
  racine: HTMLElement;                       // élément [data-calendrier]
  locale: string;
  premierJour?: 'lundi' | 'dimanche';
  moisOrdi?: number;                         // mois affichés à partir de 900 px de large
  moisMobile?: number;
  aujourdhui: string;                        // AAAA-MM-JJ (fuseau du logement)
  horizon: string;                           // dernière date choisissable
  etat: () => EtatPlage;
  infoJour: (date: string) => InfoJour;
  choisir: (date: string) => void;
}

export function creerCalendrierPlage(o: OptionsCalendrier) {
  const listeMois = o.racine.querySelector<HTMLElement>('[data-mois-liste]');
  const prec = o.racine.querySelector<HTMLButtonElement>('[data-mois-precedent]');
  const suiv = o.racine.querySelector<HTMLButtonElement>('[data-mois-suivant]');
  const fmtMois = new Intl.DateTimeFormat(o.locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const fmtJour = new Intl.DateTimeFormat(o.locale, { weekday: 'short', timeZone: 'UTC' });
  const objDate = (d: string) => new Date(d + 'T00:00:00Z');
  const ordi = window.matchMedia('(min-width: 900px)');
  const nbMois = () => (ordi.matches ? o.moisOrdi : o.moisMobile) || 1;
  const premierJour = o.premierJour === 'dimanche' ? 6 : 0; // index lundi = 0
  const premierDuMois = (d: string) => d.slice(0, 8) + '01';
  // Vue : premier mois affiché et date qui reçoit le focus clavier
  const vue = { moisDebut: premierDuMois(o.aujourdhui), focus: null as string | null };

  function rendre(focusApres = false) {
    if (!listeMois) return;
    const st = o.etat();
    const html: string[] = [];
    const nomsJours = Array.from({ length: 7 }, (_, i) => fmtJour.format(objDate(ajouterJours('2024-01-01', (i + premierJour) % 7))));
    let cibleFocus = vue.focus;
    const premiereVue = vue.moisDebut;
    const derniereVue = ajouterJours(ajouterMois(premiereVue, nbMois()), -1);
    if (!cibleFocus || cibleFocus < premiereVue || cibleFocus > derniereVue) {
      cibleFocus = (st.arrivee && st.arrivee >= premiereVue && st.arrivee <= derniereVue) ? st.arrivee
        : (o.aujourdhui >= premiereVue && o.aujourdhui <= derniereVue ? o.aujourdhui : premiereVue);
    }
    for (let m = 0; m < nbMois(); m++) {
      const debut = ajouterMois(premiereVue, m);
      const [an, mo] = debut.split('-').map(Number);
      const nbJours = new Date(Date.UTC(an, mo, 0)).getUTCDate();
      const decalage = (jourSemaine(debut) - premierJour + 7) % 7;
      html.push(`<div class="calendrier__mois"><h3>${fmtMois.format(objDate(debut))}</h3><table role="grid" aria-label="${fmtMois.format(objDate(debut))}"><thead><tr>${nomsJours.map((j) => `<th scope="col" abbr="${j}">${j.replace('.', '')}</th>`).join('')}</tr></thead><tbody><tr>`);
      for (let i = 0; i < decalage; i++) html.push('<td></td>');
      for (let j = 1; j <= nbJours; j++) {
        const date = `${debut.slice(0, 8)}${String(j).padStart(2, '0')}`;
        const info = o.infoJour(date);
        const classes = ['jour'];
        if (date === o.aujourdhui) classes.push('jour--aujourdhui');
        if (info.departSeul) classes.push('jour--depart-seul');
        if (st.arrivee && st.depart && date >= st.arrivee && date <= st.depart) classes.push('jour--dans-sejour');
        if (date === st.arrivee) classes.push('jour--debut');
        if (date === st.depart) classes.push('jour--fin');
        html.push(`<td role="gridcell"><button type="button" class="${classes.join(' ')}" data-date="${date}" tabindex="${date === cibleFocus ? 0 : -1}" aria-label="${info.libelle}"${info.selectionnable ? '' : ' aria-disabled="true"'}${date === st.arrivee || date === st.depart ? ' aria-pressed="true"' : ''}>${j}</button></td>`);
        if ((decalage + j) % 7 === 0 && j < nbJours) html.push('</tr><tr>');
      }
      html.push('</tr></tbody></table></div>');
    }
    listeMois.innerHTML = html.join('');
    if (prec) prec.disabled = premiereVue <= premierDuMois(o.aujourdhui);
    if (suiv) suiv.disabled = ajouterMois(premiereVue, nbMois()) > o.horizon;
    if (focusApres) listeMois.querySelector<HTMLButtonElement>(`[data-date="${cibleFocus}"]`)?.focus();
  }

  /** Affiche le mois de cette date (sans la choisir). */
  function allerAuMois(date: string) {
    vue.moisDebut = premierDuMois(date);
  }

  function deplacerFocus(date: string) {
    if (date < premierDuMois(o.aujourdhui) || date > o.horizon) return;
    vue.focus = date;
    const fin = ajouterJours(ajouterMois(vue.moisDebut, nbMois()), -1);
    if (date < vue.moisDebut) vue.moisDebut = premierDuMois(date);
    else if (date > fin) vue.moisDebut = ajouterMois(premierDuMois(date), -(nbMois() - 1));
    rendre(true);
  }

  /** Met le focus clavier sur la date active de la grille (après ouverture ou défilement). */
  function focusGrille(options?: FocusOptions) {
    listeMois?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus(options);
  }

  listeMois?.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-date]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    vue.focus = b.dataset.date!;
    o.choisir(b.dataset.date!);
  });
  listeMois?.addEventListener('keydown', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-date]');
    if (!b) return;
    const d = b.dataset.date!;
    const pas: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (pas[ev.key] !== undefined) { ev.preventDefault(); deplacerFocus(ajouterJours(d, pas[ev.key])); }
    else if (ev.key === 'PageUp') { ev.preventDefault(); deplacerFocus(ajouterMois(d, -1)); }
    else if (ev.key === 'PageDown') { ev.preventDefault(); deplacerFocus(ajouterMois(d, 1)); }
    else if (ev.key === 'Home') { ev.preventDefault(); deplacerFocus(ajouterJours(d, -((jourSemaine(d) - premierJour + 7) % 7))); }
    else if (ev.key === 'End') { ev.preventDefault(); deplacerFocus(ajouterJours(d, 6 - ((jourSemaine(d) - premierJour + 7) % 7))); }
  });
  // Changement de mois. Si le bouton devient inactif (premier ou dernier mois),
  // le focus clavier passe sur la grille au lieu d'être perdu.
  const changerMois = (pas: number, bouton: HTMLButtonElement) => {
    vue.moisDebut = ajouterMois(vue.moisDebut, pas); vue.focus = null; rendre();
    if (bouton.disabled && document.activeElement === bouton) focusGrille();
  };
  prec?.addEventListener('click', () => changerMois(-1, prec));
  suiv?.addEventListener('click', () => changerMois(1, suiv));
  ordi.addEventListener?.('change', () => rendre());

  return { vue, rendre, allerAuMois, focusGrille, nbMois };
}
