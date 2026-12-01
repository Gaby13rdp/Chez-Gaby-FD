# Mémoire du projet « Site papa » — site de réservation directe

*Livré le 31 octobre 2026. Ce fichier sert à reprendre le projet seul ou avec un assistant : il décrit ce qui existe, pourquoi, ce qui a été vérifié, et ce qu'il reste à faire. Pour reprendre avec Claude : joignez ce fichier, dites ce que vous voulez faire, et joignez si besoin les fichiers concernés du dépôt.*

---

## 0 ter. Mise à jour du 1er décembre 2026 — formulaire, agendas Google, synchronisation corrigée

- **Hébergement, domaine, e-mail** : docs/12 réalisé en entier.
  - Site publié par Cloudflare (`hebergeur: cloudflare`, `url: "https://chezgaby.fr"`), redirections www et http vers `https://chezgaby.fr`, GitHub Pages arrêté.
  - Adresse **contact@chezgaby.fr** (Cloudflare Email Routing → boîte Gmail du propriétaire), testée et affichée sur le site (`contact: email`).
  - Réponses aux voyageurs depuis Gmail.
- **Formulaire de demande** : Web3Forms, formulaire « chezgaby » (Website URL `chezgaby.fr`), destinataire contact@chezgaby.fr, clé dans `config/site.yml` › `formulaire` (`prestataire: web3forms`, `web3forms_cle`).
  - Testé : la demande arrive avec logement, dates, voyageurs, devis, heure d'arrivée et message, et « Répondre » vise l'adresse du voyageur.
  - Premières demandes classées en spam : filtre Gmail « Ne jamais envoyer dans le spam ».
  - Changer la boîte de réception = renvoi Cloudflare (docs/12, D3), rien à faire sur Web3Forms ni sur le site.
  - Amélioration possible, non faite : l'e-mail Web3Forms est en anglais, le récapitulatif y figure deux fois (« Texte recapitulatif » et « Message ») et le nom aussi (« Nom » et « Name »). Un objet en français serait plus pratique (ex. « Demande – Le 47 – 18 au 20 déc. »). À faire dans le composant du formulaire (`src/components/`), par exemple avec le champ caché `subject` de Web3Forms.
- **Calendriers « direct »** :
  - 7 agendas Google, un par logement (Villa Sagara exclue, sur demande), tous dans **un seul compte Google** ;
  - 7 secrets `ICAL_<DOSSIER>_DIRECT` ;
  - entrée `- nom: Réservations directes` / `type: direct` ajoutée dans les 7 fiches, nom du secret calculé automatiquement ;
  - synchronisation : 7 calendriers OK, 0 erreur ;
  - test de chaîne réussi : un événement Google donne 1 plage bloquée et des dates grisées sur la fiche.
- **Workflow `.github/workflows/sync-calendriers.yml` corrigé** :
  - **Cause** : depuis l'été 2026, GitHub retient les workflows de dépôts publics qui transmettent tous les secrets (`toJSON(secrets)`) ; les exécutions restaient en « Action required » avec « This workflow file may be malicious ». L'étape « Préparer les liens des calendriers » faisait exactement cela (`toJSON(secrets)` filtré par `jq` sur `ICAL_`).
  - **Correction** : liste explicite des 15 secrets prévus (`env:` + `jq -n 'env | with_entries(select((.key | startswith("ICAL_")) and .value != ""))'`). Un secret listé mais pas encore créé est ignoré, comme avant.
  - **Vérifications** : fichier jamais modifié depuis l'envoi initial (historique vérifié) ; exécution #58 approuvée à la main une fois.
  - **Conséquence** : tout nouveau calendrier = secret + ligne dans ce workflow. Le rappel figure en tête du fichier, dans docs/04 (étape 3) et dans docs/10 et 11 (étape 4).
  - `secrets: inherit` (job « Republier le site ») conservé : il n'a pas été bloqué.
  - **À surveiller** : les autres workflows n'ont pas été relus sous cet angle. Si l'un d'eux passe en « Action required », chercher `toJSON(secrets)` (docs/09).
- **Reste à faire (calendriers)** : imports et exports sur Booking et Airbnb, et 8 secrets `_BOOKING` / `_AIRBNB` (docs/04, « Mise en place groupée » A à D : Booking pour les 5 logements du 84, Airbnb pour Le 37 Gare, Le 47 croisé). Ces secrets sont déjà dans la liste du workflow. D'ici là :
  - le site ignore les réservations des plateformes : vérifier avant de confirmer une demande ;
  - chaque réservation directe est à bloquer aussi à la main sur la plateforme.
- **Constats sur le devis** (essai Le 47, du 18 au 20 décembre 2026) :
  - prix provisoires (38 € la nuit, pas de frais de ménage) ;
  - taxe de séjour calculée à la grille 2027 (5 %) y compris pour décembre 2026 (2,5 %) : écart à corriger à la main jusqu'au 31 décembre (comportement connu, docs/05).
- **Documentation mise à jour** :
  - README : cases cochées, tableau « où faire quoi », règle de sécurité sur les secrets ;
  - docs/02 : Web3Forms, crayon visible seulement sur `main` ;
  - docs/04 : état de la mise en place, un compte Google et un agenda par logement, liste du workflow, test de chaîne, phases A à D ;
  - docs/09 : « Action required », « secret absent », formulaire, crayon ;
  - docs/10 et docs/11 : étape 4 (secret + ligne de workflow + fiche + agenda Google).
- **Reste À COMPLÉTER (état au 1er décembre)** :
  - prix réels et frais de ménage, prix des événements du circuit 2027 ;
  - secrets Booking et Airbnb ;
  - rubrique `legal`, numéros d'enregistrement du Mans ;
  - numéro WhatsApp à vérifier ;
  - pages légales à relire, photos à importer ;
  - puis `production: true` et Google Search Console.

## 0 bis. Mise à jour du 30 novembre 2026 — identité visuelle, Le 37 Gare, Cloudflare et chezgaby.fr

- **Identité visuelle « Chez Gaby »** (charte fournie par le propriétaire) appliquée et **réversible en une ligne** : `config/site.yml` › `theme` › `identite: chez-gaby` (ou `classique` = apparence d'origine : premier écran de l'accueil identique au pixel près ; seules les corrections communes — grilles, carte de réservation, carte géographique — diffèrent). Éléments réglables séparément (`preset`, `police_titres`, `police_texte`, `logo`, `illustrations`, `cadre_partage`, `arrondi`), `auto` = valeur de l'identité. Code : `scripts/lib/theme.mjs` (identités, palettes clair/sombre, polices, logos, contrôle WCAG 2.2 AA de toutes les combinaisons à chaque build), variables CSS dans `src/layouts/Base.astro`, décors de la charte dans `src/styles/global.css` (section finale, attribut `data-charte`).
  - Couleurs : bleu `#123D8D`, jaune `#F5B51B` (jamais en texte sur fond clair : 1,7:1), crème `#FAF6EE` ; variantes accessibles `#57667B` (bleu gris), `#A34B29` (terracotta), `#5A694E` (vert sauge) ; mode sombre « bleu nuit » `#0E2354`.
  - Polices : Recoleta (payante, non publiée) remplacée par **Fraunces adoucie** (axe SOFT, choix B du propriétaire) ; texte en **Montserrat** ; toutes hébergées (OFL), `src/styles/polices.css`.
  - Logos : `public/marque/` (logo de base, 24h du Mans, Le Mans Classic, Fête nationale, Marché de Noël : versions bleue, crème et « complète » ; symbole G ; favicon, icônes 32/180/192 ; panorama du Mans). Fichiers optimisés (SVGO), extraits des fichiers de la charte.
  - **Logos de saison** : manuels (`logo: 24h-du-mans`…) ou automatiques par périodes (`logos_saison`) ; dates 2027 renseignées (24 Heures 5-14 juin, Le Mans Classic 28 juin-5 juillet, Fête nationale 10-15 juillet, Marché de Noël 21 novembre-27 décembre chaque année). Le site étant republié au moins toutes les 4 h, le logo change seul. **Le logo du Marché de Noël s'affiche donc dès la mise en ligne (période en cours).**
  - Titres : point jaune décoratif (`titreMarque()` dans `src/lib/site.ts`, aucun point si le titre finit par une ponctuation), espaces fines insécables avant « ? ! : ; ». Images de partage encadrées (4 variantes, `scripts/lib/cadres-partage.mjs`).
- **Grilles équilibrées** (`scripts/lib/grilles.mjs` → `src/genere/grilles.css`) : jamais un élément seul sur sa ligne (4 encadrés = 4 en ligne, 2 × 2 ou 1 colonne ; 7 cartes = 4 + 3…), hauteurs égales pour les encadrés, sans JavaScript (requêtes de conteneur + `:has()`), filtres de la liste compris ; repli automatique sur l'ancienne grille pour les vieux navigateurs.
- **Carte de réservation compacte** : tient entière (prix, dates, voyageurs, devis complet avec taxe et dépôt de garantie, mention, bouton, contacts) à 1366 × 768, 1440 × 900 et 1920 × 1080 (zoom 100 %), y compris la Villa Sagara « sur demande » (explication placée sous le bouton) ; cas exceptionnels (liste des voyageurs ouverte, dates en conflit) : défilement interne, bouton toujours visible.
- **Carte géographique réparée** (elle ne s'affichait jamais) : deux causes, la feuille de style de Leaflet jamais publiée (`inlineStylesheets: 'always'`) et le cadrage d'un cercle calculé avant que la carte ait une vue. Chargement automatique, message + « Réessayer » en cas de panne, attribution en français. Testée sur GitHub Pages (sous-dossier) et à la racine (Cloudflare).
- **Nouvelle adresse « Le 37 Gare »** (annonce Airbnb 1821130071540495808) : `content/etablissements/le-37-gare/`, `content/logements/le-37-gare-appartement/` (6 voyageurs dont 2 sur le canapé-lit sans supplément, 66 m², 5e étage avec ascenseur, caution 500 € non encaissée), 4 équipements ajoutés au catalogue, 12 photos à importer (`config/photos-a-importer.yml`, couverture = salon). Données de compte Airbnb jamais copiées dans le dépôt.
- **Cloudflare + chezgaby.fr** : mémo `docs/12-cloudflare-et-domaine.md` ; `wrangler.jsonc` (`chez-gaby`) ; reste `hebergeur: github-pages` tant que le propriétaire n'a pas créé le compte (**fait le 1er décembre 2026, voir 0 ter**). Contact affiché : coordonnées de l'annonce, puis `contact@chezgaby.fr` (Cloudflare Email Routing → Gmail ; réponses depuis Gmail, la fonction « Envoyer en tant que » disparaissant en janvier 2027).
- Tests : `tests/theme.test.mjs` (contrastes de toutes les identités, logos de saison, grilles) ; correction de 2 tests qui échouaient déjà (images des pages absentes du site temporaire de test).

## 0. Mise à jour du 20 novembre 2026 — les vrais logements « Chez Gaby »

- **Site** : https://gaby13rdp.github.io/Chez-Gaby-FD/ (dépôt `Gaby13rdp/Chez-Gaby-FD`), marque « Chez Gaby », toujours en `production: false`. *(Depuis le 1er décembre 2026 : https://chezgaby.fr, hébergé chez Cloudflare.)*
- **Contenus réels** (exemples supprimés) : 3 adresses, 7 logements, 2 destinations.
  - `le-84` (84 rue Gambetta, Le Mans) : `le-84-studio-standard`, `le-84-appartement-1-chambre`, `le-84-studio`, `le-84-grand-appartement`, `le-84-studio-canape-lit` (Booking seul).
  - `le-47` (47 rue Sagebien, Le Mans) : `le-47-studio` (Booking + Airbnb).
  - `villa-sagara` (Balangan, Bali) : `villa-sagara-2-chambres`, **réservation sur demande** (gestion déléguée, pas d'iCal), prix Airbnb −15 % en IDR, NIB 2104260244305.
  - Destinations `le-mans` et `balangan` ; 10 vrais avis Booking du 84 (note moyenne désactivée : sélection plus flatteuse que la note Booking 7,9/10).
- **Convention de nommage** : dossier du logement = dossier de l'adresse + précision (`le-47-studio`, plus tard `le-37-studio`, `13-rue-de-la-paille-studio-1…4`) ; nom affiché = nom de l'adresse s'il est seul.
- **Évolutions du modèle** : rubrique « Nos adresses » (accueil, destinations) ; réglage `reservation: sur-demande` ; logement sans photo simplement masqué (plus d'échec de publication) ; modèles `content/_modeles/` prêts à copier ; workflow **Importer les photos** (`config/photos-a-importer.yml`, `scripts/importer-photos.mjs`) + secours Windows (`scripts/windows/`) ; tests indépendants des contenus (`tests/fixtures/contenu`) ; pages Lighthouse choisies d'après les contenus ; correction d'une écriture concurrente quand une même photo est dans deux dossiers.
- **Reste À COMPLÉTER** : prix réels (remarque « À COMPLÉTER » dans chaque logement) et prix des événements du circuit 2027, coordonnées de contact, clé Web3Forms, secrets iCal, rubrique `legal`, numéros d'enregistrement du Mans (téléservice national), vérifications listées dans la livraison. *(État mis à jour : voir 0 ter.)*
- Mémos : `docs/10-ajouter-un-logement.md`, `docs/11-ajouter-une-adresse.md`.

## 1. En bref

- **Objet** : site professionnel de réservation directe (sans commission) pour les locations de vacances de votre père : 4 studios et 1 appartement au Mans (immeuble « Résidence Cathédrale » + « Appartement des Halles »), 1 villa près d'Ubud (Bali), extensible à volonté.
- **État à la livraison** : site complet, fonctionnel, testé, en **mode démonstration** avec des données d'exemple marquées « EXEMPLE ». Aucune donnée réelle (photos, prix, adresses, calendriers, mentions légales) n'est encore en place.
- **Hébergement** : GitHub Pages gratuit (dépôt public), ou Cloudflare (gratuit) ; publication et synchronisation des calendriers entièrement automatiques par GitHub Actions.
- **Coût** : 0 € en fonctionnement normal (GitHub, Pages CMS, Web3Forms, Cloudflare, Resend en offres gratuites). Optionnel : nom de domaine (~10 €/an), commissions Stripe si paiement en ligne.

## 2. Contenu du ZIP et installation

```
memoire_site_papa.md   ce fichier (à garder hors du dépôt, ou dans le dépôt si vous préférez)
site-papa/             le dépôt complet, à envoyer sur GitHub
```

Installation (détail pas à pas : `site-papa/docs/01-mise-en-ligne.md`) :

1. Créer un compte GitHub et un dépôt **public** (ex. `locations`).
2. Envoyer tout le contenu de `site-papa/` (y compris `.github/` et `.pages.yml`), de préférence avec **GitHub Desktop**.
3. **Settings › Pages › Source : GitHub Actions**.
4. **Actions › Publier le site › Run workflow** → le site est en ligne en 2 à 5 minutes (`https://<utilisateur>.github.io/locations/`).
5. Clé Web3Forms (formulaire), secrets `ICAL_…` (calendriers), vrais contenus et photos, puis `production: true`.

Aucune installation sur l'ordinateur n'est nécessaire (hors GitHub Desktop pour le premier envoi). Pour un développeur : Node 22.23.4+ (24 conseillé), `npm ci`, `npm run dev`, `npm test`, `npm run build`.

## 3. Ce qui a été construit

### Pour les voyageurs

- Accueil (moteur de recherche dates/voyageurs/destination), liste des logements avec filtres (dates libres, voyageurs, destination, budget, équipements) et tri, pages destination (Le Mans, Bali), page établissement (Résidence Cathédrale), fiche logement complète (galerie plein écran, équipements, couchages, infos pratiques, règlement, annulation, carte approximative + itinéraires Google/Apple/Waze, avis, FAQ, logements similaires), FAQ, contact, à propos, pages légales, page infos voyageurs (désactivée, non protégée), 404, pages de paiement (niveaux 1/2).
- **Calendrier de réservation** : disponibilités synchronisées, règles (nuits min/max, jours d'arrivée/départ, délai, horizon, nuits de préparation), suggestions de dates alternatives, navigation clavier, indicateur « disponibilités à confirmer » si les données ont plus de 6 h.
- **Devis automatique** : prix direct (prix Booking −15 %), saisons, week-ends, périodes spéciales, remises (semaine/mois/anticipée/dernière minute), ménage, voyageurs en plus, animaux, taxe de séjour (fixe ou proportionnelle avec plafond et part départementale), acompte, solde, caution ; mention « non contractuel ».
- **Contact** : formulaire de demande (Web3Forms par défaut, ou Formspree/Getform/service Cloudflare, repli mailto), boutons appel/WhatsApp (message prérempli avec logement, dates, voyageurs)/e-mail protégé, barre fixe sur mobile, champ piège anti-robot (+ Turnstile en option).
- Français par défaut, anglais et indonésien prêts (interface traduite ; contenus traduisibles par fichiers `index.en.md` / `index.id.md`) ; euros et roupies.
- Option **paiement de l'acompte** : niveau 1 (lien externe) ou niveau 2 (Stripe Checkout / Xendit via le service Cloudflare).

### Pour le propriétaire

- **Pages CMS** (`.pages.yml` généré) : formulaires pour logements, établissements, destinations, avis, pages, guides, réglages ; bibliothèques photos.
- **Formulaires GitHub Actions** : « Créer un logement » (à partir du modèle, avec nouvel établissement/destination si besoin), « Archiver ou supprimer un logement » (masquer réversible, ou supprimer avec confirmation « SUPPRIMER » et redirection de l'ancienne adresse), « Synchroniser les calendriers » (bouton), « Déployer le service Cloudflare ».
- **Validation en français** de tout le contenu à chaque publication (avec suggestions « Vouliez-vous dire… ») ; une publication refusée laisse le site en ligne intact ; liste des éléments « à personnaliser » dans le résumé de chaque publication.
- **Documentation** : `README.md` (vue d'ensemble, liste « À personnaliser ») et `docs/01` à `docs/12`.

### Qualité intégrée

- SEO : titres/descriptions, canonique, sitemap, robots, hreflang, Open Graph/Twitter avec images 1200×630, données structurées (Organization, LodgingBusiness, VacationRental, BreadcrumbList, FAQPage ; avis et note uniquement s'ils sont réels).
- Accessibilité WCAG 2.2 AA visée (contrastes vérifiés automatiquement, navigation clavier, libellés, mouvement réduit).
- Vie privée : aucun cookie par défaut ; OpenStreetMap ; Google Maps et YouTube uniquement au clic ; GA4 seulement avec bandeau de consentement.
- Photos : AVIF + WebP en 4 tailles, rotation, **métadonnées EXIF/GPS supprimées** (vérifié après chaque construction).

## 4. Architecture technique

| Élément | Choix |
|---|---|
| Générateur | Astro 7.4.4, sortie 100 % statique, une route unique `src/pages/[...chemin].astro` qui distribue vers les gabarits `src/templates/` |
| Données | couche maison `scripts/preparer.mjs` : lit `config/` et `content/`, valide (schémas `scripts/lib/schemas.mjs`, messages FR), calcule prix/disponibilités/routes/thème, produit `src/genere/donnees.json` + `public/donnees/{disponibilites,tarifs}.json` |
| Calculs partagés | `src/lib/partage/` (dates, disponibilités, tarifs, iCal) : mêmes fonctions dans le navigateur, la synchronisation et le service Cloudflare |
| Photos | Sharp 0.35.5 (`scripts/lib/images.mjs`), cache `public/img/<empreinte>/` (mis en cache par GitHub Actions) |
| Après construction | `scripts/apres-build.mjs` : redirections, `_headers`, vérification des liens internes, recherche de secrets dans le site publié, contrôle EXIF |
| Calendriers | `scripts/synchro-calendriers.mjs` + workflow toutes les 30 min ; secrets `ICAL_<LOGEMENT>_<SOURCE>` **listés un par un** dans l'étape « Préparer les liens des calendriers » (depuis décembre 2026) ; écrit `donnees/disponibilites.json` (dates seulement) |
| Interface d'édition | Pages CMS, configuration générée par `npm run cms` à partir des schémas |
| Service facultatif | `paiement-worker/` (Cloudflare Worker sans dépendance) : `/demande`, `/disponibilites`, `/paiement/session`, webhooks Stripe et Xendit, page d'état |
| Dépendances (épinglées) | astro 7.4.4, sharp 0.35.5, markdown-it 15.0.3, yaml 2.9.1, leaflet 1.9.4, @lucide/astro 1.65.0, @fontsource-variable/* 5.3.0, html-validate 11.17.0 ; worker : wrangler 4.156.0 |
| Actions GitHub (épinglées par SHA) | checkout v7.0.1, setup-node v7.1.0, cache v6.1.0, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1 ; Lighthouse CI 0.15.1 ; Dependabot mensuel |

Flux : modification (Pages CMS / github.com) → commit sur `main` → **Publier le site** (validation, photos, Astro, contrôles) → GitHub Pages ou Cloudflare. Synchronisation : toutes les 30 min → `donnees/disponibilites.json` commité si changement (ou toutes les 4 h) → republication.

Workflows : `deploy.yml` (Publier le site ; aussi appelé par les autres), `sync-calendriers.yml`, `nouveau-logement.yml`, `archiver-logement.yml`, `importer-photos.yml`, `controle-qualite.yml` (tests, HTML, Lighthouse), `deployer-service.yml` (service Cloudflare).

## 5. Décisions prises (et écarts assumés par rapport au cahier des charges)

1. **Couche de données maison** plutôt que les « content collections » d'Astro : messages d'erreur en français, source unique pour la validation ET le formulaire Pages CMS, prix calculés à la construction.
2. **Établissements** (immeuble, villa) en dossiers avec leurs photos : adresse, arrivée, taxe de séjour et « à proximité » sont saisis une fois pour les 4 studios.
3. **Un seul service Cloudflare** (dossier `paiement-worker/`, nom imposé) pour paiement + formulaire + temps réel : une seule chose à déployer.
4. **Cloudflare publié depuis GitHub Actions** (et non par les constructions Cloudflare) : même tableau de bord, cache des photos conservé, mêmes automatismes. **Netlify déconseillé** (offre gratuite : 300 crédits/mois, 15 par publication ≈ 20 publications, incompatible avec la synchronisation).
5. **Republication toutes les 4 h** même sans changement, pour que l'indicateur de fraîcheur (6 h) reste fiable ; tâche hebdomadaire qui maintient la synchronisation active (règle des 60 jours de GitHub).
6. **Prix saisi = prix Booking**, prix direct calculé (−15 % réglable) ; prix barré seulement si `afficher_prix_plateforme` ET `prix_plateforme_verifie` (loyauté).
7. **Fiches Google Business Profile** : non éligibles pour des locations de vacances individuelles (vérifié sur l'aide Google) ; documenté honnêtement avec les alternatives (docs/06).
8. **Paiement** : niveau 0 par défaut ; au niveau 2, montant toujours recalculé côté serveur, disponibilités revérifiées avant et après paiement (y compris l'agenda Google « direct »), site démo = clés de test uniquement / site réel = clés réelles uniquement, paiements de test isolés (agenda `GCAL_TEST`, pas de coordonnées bancaires).
9. **Titres Markdown normalisés** automatiquement (peu importe `##` ou `###`) et **encadrés « Modèle à faire valider »** des pages légales masqués automatiquement en production.
10. **Données d'exemple bloquantes en production** : impossible de publier en `production: true` avec une photo, un texte « EXEMPLE » ou une mention « À COMPLÉTER ».
11. **Logement sans photo masqué** (avertissement) au lieu de bloquer la publication : on peut créer une fiche avant ses photos ; seul « aucun logement visible » reste bloquant (novembre 2026).
12. **Réservation sur demande** par simple réglage `reservation: sur-demande` (calendrier = choix de dates souhaitées, demande possible sans dates, pas de paiement en ligne) plutôt qu'un calendrier vide trompeur (novembre 2026).
13. **« Importer les photos » publie lui-même** le site via le workflow réutilisable `deploy.yml` (comme « Créer un logement ») : un seul compte rendu, pas de permission `actions: write` (novembre 2026).
14. **Page d'adresse automatique dès 2 logements** ; une adresse à 1 logement mène directement à son logement (novembre 2026).
15. **Liste explicite des secrets de calendrier dans le workflow** plutôt que `toJSON(secrets)` filtré : imposé par GitHub, qui retient sinon chaque exécution. Contrepartie : une ligne à ajouter par nouveau calendrier (décembre 2026).
16. **Un compte Google, un agenda « direct » par logement** : chaque lien iCal correspond à une annonce et à un logement ; un agenda commun bloquerait tous les logements à la fois (décembre 2026).
17. **Les fiches ne déclarent que les plateformes réelles** : un calendrier « au cas où » afficherait « secret absent » en permanence et masquerait les vraies erreurs de nom (décembre 2026).
18. **Formulaire Web3Forms adressé à contact@chezgaby.fr** plutôt qu'à Gmail : changer de boîte de réception ne touche que le renvoi Cloudflare (décembre 2026).

## 6. Sécurité (règles et contrôles automatiques)

- Aucun lien iCal, aucune clé, aucune donnée personnelle de voyageur dans le dépôt : secrets GitHub (`ICAL_…`) et secrets du service Cloudflare (Stripe, Resend, Google…).
- Fichiers publiés = **dates bloquées uniquement** (testé : un événement Airbnb contenant un nom et un numéro de réservation ne laisse fuiter ni l'un ni l'autre).
- Publication bloquée si un lien iCal privé (Airbnb, Booking.com, Google Agenda, Vrbo/Abritel), une clé ou un code d'accès est détecté dans un contenu ; analyse identique dans le site construit et dans « Contrôle qualité ».
- La synchronisation ne reçoit que les secrets `ICAL_…` **listés un par un** dans le workflow (fichier temporaire hors dépôt) ; jamais `toJSON(secrets)` (GitHub retient ces workflows) ; jeton GitHub limité à l'étape d'envoi ; actions épinglées par SHA ; permissions minimales ; aucune valeur de formulaire injectée directement dans les scripts.
- Coordonnées bancaires jamais publiées : envoyées par e-mail (niveau 0/1 par vous ; niveau 2 par le service, au seul voyageur dont le paiement réel est confirmé).
- Page « infos voyageurs » non protégée : jamais de code d'accès (contrôle automatique des motifs de codes).

## 7. Vérifications réalisées avant livraison

- **65 tests automatiques** réussis : lecture iCal (journée entière, DTEND exclusif, fuseaux, annulations, récurrences, doublons), tarifs, disponibilités, validation (messages FR), synchronisation (serveur HTTP local, pannes partielles, absence de fuite), service de paiement (22 tests : CORS, formulaire, Turnstile, prix recalculé, règles, indisponibilités, IDR, signature Stripe, idempotence, conflits, mode test, cache).
- **Installation propre** (fichiers du ZIP uniquement) : `npm ci`, tests, construction complète (19 pages, 1 659 liens internes vérifiés, 315 images sans métadonnées) en ~45 s.
- **HTML valide** (html-validate, 0 erreur) ; `.pages.yml` à jour ; workflows vérifiés (YAML, références, épinglage).
- **Lighthouse mobile** : performance 95 à 100, accessibilité 100, bonnes pratiques 100, SEO 100 hors critère « indexable » (volontairement désactivé en démonstration).
- **Parcours navigateur** (ordinateur et téléphone) : 16 pages sans erreur ni débordement, choix de dates, devis, formulaire, WhatsApp prérempli, filtres, menu mobile.
- **Parcours paiement de bout en bout** (site niveau 2 + service local, Stripe/Resend simulés) : demande transmise au propriétaire (réponse directe au voyageur), acompte de 50,00 € calculé par le service identique au devis affiché, retour sur la page « Merci ».
- **Revue indépendante** du service et des workflows : aucun défaut grave ; 4 défauts moyens et 5 mineurs **tous corrigés et couverts par des tests** (renvoi d'e-mails après panne, calendriers partiellement configurés, paiements de test sur site réel, double réservation dans la fenêtre de synchronisation, idempotence Stripe, cache des calendriers, échec d'envoi silencieux de la synchronisation, secrets transmis, motif du lien Booking).
- **Recherches réglementaires** (sources officielles, au 31/10/2026) intégrées dans docs/08 et dans les exemples (taxe de séjour Le Mans Métropole 2,5 % plafonnée à 4 € + 10 %).
- **1er décembre 2026, en production réelle** : formulaire Web3Forms testé (réception, réponse au voyageur) ; synchronisation de 7 agendas Google testée (événement → plage bloquée → dates grisées) ; workflow de synchronisation corrigé et exécuté avec succès (7 liens lus, 0 erreur). Pas de `npm test` / `npm run build` lancés pour ces changements (modifications de contenu, de documentation et d'un workflow, validées par les exécutions réelles).

## 8. Problèmes rencontrés et solutions

| Problème | Solution |
|---|---|
| Débordements horizontaux sur mobile (barre de filtres, carte : `aspect-ratio` + `min-height` élargissait le bloc) | contraintes `min-width: 0` / `width: 100%` |
| Contraste insuffisant du texte sur la photo d'accueil | dégradés renforcés |
| Erreurs html-validate (téléphones, repères, images de la visionneuse, titres vides) | corrigées (0 erreur) |
| Lighthouse : nom accessible du logo, `aria-pressed` appliqué par erreur aux cartes, ordre des titres | corrigés (accessibilité 100) |
| Faux positifs de détection (« EXEMPLE », codes Wi-Fi/postaux) | motifs affinés |
| Secret de calendrier absent compté comme panne | ignoré avec note, statut OK |
| Mention « À COMPLÉTER » dans la consigne des mentions légales qui aurait bloqué la production | encadrés de consigne masqués automatiquement en production |
| Bouton de paiement invisible en démonstration (données d'exemple) | visible en démo pour tester avec les clés de test (le service refuse les clés réelles) |
| Adresse `http://localhost` refusée pour tester le service | tolérée uniquement pour localhost |
| En-tête semi-transparent laissant voir le texte | fond opaque |
| Texte exact des consignes photo du cahier des charges non conservé (contexte de travail tronqué pendant la session) | `docs/03-photos.md` reprend les consignes point par point ; **remplacez la section « Les consignes » par votre texte d'origine si vous tenez au mot à mot** |
| Synchronisation retenue par GitHub (« Action required », « This workflow file may be malicious ») à cause de `toJSON(secrets)` (décembre 2026) | liste explicite des 15 secrets dans `sync-calendriers.yml` ; docs/04, 09, 10, 11 mises à jour |
| Crayon ✏️ absent sur github.com en ouvrant un fichier depuis une exécution (vue d'un commit précis) | revenir sur la branche `main` (rappel dans docs/02 et 09) |

## 9. Prochaines étapes (dans l'ordre)

*État au 1er décembre 2026 : étapes 1 et 2 faites, étape 3 en partie (agendas Google et secrets `_DIRECT` faits ; imports et secrets Booking/Airbnb restants, voir 0 ter et docs/04 « Mise en place groupée »), nom de domaine et hébergement Cloudflare faits (étape 7).*

1. Mise en ligne en démonstration (docs/01, étapes 1 à 5).
2. Clé Web3Forms (docs/02) et test d'une demande.
3. Agenda Google « direct » par logement ; secrets `ICAL_…` ; import croisé Airbnb ↔ Booking ↔ Google (docs/04) ; vérifier le résumé de synchronisation.
4. Contenus réels : prix (prix Booking), saisons, 24 Heures du Mans 2027 (dates réelles), descriptions, équipements, adresses et coordonnées GPS, photos (docs/03), avis réels, pages à propos/accueil.
5. Démarches et pages légales (docs/08) : déclaration en mairie, taxe de séjour, assurance, choix fiscal, rubrique `legal`, médiateur ou « aucun », acompte ou arrhes.
6. `production: true`, puis Google Search Console + sitemap (docs/06).
7. Plus tard, si utile : anglais (`langues.actives`), nom de domaine, paiement niveau 1 puis 2 (docs/07, hébergement Cloudflare dans ce cas), guides locaux.

## 10. Points à vérifier (signalés « À VÉRIFIER » dans docs/08)

- Ouverture du **téléservice national d'enregistrement** (annoncée T4 2026) et numéros à afficher.
- Éventuelle délibération du Mans sur le changement d'usage ; grille de taxe de séjour **2027** de Le Mans Métropole.
- Qualification « professionnel » au sens du Code de la consommation (médiateur), LMNP/LMP et prélèvements sociaux : avec un expert-comptable.
- Bali : licence (NIB/KBLI) via un exploitant local ou une PT PMA, PBJT 10 %, APOA, encaissement en euros depuis la France, fiscalité des deux côtés.
- Synchronisation iCal Booking.com disponible pour le type d'hébergement (sinon : channel manager).

## 11. Reprendre le projet avec un assistant

Donnez : ce fichier ; l'objectif (« ajouter un logement à Annecy », « passer en anglais », « activer le paiement ») ; et, en cas d'erreur, la capture de l'onglet Actions. Fichiers clés à joindre selon le sujet :

| Sujet | Fichiers |
|---|---|
| Réglages | `config/site.yml` |
| Un logement | `content/logements/<nom>/index.md` (+ `photos/photos.yml`) |
| Champs et validation | `scripts/lib/schemas.mjs`, `scripts/preparer.mjs` |
| Prix / disponibilités | `src/lib/partage/tarifs.js`, `disponibilites.js` |
| Calendriers | `scripts/synchro-calendriers.mjs`, `.github/workflows/sync-calendriers.yml` (liste des secrets), `docs/04-calendriers-ical.md` |
| Formulaire de demande | `config/site.yml` (`formulaire`, `contact`), composant du formulaire dans `src/components/`, `docs/02-utilisation-quotidienne.md` |
| Apparence | `config/site.yml` (`theme`), `scripts/lib/theme.mjs`, `scripts/lib/grilles.mjs`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/templates/`, `src/components/` |
| Hébergement, domaine, e-mail | `docs/12-cloudflare-et-domaine.md`, `wrangler.jsonc`, `.github/workflows/deploy.yml` |
| Paiement | `paiement-worker/src/`, `docs/07-paiement-option.md` |

Règles à rappeler à l'assistant :
- réponses en français ;
- livrables testés ; lancer `npm test` et `npm run build` avant toute livraison de code ;
- rien de secret dans le dépôt ; données publiques = dates seulement ; coordonnées bancaires uniquement par e-mail ;
- versions épinglées ;
- ne pas modifier `.pages.yml` à la main (`npm run cms`) ;
- **jamais `toJSON(secrets)` dans un workflow** ;
- **nouveau calendrier = secret + ligne dans `sync-calendriers.yml`**.

Ne transmettez jamais de lien iCal, de clé Stripe/Resend/Cloudflare, ni le fichier JSON du compte de service Google. Les fichiers de workflow et les noms de secrets peuvent être partagés sans risque.
