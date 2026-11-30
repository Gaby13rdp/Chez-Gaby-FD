// Chargement différé des cartes (Leaflet + tuiles OpenStreetMap, ou Google Maps au clic).
//
// Correctif (novembre 2026) : la feuille de style de Leaflet était importée comme un
// module CSS ; avec « inlineStylesheets: 'always' » (astro.config.mjs), ce fichier
// n'était jamais publié et le chargement échouait sans message : la carte ne
// s'affichait jamais. La feuille est désormais publiée comme un fichier à part
// (?url) et ajoutée à la page au moment d'afficher la carte. En cas d'échec
// (réseau coupé, tuiles indisponibles), un message et un bouton « Réessayer »
// remplacent la carte, avec un lien vers OpenStreetMap.

import feuilleLeaflet from 'leaflet/dist/leaflet.css?url';

type Point = { lat: number; lng: number; rayon?: number; titre: string; url?: string | null };

let feuilleChargee: Promise<void> | null = null;
function chargerFeuille(): Promise<void> {
  if (!feuilleChargee) {
    feuilleChargee = new Promise((ok, echec) => {
      const lien = document.createElement('link');
      lien.rel = 'stylesheet';
      lien.href = feuilleLeaflet;
      lien.onload = () => ok();
      lien.onerror = () => { feuilleChargee = null; lien.remove(); echec(new Error('feuille Leaflet')); };
      document.head.appendChild(lien);
    });
  }
  return feuilleChargee;
}

function etat(conteneur: HTMLElement, quoi: 'chargement' | 'erreur') {
  const fond = conteneur.querySelector<HTMLElement>('.carte-geo__fond');
  if (!fond) return;
  const bouton = fond.querySelector<HTMLButtonElement>('[data-charger-carte]');
  const message = fond.querySelector<HTMLElement>('[data-carte-message]');
  if (quoi === 'chargement') {
    if (bouton) bouton.disabled = true;
    if (message) { message.textContent = conteneur.dataset.texteChargement || ''; message.hidden = false; }
  } else {
    if (bouton) { bouton.disabled = false; bouton.textContent = conteneur.dataset.texteReessayer || bouton.textContent; }
    if (message) { message.textContent = conteneur.dataset.texteErreur || ''; message.hidden = false; }
    fond.querySelector<HTMLElement>('[data-carte-secours]')?.removeAttribute('hidden');
  }
}

async function chargerOsm(conteneur: HTMLElement) {
  if (conteneur.dataset.charge === 'oui' || conteneur.dataset.charge === 'en-cours') return;
  conteneur.dataset.charge = 'en-cours';
  etat(conteneur, 'chargement');
  try {
    const points: Point[] = JSON.parse(conteneur.dataset.points || '[]');
    const [{ default: L }] = await Promise.all([import('leaflet'), chargerFeuille()]);
    const div = document.createElement('div');
    div.className = 'carte-geo__leaflet';
    div.style.cssText = 'position:absolute;inset:0';
    conteneur.appendChild(div);
    const carte = L.map(div, { scrollWheelZoom: false, attributionControl: true });
    carte.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
    const contributeurs = conteneur.dataset.attribution || 'OpenStreetMap';
    const tuiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: `© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">${escapeHtml(contributeurs)}</a>`,
    }).addTo(carte);
    // Fond de carte indisponible (service OpenStreetMap en panne, réseau filtré) : on le dit.
    let tuilesOk = 0, tuilesKo = 0;
    const avis = () => conteneur.querySelector<HTMLElement>('.carte-geo__avis');
    tuiles.on('tileload', () => { tuilesOk++; avis()?.remove(); });
    tuiles.on('tileerror', () => {
      tuilesKo++;
      if (tuilesOk || tuilesKo < 3 || avis()) return;
      const p0 = points[0];
      const bloc = document.createElement('div');
      bloc.className = 'carte-geo__avis';
      bloc.setAttribute('role', 'status');
      bloc.innerHTML = `<span>${escapeHtml(conteneur.dataset.texteErreur || '')}</span>`
        + `<span><button type="button" class="bouton bouton--petit">${escapeHtml(conteneur.dataset.texteReessayer || '↻')}</button>`
        + (p0 ? ` <a href="https://www.openstreetmap.org/#map=15/${p0.lat}/${p0.lng}" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>` : '') + '</span>';
      bloc.querySelector('button')?.addEventListener('click', () => { tuilesKo = 0; bloc.remove(); tuiles.redraw(); });
      conteneur.appendChild(bloc);
    });
    const couleur = getComputedStyle(document.documentElement).getPropertyValue('--lien').trim() || '#A84E28';
    const couches: any[] = [];
    for (const p of points) {
      const couche = p.rayon
        ? L.circle([p.lat, p.lng], { radius: p.rayon, color: couleur, weight: 2, fillColor: couleur, fillOpacity: 0.18 })
        : L.circleMarker([p.lat, p.lng], { radius: 10, color: '#fff', weight: 3, fillColor: couleur, fillOpacity: 1 });
      const texte = p.url ? `<a href="${p.url}">${escapeHtml(p.titre)}</a>` : escapeHtml(p.titre);
      couche.bindPopup(texte).addTo(carte);
      couches.push(couche);
    }
    // Cadrage calculé à partir des points (un cercle n'a pas encore de limites tant que la
    // carte n'a pas de vue : c'était la 2e cause de la carte qui ne s'affichait pas).
    const zoom = Number(conteneur.dataset.zoom) || 15;
    if (points.length === 1 && !points[0].rayon) {
      carte.setView([points[0].lat, points[0].lng], zoom);
    } else {
      const bornes = L.latLngBounds([]);
      for (const p of points) bornes.extend(p.rayon ? L.latLng(p.lat, p.lng).toBounds(p.rayon * 2) : L.latLng(p.lat, p.lng));
      carte.fitBounds(bornes, points.length === 1 ? { padding: [30, 30], maxZoom: 16 } : { padding: [40, 40], maxZoom: 14 });
    }
    conteneur.querySelector('.carte-geo__fond')?.remove();
    conteneur.dataset.charge = 'oui';
  } catch (e) {
    conteneur.querySelector('.carte-geo__leaflet')?.remove();
    conteneur.dataset.charge = '';
    etat(conteneur, 'erreur');
    console.warn('Carte non chargée :', e);
  }
}

function chargerGoogle(conteneur: HTMLElement) {
  if (conteneur.dataset.charge === 'oui') return;
  conteneur.dataset.charge = 'oui';
  const iframe = document.createElement('iframe');
  iframe.src = conteneur.dataset.google || '';
  iframe.title = conteneur.dataset.titreIframe || 'Google Maps';
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  conteneur.innerHTML = '';
  conteneur.appendChild(iframe);
}

function escapeHtml(t: string) {
  return t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

// OpenStreetMap : chargement automatique quand la carte approche de l'écran
// (aucun cookie, aucun consentement nécessaire) ; le bouton sert de secours.
const cartes = document.querySelectorAll<HTMLElement>('[data-carte-geo]');
const observateur = 'IntersectionObserver' in window ? new IntersectionObserver((entrees) => {
  for (const e of entrees) {
    if (e.isIntersecting) {
      observateur?.unobserve(e.target);
      chargerOsm(e.target as HTMLElement);
    }
  }
}, { rootMargin: '200px' }) : null;

cartes.forEach((c) => {
  const bouton = c.querySelector('[data-charger-carte]');
  if (c.dataset.fournisseur === 'osm') {
    bouton?.addEventListener('click', () => chargerOsm(c));
    if (observateur) observateur.observe(c);
    else chargerOsm(c);
  } else {
    bouton?.addEventListener('click', () => chargerGoogle(c));
  }
});
