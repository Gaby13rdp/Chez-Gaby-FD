# Site de réservation directe — locations de vacances

Site « Chez Gaby » pour louer en direct, sans commission, des logements présents par ailleurs sur Airbnb et Booking.com : sept studios et appartements au Mans (Le 84, Le 47, Le 37 Gare), la Villa Sagara à Balangan (Bali), et autant d'adresses et de logements que nécessaire ensuite. Adresse : **https://chezgaby.fr** (hébergé chez Cloudflare), e-mail **contact@chezgaby.fr**.

- **Gratuit à héberger** (Cloudflare ou GitHub Pages), rapide, sans serveur à entretenir.
- **Calendriers synchronisés** avec Airbnb, Booking.com et Google Agenda toutes les 30 minutes : les dates prises sont grisées sur le site.
- **Devis automatique** : prix direct (−15 % par rapport à Booking ou Airbnb, réglable), saisons, week-ends, périodes spéciales, remises, ménage, taxe de séjour, acompte.
- **Demande de réservation** par formulaire, téléphone ou WhatsApp (message prérempli) ; paiement en ligne de l'acompte en option.
- **Français, anglais, indonésien** ; euros et roupies.
- **Référencement soigné** (plan du site, données structurées, aperçus de partage), **accessible** (WCAG 2.2 AA visé) et **respectueux de la vie privée** (aucun cookie par défaut).
- **Gestion sans code** : interface d'édition Pages CMS, formulaires pour créer ou supprimer un logement, messages d'erreur en français. Une erreur de saisie ne casse jamais le site en ligne.

## Démarrer

Suivez **[docs/01-mise-en-ligne.md](docs/01-mise-en-ligne.md)** : 30 à 45 minutes pour un site en ligne en mode démonstration, avec des données d'exemple marquées « EXEMPLE ».

## Documentation

| Guide | Contenu |
|---|---|
| [01 — Mise en ligne](docs/01-mise-en-ligne.md) | compte GitHub, publication, nom de domaine, Cloudflare |
| [02 — Utilisation quotidienne](docs/02-utilisation-quotidienne.md) | Pages CMS, prix, logements, avis, traductions, formulaire de demande (Web3Forms), aide-mémoire Markdown |
| [03 — Photos](docs/03-photos.md) | prise de vue, noms, envoi, légendes, import depuis Booking et Airbnb, iPhone |
| [04 — Calendriers](docs/04-calendriers-ical.md) | état de la mise en place, Airbnb, Booking, agendas Google « direct », secrets, liste du workflow, délais |
| [05 — Réglages et tarifs](docs/05-reglages-et-tarifs.md) | apparence (identité « Chez Gaby » ou classique, logos de saison), prix, taxe de séjour, règles de séjour, carte, statistiques |
| [06 — Référencement](docs/06-referencement-visibilite.md) | Google Search Console, fiches locales, conseils |
| [07 — Paiement (option)](docs/07-paiement-option.md) | niveaux 0/1/2, Stripe, Bali |
| [08 — Obligations légales](docs/08-obligations-legales.md) | France (Le Mans) et Bali : repères vérifiés au 31/10/2026 |
| [09 — Dépannage](docs/09-depannage.md) | messages d'erreur, calendriers (dont « Action required »), formulaire, retour en arrière |
| [10 — Ajouter un logement](docs/10-ajouter-un-logement.md) | mémo pas à pas : un logement de plus à une adresse existante |
| [11 — Ajouter une adresse](docs/11-ajouter-une-adresse.md) | mémo pas à pas : nouvelle adresse et ses logements (ex. le 37, le 13 Rue de la Paille) |
| [12 — Cloudflare et domaine](docs/12-cloudflare-et-domaine.md) | pas à pas : hébergement Cloudflare, chezgaby.fr (IONOS), contact@chezgaby.fr, arrêt de GitHub Pages |

## Au quotidien : où faire quoi

| Je veux… | Comment |
|---|---|
| changer un prix, un texte, un équipement | Pages CMS › Logements |
| ajouter des photos | Pages CMS › Photos des logements, ou github.com (Add file › Upload files) |
| créer un logement ou une adresse | Actions › **Créer un logement**, ou copier un modèle ([docs/10](docs/10-ajouter-un-logement.md), [docs/11](docs/11-ajouter-une-adresse.md)) |
| relier un calendrier (nouveau logement ou nouvelle plateforme) | secret GitHub `ICAL_…` **et** sa ligne dans `.github/workflows/sync-calendriers.yml` ([docs/04](docs/04-calendriers-ical.md), étapes 2 et 3) |
| récupérer les photos des annonces | lignes dans `config/photos-a-importer.yml`, puis Actions › **Importer les photos** |
| masquer / supprimer un logement | décocher « Publié », ou Actions › **Archiver ou supprimer un logement** |
| noter une réservation directe | agenda Google « direct » du logement (un agenda par logement, tous dans le même compte Google) |
| mettre à jour les disponibilités tout de suite | Actions › **Synchroniser les calendriers** › Run workflow |
| changer la boîte qui reçoit les e-mails et les demandes | Cloudflare › Email Routing ([docs/12](docs/12-cloudflare-et-domaine.md), étape D3) |
| afficher une promotion | `config/site.yml` › `annonce` |
| changer d'apparence ou de logo | `config/site.yml` › `theme` (`identite`, `logo`, `logos_saison`) — [docs/05](docs/05-reglages-et-tarifs.md#1-apparence) |
| comprendre une erreur | Actions › exécution en rouge (ou « Action required ») › message en français, puis [docs/09](docs/09-depannage.md) |

## Organisation des fichiers

```
config/site.yml            tous les réglages, commentés en français
config/equipements.yml     catalogue des équipements (FR / EN / ID)
config/redirections.yml    anciennes adresses → nouvelles
content/destinations/      villes (Le Mans, Bali) + photos
content/etablissements/    immeubles / propriétés (adresse, arrivée, taxe de séjour) + photos
content/logements/         un dossier par logement : index.md + photos/
content/avis/              avis réels de voyageurs
content/pages/             accueil, à propos, FAQ, contact, pages légales, infos voyageurs
content/guides-locaux/     articles (facultatif)
content/medias/            images des pages
public/marque/             logos (dont logos d'événements), symbole « G », panorama du Mans, icônes
content/_modeles/          modèles commentés pour créer de nouveaux contenus
donnees/disponibilites.json  dates bloquées (mis à jour automatiquement, aucune donnée personnelle)
docs/                      guides d'utilisation
scripts/                   vérification du contenu, photos, synchronisation des calendriers
src/                       pages, composants et styles du site (Astro)
paiement-worker/           service Cloudflare facultatif (paiement, formulaire, temps réel)
tests/                     tests automatiques
.github/workflows/         automatismes (publication, calendriers, formulaires, contrôle qualité)
.pages.yml                 configuration de l'interface Pages CMS (générée automatiquement)
```

## Sécurité : les règles du projet

- **Aucun lien iCal, aucune clé secrète, aucune donnée personnelle de voyageur** dans le dépôt (qui est public). Les liens iCal sont dans les **secrets GitHub** ; les clés de paiement et d'e-mail dans les **secrets du service Cloudflare**.
- Le workflow de synchronisation ne lit que les secrets de calendrier **listés un par un**. GitHub bloque les workflows publics qui transmettent tous les secrets d'un coup (`toJSON(secrets)`) : n'utilisez jamais cette écriture dans un workflow.
- Les fichiers publiés ne contiennent que des **dates bloquées** : jamais de nom, de description d'événement ni de numéro de réservation.
- La publication est **bloquée automatiquement** si un lien iCal privé, une clé ou un code d'accès est détecté dans un contenu.
- Les photos publiées sont **débarrassées de leurs métadonnées** (EXIF, position GPS) ; c'est vérifié à chaque publication.
- Vos **coordonnées bancaires ne sont jamais publiées** sur le site : elles ne partent que par e-mail.
- La page « infos voyageurs » n'est pas protégée : **aucun code d'accès** ne doit y figurer.

---

## À personnaliser

Tant que `production: false`, ces éléments s'affichent comme avertissements dans l'onglet Actions ; en `production: true`, la publication est refusée tant qu'ils ne sont pas traités.

### Réglages (`config/site.yml`)

- [x] `marque` : « Chez Gaby », slogan
- [x] `theme` : identité visuelle « Chez Gaby » appliquée (`identite: chez-gaby` ; retour à l'apparence d'origine : `classique`), logos de saison avec les dates 2027 des 24 Heures et du Mans Classic (à mettre à jour chaque année)
- [x] `contact` : prénom et téléphone de l'annonce Airbnb
- [x] `contact: email` : `contact@chezgaby.fr` (renvoi Cloudflare vers Gmail actif et testé, [docs/12](docs/12-cloudflare-et-domaine.md), partie D)
- [ ] `contact: whatsapp` : vérifier que le numéro a bien WhatsApp (sinon laisser vide)
- [x] `formulaire: web3forms_cle` : formulaire Web3Forms « chezgaby », destinataire contact@chezgaby.fr, testé le 1er décembre 2026 ([docs/02](docs/02-utilisation-quotidienne.md#recevoir-les-demandes-par-e-mail))
- [x] `seo: description` et `mots_cles`
- [ ] `legal` : nom de l'éditeur, statut, adresse, directeur de la publication, SIRET éventuel, médiateur (ou `"aucun"`)
- [ ] `reseaux_sociaux`, `liens_externes` (facultatif)
- [x] `hebergeur: cloudflare` et `url: "https://chezgaby.fr"` ([docs/12](docs/12-cloudflare-et-domaine.md))
- [ ] `tarifs: remise_directe_pct`, `paiement: acompte_pct` et `solde_jours_avant_arrivee` selon vos pratiques
- [ ] `langues: actives` si vous publiez l'anglais ou l'indonésien

### Contenus

- [ ] **Logements** (`content/logements/*`) : créés ; restent les **prix réels** et frais de ménage (prix provisoires marqués « À COMPLÉTER » dans `tarifs > remarque`), les prix des dates d'événements du circuit, et le numéro d'enregistrement (vide tant qu'aucun numéro n'est attribué)
- [ ] **Le 37 Gare** : prix et frais de ménage, adresse exacte (`content/etablissements/le-37-gare`, champ `adresse`), numéro d'enregistrement, secret `ICAL_LE_37_GARE_APPARTEMENT_AIRBNB`
- [ ] **Photos** : lancer **Importer les photos** (liste prête dans `config/photos-a-importer.yml`, légendes prêtes, y compris les 12 photos du 37 Gare), puis supprimer les images d'exemple
- [x] **Établissements** (`content/etablissements/*`) : Le 84, Le 47, Le 37 Gare, Villa Sagara (coordonnées de la villa approximatives)
- [x] **Destinations** : Le Mans et Balangan
- [x] **Avis** : 10 vrais avis Booking du 84 ajoutés (note moyenne désactivée)
- [ ] **Pages** : accueil (titre, image), à propos (votre histoire, photo), FAQ, et pages légales à relire ([docs/08](docs/08-obligations-legales.md)) : délai de restitution de la caution, assurance, acompte ou arrhes, droit applicable pour Bali
- [ ] `content/medias/` : facultatif, une grande photo d'accueil (sinon : couverture du premier logement)
- [ ] Guides locaux (`content/guides-locaux/`) : à écrire si vous activez la rubrique

### Calendriers et services

- [ ] Secrets GitHub `ICAL_<LOGEMENT>_<SOURCE>` : les 7 `…_DIRECT` sont créés ; restent les 8 `…_BOOKING` et `…_AIRBNB` ([docs/04](docs/04-calendriers-ical.md#mise-en-place-groupée-pour-chez-gaby), « Mise en place groupée »). Ils figurent déjà dans la liste du workflow.
- [ ] Agendas Google « direct » : créés (un par logement), déclarés dans les fiches et lus par le site ; reste à les importer dans Airbnb et Booking
- [ ] Google Search Console après le passage en mode réel ([docs/06](docs/06-referencement-visibilite.md))
- [x] Hébergement Cloudflare, domaine chezgaby.fr et adresse contact@chezgaby.fr ([docs/12](docs/12-cloudflare-et-domaine.md))
- [ ] Facultatif : Stripe, Resend, compte de service Google ([docs/07](docs/07-paiement-option.md))

### Démarches (hors site)

- [ ] Déclaration en mairie de chaque meublé du Mans, compte taxe de séjour Le Mans Métropole, assurance, choix fiscal ([docs/08](docs/08-obligations-legales.md))
- [ ] Villa à Bali : licence (NIB) via l'exploitant ou la société locale, taxe PBJT, déclaration APOA

---

## Pour un développeur

Node.js 22.23.4 ou plus récent (24 conseillé, version utilisée par les automatismes).

```bash
npm ci                 # installer
npm run dev            # aperçu local sur http://localhost:4321
npm test               # tests (iCal, tarifs, disponibilités, validation, service de paiement)
npm run valider        # vérification rapide du contenu (sans photos)
npm run build          # vérification complète + site dans dist/
npm run cms            # régénère .pages.yml après une modification de scripts/lib/schemas.mjs
npm run synchro -- --simulation   # synchronisation des calendriers sans écriture
```

Architecture : Astro (site 100 % statique), couche de données maison (`scripts/preparer.mjs`) qui valide le contenu avec des messages en français et produit `src/genere/donnees.json`, modules de calcul partagés entre le navigateur, la synchronisation et le service de paiement (`src/lib/partage/`), photos optimisées avec Sharp (AVIF, WebP). Le fichier `memoire_site_papa.md`, livré à côté du dépôt, décrit l'ensemble des choix techniques.

Calendriers : `.github/workflows/sync-calendriers.yml` liste explicitement les secrets `ICAL_…` dans l'étape « Préparer les liens des calendriers » (`env:` puis `jq` vers un fichier temporaire lu par `scripts/synchro-calendriers.mjs`). GitHub retient les workflows publics qui utilisent `toJSON(secrets)`.

Apparence : `scripts/lib/theme.mjs` (identités, palettes, polices, logos, contrôle des contrastes), `scripts/lib/grilles.mjs` (grilles équilibrées, CSS généré dans `src/genere/grilles.css`), `scripts/lib/cadres-partage.mjs` (cadres des images de partage).

Crédits : identité visuelle « Chez Gaby » (logos, couleurs, illustrations) fournie par le propriétaire du site ; icônes [Lucide](https://lucide.dev) (licence ISC) ; polices sous licence SIL Open Font License (Fraunces, dont la version adoucie utilisée pour les titres de la charte, Montserrat, Inter, Playfair Display, Cormorant Garamond) ; cartes © les contributeurs d'[OpenStreetMap](https://www.openstreetmap.org/copyright), [Leaflet](https://leafletjs.com) (licence BSD-2).
