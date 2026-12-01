# Mémoire du projet « Site papa » — site de réservation directe

*Livré le 31 octobre 2026. Ce fichier sert à reprendre le projet seul ou avec un assistant : il décrit ce qui existe, pourquoi, ce qui a été vérifié, et ce qu'il reste à faire. Pour reprendre avec Claude : joignez ce fichier, dites ce que vous voulez faire, et joignez si besoin les fichiers concernés du dépôt.*

---

## 0 quater. Mise à jour des 1er et 2 décembre 2026 — calendriers reliés, identifiants renommés, affichage, référencement, contenus, site en anglais, mode réel préparé

### État des calendriers (1er décembre 2026 au soir)

- **7 agendas Google « direct »**, un par logement, tous dans un seul compte Google, testés. La Villa Sagara n'en a pas (réservation sur demande).
- **Booking** : sur chaque hébergement (portes 1, 3, 5, 7, 8 du 84, Le 47), une connexion **« Google direct gd13rdp »** importe l'agenda Google. **Son lien d'export est celui que lit le site (secrets `…_BOOKING`) et celui des abonnements Google en lecture : cette connexion ne doit jamais être supprimée.** Sur Booking, chaque connexion associe un import et un export : une connexion d'export seule ne peut pas être finalisée. Connexions Airbnb : « AIRBNB APPT 1 », « AIRBNB APPT 3 », « AIRBNB APPT 7 » (existantes) et « AIRBNB 47 » (ajoutée). Toutes validées.
- **Airbnb** : chaque annonce (portes 1, 3, 7, Le 47, Le 37 Gare) importe l'agenda Google (« Google direct gd13rdp ») et, pour les logements aussi sur Booking, le calendrier Booking.
- **Google Agenda** : abonnements en lecture seule (« À partir de l'URL » / *From URL*) aux exports Booking et Airbnb, nommés « … (lecture) », jamais importés ailleurs.
- **Secrets GitHub** : 18 créés sous les nouveaux noms (les 7 `_DIRECT` ; `_BOOKING` des portes 1, 3, 5, 7, 8 et du 47 ; `_AIRBNB` des portes 1, 3, 7, du 47 et du 37 Gare). Non créés faute d'annonce : `_AIRBNB` des portes 5 et 8, `_BOOKING` du 37 Gare. Les 7 anciens secrets `ICAL_LE_…_DIRECT` existent encore : à supprimer après la première synchronisation réussie sous les nouveaux noms (docs/04, « Après le renommage du 1er décembre 2026 »).
- Rien n'est à refaire sur Booking, Airbnb ni Google lors d'un renommage : ces liens ne dépendent pas des noms du site.
- Formulaire Web3Forms → contact@chezgaby.fr → Gmail : fonctionne. Cloudflare Web Analytics actif (installation automatique de Cloudflare, aucun script dans le site), paragraphe « Mesure d'audience » dans la page Confidentialité.

### Partie 0 — identifiants techniques des logements renommés

| Ancien dossier | Nouveau dossier | Nom interne (jamais affiché) | Plateformes déclarées |
|---|---|---|---|
| `le-84-studio-standard` | `le-84-1-studio-standard` | Le 84 – 1 – Studio standard | Booking, Airbnb, direct |
| `le-84-appartement-1-chambre` | `le-84-3-appartement-1-chambre` | Le 84 – 3 – Appartement 1 chambre | Booking, Airbnb, direct |
| `le-84-grand-appartement` | `le-84-5-grand-appartement` | Le 84 – 5 – Grand appartement | Booking, direct |
| `le-84-studio` | `le-84-7-studio` | Le 84 – 7 – Studio | Booking, Airbnb, direct |
| `le-84-studio-canape-lit` | `le-84-8-studio-canape-lit` | Le 84 – 8 – Studio canapé-lit | Booking, direct |
| `le-47-studio` | `le-47-sagebien-studio` | Le 47 – Sagebien | Booking, Airbnb, direct |
| `le-37-gare-appartement` | `le-37-gare-sable-d-or-appartement` | Le 37 Gare – Sable d'or | Airbnb, direct |

- Dossiers des adresses (`le-84`, `le-47`, `le-37-gare`, `villa-sagara`) et logement `villa-sagara-2-chambres` inchangés. **Noms affichés inchangés** (« Le 84 – Studio Standard », « Le 47 »…).
- **Nom interne** : nouveau champ `nom_interne` du schéma des logements (`scripts/lib/schemas.mjs`, `.pages.yml` régénéré, colonne et recherche dans la liste Pages CMS). Jamais publié : le site ne reprend que des rubriques choisies une à une (`scripts/preparer.mjs`).
- **Adresses des pages** : elles sont tirées du nom de dossier (pas de réglage indépendant). Nouvelles adresses donc (`/logements/le-mans/le-84-7-studio/`…) et **7 redirections** dans `config/redirections.yml` (pages de redirection + `_redirects` 301 sur Cloudflare).
- Renommés aussi : les 10 avis (`content/avis/…-le-84-1-studio-standard-….md`, champ `logement:`), les clés de `config/photos-a-importer.yml`, les en-têtes des `photos.yml`, les clés de `donnees/disponibilites.json` (régénéré de toute façon par la synchronisation), exemples des docs 02, 03, 07, 09, 10, 11 et du modèle d'avis.
- **Règle des calendriers** : chaque logement a ses 3 lignes (`_BOOKING`, `_AIRBNB`, `_DIRECT`) dans `.github/workflows/sync-calendriers.yml` (21 lignes, groupées et commentées par logement), même pour un secret pas encore créé. Logement existant sur une nouvelle plateforme = secret + ligne de fiche. Nouveau logement = ses 3 lignes, puis secret + ligne de fiche par plateforme. Les fiches ne déclarent que les plateformes réelles + « Réservations directes ».
- **Contrôle automatique** (`scripts/preparer.mjs`) : avertissement à la publication si un logement à calendriers n'a pas ses 3 lignes dans le workflow, ou si une ligne lit un secret d'un autre nom. Test ajouté (`tests/validation.test.mjs`, 79 tests).
- **Formulaire « Créer un logement »** : nouvelle case obligatoire « Nom interne » (le dossier et les secrets en découlent : « Le 84 – 2 – Studio » → `le-84-2-studio`), résumé avec les 3 lignes prêtes à coller dans le workflow (un workflow ne peut pas modifier un fichier de workflow). **« Archiver ou supprimer »** : le résumé rappelle les 3 lignes à retirer et les secrets à supprimer.
- **Modèle de logement** : champ `nom_interne`, règle de nommage, calendriers = « Réservations directes » + Booking et Airbnb en commentaire.
- **docs/04 réécrit** : organisation réelle (connexions « Google direct gd13rdp », « AIRBNB … », imports Airbnb, abonnements « (lecture) »), tableau des 21 noms de secrets, règle des 3 lignes, « Après le renommage du 1er décembre 2026 » (remplace la « Mise en place groupée »). docs/10 et 11 : nouvelle règle de nommage (nom interne = adresse – porte ou nom – type ; dossier tiré du nom interne ; nom affiché sans numéro de porte) et exemples (`le-47-2-studio`, `13-rue-de-la-paille-1-studio`).
- **Défauts corrigés au passage** (latents tant qu'il n'y avait aucune redirection) : pages de redirection en `<!doctype html>` refusées par html-validate (« Contrôle qualité » aurait échoué) → `<!DOCTYPE html>` ; `scripts/apres-build.mjs` relancé sur un `dist/` existant (`npm run verifier-liens`) ignorait ses propres pages de redirection et vidait `_redirects` → réécrites.
- **Vérifié** : `npm test` (79/79), `npm run build` complet (28 pages dont 7 de redirection, 2 443 liens, 696 images sans métadonnées), html-validate 0 erreur, simulation de synchronisation avec les 18 noms (18 liens comptés, 18 calendriers lus, 0 « secret absent »), simulation des formulaires « Créer un logement » et « Archiver ou supprimer ».

### Partie 1 — corrections d'affichage (choix du propriétaire : taux BCE + secours, euros sur total et caution, croquis jaune par défaut et crème au choix, bordures 3:1, même calendrier dans la liste)

| Point | Ce qui a changé | Fichiers principaux |
|---|---|---|
| 1. Équivalent en euros | « ≈ 127 € (indicatif) » sous chaque prix en roupies (carte de réservation, cartes de la liste et des adresses, barre du téléphone, comparateur, prix du séjour dans la liste) ; dans le devis, sur le **total et le dépôt de garantie seulement**, plus la phrase « Équivalents en euros indicatifs (taux BCE du …) : seul le prix en IDR fait foi ». Taux BCE lu à chaque construction (`eurofxref-daily.xml`, 10 s maximum), sinon **taux de secours** de `config/site.yml > equivalent_euros` (avertissement). Arrondi à l'euro, à la dizaine au-delà de 1 000 €. Barre du téléphone : le prix garde sa place, le bouton passe sur 2 lignes (plus de chevauchement). | `scripts/lib/taux-change.mjs` (+ 6 tests), `src/lib/partage/tarifs.js` (`equivalentEuros`), `src/components/Equivalent.astro`, `reservation.ts`, `liste.ts`, i18n `prix.*` |
| 2. Pied de page | Icônes téléphone, WhatsApp, e-mail, lieu devant chaque contact | `PiedDePage.astro` |
| 3. À proximité | Un seul composant pour les fiches et les pages d'adresse : catégorie (icône) à gauche, lieu, distance alignée à droite, précision dessous ; une colonne sur téléphone | `src/components/AProximite.astro` |
| 4. « Votre demande » | Champs alignés en haut (un texte d'aide ne décale plus le voisin) ; bordures des champs à 3:1 minimum (WCAG 1.4.11), couleur calculée par le thème (`bordureChamp`) et vérifiée par le contrôle des contrastes, mode clair et sombre, deux identités | `theme.mjs`, `Base.astro` (`--bordure-champ`), `global.css` |
| 5. Carte de réservation | Surlignage d'Arrivée/Départ aux arrondis de la case (plus de pilule), bordure basse et droite visibles (halo du bouton réduit), contour de focus à l'intérieur de la case (plus coupé) | `global.css` |
| 6. Croquis sur fond sombre | `theme: croquis_fond_sombre: jaune` (défaut) ou `creme` ; deux fichiers `public/marque/illustration-panorama-le-mans-jaune.svg` / `-creme.svg` (dessin fourni, optimisé SVGO 4.1.0) ; sur fond clair il reste bleu | `schemas.mjs`, `config/site.yml`, `PiedDePage.astro`, `global.css` |
| 7. Choix des dates (accueil et liste) | Un bouton ouvre le **calendrier des fiches** dans une fenêtre : 1er clic = arrivée, 2e clic = départ, fermeture automatique, focus rendu au bouton (soit 3 clics en tout au lieu de 4 à 6 avec les champs de date). Ordinateur : 2 mois ; téléphone : panneau en bas, 1 mois. Clavier complet (flèches, Page préc./suiv., Début/Fin, Entrée, Échap). Clic sur la moitié « Départ » : change seulement le départ. Les dates partent comme avant dans les champs `arrivee`/`depart` (AAAA-MM-JJ). Sans JavaScript : champs de date natifs (classe `js` posée dans `<head>`). | `src/scripts/calendrier-plage.ts` (moteur commun, extrait de `reservation.ts`), `src/components/ChoixDates.astro`, `src/scripts/choix-dates.ts`, `Calendrier.astro` (mode `recherche`) |
| 8. `toJSON(secrets)` | Aucun usage (une mention en commentaire dans `sync-calendriers.yml`) | — |

- **Calendrier des fiches** : il utilise désormais le moteur commun `calendrier-plage.ts`. Comparaison automatique avant/après (17 étapes × 2 logements × ordinateur et téléphone : rendu, consignes, adresse, clavier, dates alternatives) : identique, sauf une amélioration voulue — quand « Mois précédent » revient au premier mois (bouton désactivé), le focus passe sur la grille au lieu d'être perdu.
- **Vérifié** : `npm test` 85/85, construction complète (28 pages, 696 images), html-validate 0 erreur, contrôle des contrastes intégré sur les 2 identités × 4 palettes, mode clair et sombre (0 problème ; bordures des champs 3,06 à 3,73:1), carte de réservation entière à 1366×768, 1440×900 et 1920×1080 (studio avec dates, villa avec et sans dates, sans défilement interne), 52 vérifications du choix des dates (accueil et liste, ordinateur et téléphone, clavier, Échap, Effacer, Réinitialiser, sans JavaScript), captures avant/après remises au propriétaire.
- Avertissement attendu à chaque construction hors GitHub : « taux de la BCE indisponible » (le poste de travail de l'assistant n'accède pas au site de la BCE ; GitHub Actions oui).

### Partie 2 — référencement (audit validé point par point par le propriétaire, puis appliqué)

- **Constat** : en ligne, titre « Chez Gaby » seul et `noindex, nofollow` partout (normal en `production: false`). Le `noindex` vient de `production: false` : `preparer.mjs` marque toutes les routes `noindex`, `Base.astro` écrit la balise robots, `apres-build.mjs` ajoute `X-Robots-Tag: noindex` dans `_headers`, `robots.txt` sans `Sitemap:`, `sitemap.xml` vide. **Simulation en mode réel** (copie, points bloquants neutralisés) : pages publiques en `index, follow`, en-tête retiré, `Sitemap:` présent, 23 adresses dans le plan du site ; restent `noindex` : 404, 7 anciennes adresses, infos voyageurs, paiement, maintenance.
- **Titres et descriptions** (tous ≤ 60 caractères avec « | Chez Gaby », descriptions 125 à 158) : champs `seo` de l'accueil, des 8 logements, du 84, des 2 destinations, des pages À propos / FAQ / Contact, des 2 guides ; tableau des requêtes visées dans docs/06 (aucun volume inventé : à lire dans Search Console). Titres automatiques corrigés : « Studio au Mans » au lieu de « à Le Mans » (`src/lib/partage/lieux.js`, `aVille`, 2 tests).
- **Nouveaux champs, tous modifiables ou masquables dans Pages CMS** (`schemas.mjs`, `.pages.yml` régénéré) : destination `titre_page` (H1 : « Studios et appartements à louer au Mans », « Séjourner à Balangan, Bali ») et `ou_loger` (case Afficher, titre, texte avec liens : « Où loger au Mans ? » au-dessus des adresses) ; accueil `paragraphe_adresses` + case `sections.paragraphe_adresses` ; pages : rubrique `seo` ; fichiers `content/pages/logements.md` et `destinations.md` = textes des pages de liste (titre, chapeau, description, référencement, introduction ; ils ne créent pas de page : `PAGES_LISTES` dans `preparer.mjs`) ; `guides_locaux: description` et `sur_les_destinations` (liste « Nos guides pour préparer votre séjour » en bas de la destination).
- **Guides locaux activés** : « 24 Heures du Mans : aller au circuit en tramway depuis nos logements » et « Un week-end au Mans : nos idées de visites » (faits vérifiés le 1er décembre 2026 : sarthe.fr, 24h-lemans.com, 24h-motos.com, setram.fr, m24-musee.com, lemans-tourisme.com ; 24 Heures 2027 du 9 au 13 juin ; ligne T1 direction Antarès – Stade Marie Marvingt, 20 min depuis Gares, 24 min depuis République, Porte Est à 150 m). Page Le Mans : « musée des 24 Heures » remplacé par « M24 – Musée du Sport Automobile » (nouveau nom, même adresse place Luigi Chinetti).
- **Divers** : `<lastmod>` retiré du plan du site (date de construction toutes les 4 h, sans valeur) ; titre de la fenêtre des équipements « Tous les équipements » (plus deux H2 « Équipements ») ; adresse technique `workers.dev` coupée (`"workers_dev": false` dans `wrangler.jsonc`, domaines gérés dans Cloudflare, retour possible en mettant `true`, docs/12).
- **Docs** : docs/02 (« Afficher, masquer ou modifier une section »), docs/06 (tableau mode préparation / mode réel, où modifier les textes pour Google, règles, contrôles après la mise en ligne), docs/12, README.
- **Vérifié** : 87 tests, construction complète (31 pages, 2 659 liens internes vérifiés), html-validate 0 erreur, simulation en mode réel, captures ordinateur / téléphone / sombre des nouvelles sections.
- **Reste à fournir par le propriétaire (plus tard)** : étage, vue et agencement de chaque logement du 84 (les deux studios de 18 m² sont proches), surface de la villa, avis réels du 47, du 37 Gare et de la villa.

### Partie 3 — contenus et pages légales (relecture, sans inventer d'information)

- **Liens Airbnb** des portes 1, 3, 7 et du 47 enregistrés dans `liens_externes` des fiches (non affichés : `afficher_dans_pied_de_page: false` ; ils servent aux données structurées `sameAs`).
- **FAQ** : réponse « animaux » complétée (refusés aussi au 37 Gare). **À propos** : « dans mes logements du Mans, en plein centre-ville et près de la gare ». **Confidentialité** : un seul titre « Cookies et mesure d'audience » ; phrase ajoutée sur Cloudflare, qui héberge le site et transfère les e-mails de contact@chezgaby.fr vers Gmail. **Conditions** : taxe de séjour « reversée à la collectivité (au Mans : Le Mans Métropole) ».
- **Case de consentement** du formulaire : le lien « Confidentialité » est inséré dans la phrase (`{lien}` dans `formulaire.consentement`, fr/en/id) au lieu d'être répété après.
- **docs/08** : 4 points ajoutés à la liste de contrôle (téléservice national d'enregistrement annoncé pour fin 2026, phrase « déclarés en mairie » à rendre vraie, transferts hors UE à faire valider, monnaie et droit applicable de la villa) et la liste des « À COMPLÉTER » restants, qui bloquent volontairement le mode réel.

### Partie 4 — site en anglais (2 décembre 2026)

- **Activé** : `langues: actives: [fr, en]` (`[fr]` pour revenir au français seul). Pages anglaises sous `/en/` avec des adresses anglaises (`/en/rentals/…`, `/en/about/`, `/en/booking-terms/`, `/en/privacy/`, `/en/legal-notice/`, `/en/guides/…`), anglais britannique (`en-GB`). 46 pages publiques (23 par langue) et 2 pages 404 (`/404.html`, `/en/404.html` : Cloudflare sert la plus proche de l'adresse demandée ; déplacement fait par `scripts/apres-build.mjs`).
- **Tout est traduit sans rien inventer** (traductions fidèles des textes français) : accueil, 8 logements, 4 adresses, 2 destinations, les 9 pages (À propos, FAQ, Contact, 3 pages légales, textes des 2 listes, infos voyageurs), 2 guides, 107 légendes de photos (`photos.en.yml`), textes des réglages (`config/site.yml` › rubrique 12 `traductions: en:` : slogan, arguments « Why book direct? », mention du devis, message WhatsApp, délai de réponse, langues parlées, description Google, statut de l'éditeur…). Les pages légales anglaises disent que la version française fait foi (à faire valider avec le reste).
- **Modifiable dans Pages CMS** : rubriques **Anglais · Page d'accueil / Logements / Établissements / Destinations** (champs traduisibles seulement, générées depuis `traductionsSchemas` de `schemas.mjs`, qui ne contient plus de champs « libres » : tout champ d'un fichier `.en.md` figure dans le formulaire, sinon Pages CMS l'effacerait) ; pages et guides anglais dans **Pages** et **Guides locaux** (fichiers `.en.md`). Une traduction de guide dont la case **Publié** est décochée n'est pas publiée. Les cases Afficher/Masquer restent dans la fiche française et valent pour les deux langues.
- **Sélecteur de langue** remplacé par un lien « English » / « Français » vers la même page dans l'autre langue (attributs `lang` et `hreflang`) : fonctionne sans JavaScript et ne change plus de page à la simple sélection au clavier (le `<select>` qui naviguait au changement ne respectait pas le critère WCAG 3.2.2). Les dates et voyageurs choisis suivent le changement de langue. Réglage `detecter_langue_navigateur` : jamais implémenté, laissé à `false` (redirection automatique déconseillée par Google).
- **Corrections au passage** : guillemets typographiques — la configuration de markdown-it était fausse (`'«  »‹  ›'` lu caractère par caractère : un texte saisi avec "…" donnait « « mot  » sans guillemet fermant) → `«\u00a0…\u00a0»` en français, “…” en anglais (`scripts/lib/markdown.mjs`, langue passée par `versions()`) ; aucun texte français publié n'était touché (vérifié page par page). Textes des réglages encore lus en français sur les pages anglaises (délai de réponse, langues parlées, message WhatsApp, badges, newsletter, `availableLanguage` des données structurées) → `Cl(langue)`. Avis en français marqués `lang="fr"` sur les pages anglaises ; texte non traduit marqué `lang="fr"` (WCAG 3.1.2). Texte alternatif descriptif pour la grande photo d'accueil (au lieu du titre répété). Phrase « réservations Airbnb ou Booking.com » des conditions sortie de l'encadré « Modèle à faire valider » (elle aurait disparu en mode réel). `x-default` ajouté dans le plan du site. Points forts traduits : leurs icônes sont aussi chargées.
- **Contrôles étendus aux traductions** : « À COMPLÉTER », lien iCal ou code collé dans un fichier `.en.md` sont détectés comme dans le fichier français (bloquants en mode réel pour les langues publiées) ; dossier ne contenant qu'une traduction (créé par erreur depuis « Anglais · Logements ») et traduction sans version française : avertissement clair, site construit quand même. 2 tests (`tests/traductions.test.mjs`).
- **Vérifié** : 89 tests, construction complète (54 pages HTML, 5 400 liens internes), html-validate 0 erreur, hreflang réciproques sur les 48 pages non redirigées (fr, en, x-default, canonique, `<html lang>`), aucun texte français oublié sur les pages anglaises (hors avis réels, noms propres et mentions « À COMPLÉTER »), titres ≤ 60 caractères en simulation de mode réel (46 adresses dans le plan du site), carte de réservation entière à 1366×768, 1440×900 et 1920×1080 en anglais comme en français, captures ordinateur / téléphone / sombre.

### Partie 5 — e-mail de demande, photo du Studio standard, Dependabot

- **E-mail de demande** (Web3Forms, et aussi Formspree, Getform, service Cloudflare, messagerie) : objet court en français quelle que soit la langue de la page, « Demande – Le 47 – 18 au 20 déc. » (« dates à préciser » pour une demande sans dates, « Message – Prénom Nom – logement » depuis la page Contact, « – en anglais » si la demande vient de la version anglaise ; « 1er », mois abrégés, année seulement si le séjour chevauche deux années). Contenu sans doublon, en français, dans l'ordre de lecture : Logement (nom français), Dates (en lettres, nombre de nuits), Voyageurs, Prix indicatif (total, hébergement, remises, ménage, taxe de séjour, dépôt de garantie, équivalent en euros pour la villa), Nom, email (gardé sous ce nom : adresse de réponse), Téléphone, Heure d'arrivée, Message, Langue du voyageur. Supprimés : « name », « texte_recapitulatif », champs bruts (arrivee, depart, nuits, logement_id…). Module `src/lib/partage/email-demande.js` (4 tests, `tests/email-demande.test.mjs`), branché dans `reservation.ts` et `formulaire.ts` ; liste « Logement » de la page Contact : valeur = nom français. Vérifié en interceptant la requête vers Web3Forms dans un navigateur sans interface (aucun e-mail envoyé) : fiches françaises et anglaises, villa sans dates, page Contact.
- **Photo de couverture du Studio standard** : demandée « horizontale existante », mais il n'en existe aucune (vérifié le 2 décembre 2026) : les 7 photos du dossier sont verticales (2250 × 3000), comme les 7 photos du type « Studio Standard » sur Booking (675 × 900 en grand format) et les photos de l'annonce Airbnb (1200 × 1600 ou 1200 × 2133). Rien n'a été changé (ni photo ni `photos-a-importer.yml`). Procédure pour plus tard (docs/03, « Changer la photo de couverture ») : nouvelle photo nommée `00-…` ou placée en premier dans « Photos : légendes et ordre », sans renommer les photos importées.
- **Dependabot** (`.github/dependabot.yml`, mensuel) : 3 sortes de propositions (outils du site groupés, Actions groupées, service de paiement) + mises à jour majeures proposées seules. Marche à suivre ajoutée dans docs/09 : vérifier l'auteur (dependabot[bot]), attendre le Contrôle qualité, accepter seulement si vert, jamais une mise à jour majeure sans vérification. Le Contrôle qualité audite maintenant aussi l'accueil anglais (Lighthouse : `scripts/outils/urls-lighthouse.mjs`) ; audit local : 95 à 99 en performance, 100 en accessibilité, bonnes pratiques et référencement, en français comme en anglais.
- Avertissement ajouté à la publication : photo sans légende dans une langue publiée (`photos.en.yml`).

### Partie 6 — préparation du mode réel (`production: false` laissé tel quel)

- **Simulation en mode réel** (copie jetable, `production: true`) : **15 erreurs bloquantes**, toutes des données à fournir, aucune due au code : `tarifs.remarque` « À COMPLÉTER » des 8 logements (prix provisoires) ; adresse du 37 Gare ; rubrique `legal` (éditeur, adresse, directeur de la publication, médiateur) qui alimente les 3 pages légales en français et en anglais (6 erreurs) ; dans les conditions de réservation (`.md` et `.en.md`) : acompte ou arrhes, délai de restitution de la caution, assurance, droit applicable hors de France.
- **Simulation complète** (mêmes points remplis avec des valeurs fictives) : construction réussie ; pages publiques en `index, follow` ; `_headers` sans `X-Robots-Tag` ; `robots.txt` avec la ligne `Sitemap:` ; plan du site de 46 adresses (23 par langue, hreflang fr / en / x-default) ; `noindex` conservé sur les 2 pages 404, les 7 anciennes adresses (301 dans `_redirects`), infos voyageurs, paiement, maintenance ; titres ≤ 60 caractères ; hreflang réciproques sur les 48 pages.
- **Docs** : docs/01 (étape 9 : liste des blocages Chez Gaby), docs/06 (Search Console pas à pas avec `https://chezgaby.fr/`, balise dans `seo: google_site_verification`, envoi de `sitemap.xml`, inspection d'URL ; Bing par import depuis Search Console ; contrôles en ligne de la version anglaise).

## 0 ter. Mise à jour du 1er décembre 2026 — formulaire, agendas Google, synchronisation corrigée

- **Hébergement, domaine, e-mail** : docs/12 réalisé en entier.
  - Site publié par Cloudflare (`hebergeur: cloudflare`, `url: "https://chezgaby.fr"`), redirections www et http vers `https://chezgaby.fr`, GitHub Pages arrêté.
  - Adresse **contact@chezgaby.fr** (Cloudflare Email Routing → boîte Gmail du propriétaire), testée et affichée sur le site (`contact: email`).
  - Réponses aux voyageurs depuis Gmail.
- **Formulaire de demande** : Web3Forms, formulaire « chezgaby » (Website URL `chezgaby.fr`), destinataire contact@chezgaby.fr, clé dans `config/site.yml` › `formulaire` (`prestataire: web3forms`, `web3forms_cle`).
  - Testé : la demande arrive avec logement, dates, voyageurs, devis, heure d'arrivée et message, et « Répondre » vise l'adresse du voyageur.
  - Premières demandes classées en spam : filtre Gmail « Ne jamais envoyer dans le spam ».
  - Changer la boîte de réception = renvoi Cloudflare (docs/12, D3), rien à faire sur Web3Forms ni sur le site.
  - ~~Amélioration possible~~ **faite le 2 décembre 2026** (Partie 5, section 0 quater) : objet en français « Demande – Le 47 – 18 au 20 déc. », contenu sans doublon.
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
- **Nouvelle adresse « Le 37 Gare »** (annonce Airbnb 1821130071540495808) : `content/etablissements/le-37-gare/`, `content/logements/le-37-gare-appartement/` (*renommé `le-37-gare-sable-d-or-appartement` le 1er décembre 2026*) (6 voyageurs dont 2 sur le canapé-lit sans supplément, 66 m², 5e étage avec ascenseur, caution 500 € non encaissée), 4 équipements ajoutés au catalogue, 12 photos à importer (`config/photos-a-importer.yml`, couverture = salon). Données de compte Airbnb jamais copiées dans le dépôt.
- **Cloudflare + chezgaby.fr** : mémo `docs/12-cloudflare-et-domaine.md` ; `wrangler.jsonc` (`chez-gaby`) ; reste `hebergeur: github-pages` tant que le propriétaire n'a pas créé le compte (**fait le 1er décembre 2026, voir 0 ter**). Contact affiché : coordonnées de l'annonce, puis `contact@chezgaby.fr` (Cloudflare Email Routing → Gmail ; réponses depuis Gmail, la fonction « Envoyer en tant que » disparaissant en janvier 2027).
- Tests : `tests/theme.test.mjs` (contrastes de toutes les identités, logos de saison, grilles) ; correction de 2 tests qui échouaient déjà (images des pages absentes du site temporaire de test).

## 0. Mise à jour du 20 novembre 2026 — les vrais logements « Chez Gaby »

- **Site** : https://gaby13rdp.github.io/Chez-Gaby-FD/ (dépôt `Gaby13rdp/Chez-Gaby-FD`), marque « Chez Gaby », toujours en `production: false`. *(Depuis le 1er décembre 2026 : https://chezgaby.fr, hébergé chez Cloudflare.)*
- **Contenus réels** (exemples supprimés) : 3 adresses, 7 logements, 2 destinations.
  - `le-84` (84 rue Gambetta, Le Mans) : `le-84-studio-standard`, `le-84-appartement-1-chambre`, `le-84-studio`, `le-84-grand-appartement`, `le-84-studio-canape-lit` (Booking seul).
  - `le-47` (47 rue Sagebien, Le Mans) : `le-47-studio` (Booking + Airbnb).
  - *(Dossiers des logements renommés le 1er décembre 2026 avec numéro de porte ou nom : voir 0 quater.)*
  - `villa-sagara` (Balangan, Bali) : `villa-sagara-2-chambres`, **réservation sur demande** (gestion déléguée, pas d'iCal), prix Airbnb −15 % en IDR, NIB 2104260244305.
  - Destinations `le-mans` et `balangan` ; 10 vrais avis Booking du 84 (note moyenne désactivée : sélection plus flatteuse que la note Booking 7,9/10).
- **Convention de nommage** : dossier du logement = dossier de l'adresse + précision (`le-47-studio`, plus tard `le-37-studio`, `13-rue-de-la-paille-studio-1…4`) ; nom affiché = nom de l'adresse s'il est seul. *(Remplacée le 1er décembre 2026 : nom interne « adresse – porte ou nom – type », dossier tiré du nom interne, nom affiché sans numéro de porte ; voir 0 quater.)*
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
- Français par défaut et anglais publié depuis le 2 décembre 2026 (tous les contenus traduits, fichiers `.en.md`, rubriques « Anglais · … » de Pages CMS) ; indonésien prêt côté interface (`index.id.md`) ; euros et roupies.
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
19. **Nom interne dans un champ du schéma** (`nom_interne`, jamais publié) plutôt qu'un commentaire : il survit aux enregistrements de Pages CMS, qui efface les commentaires (décembre 2026).
20. **Trois lignes par logement dans le workflow de synchronisation**, même pour un secret pas encore créé : mettre un logement sur une nouvelle plateforme ne demande alors qu'un secret et une ligne de fiche, jamais de modification du workflow (décembre 2026).
21. **Adresses des pages tirées du dossier** (pas de réglage d'adresse indépendant) : après un renommage, l'ancienne adresse est redirigée par `config/redirections.yml` (décembre 2026).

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

*État au 2 décembre 2026 : étapes 1, 2 et 3 faites (calendriers reliés, voir 0 quater ; reste la suppression des 7 anciens secrets après vérification) ; nom de domaine, hébergement Cloudflare, guides locaux et site en anglais faits (étape 7). Restent les étapes 4 (prix réels), 5 et 6 : liste exacte des blocages dans 0 quater, Partie 6.*

1. Mise en ligne en démonstration (docs/01, étapes 1 à 5).
2. Clé Web3Forms (docs/02) et test d'une demande.
3. Agenda Google « direct » par logement ; secrets `ICAL_…` ; import croisé Airbnb ↔ Booking ↔ Google (docs/04) ; vérifier le résumé de synchronisation.
4. Contenus réels : prix (prix Booking), saisons, 24 Heures du Mans 2027 (dates réelles), descriptions, équipements, adresses et coordonnées GPS, photos (docs/03), avis réels, pages à propos/accueil.
5. Démarches et pages légales (docs/08) : déclaration en mairie, taxe de séjour, assurance, choix fiscal, rubrique `legal`, médiateur ou « aucun », acompte ou arrhes.
6. `production: true`, puis Google Search Console + sitemap (docs/06).
7. Plus tard, si utile : paiement niveau 1 puis 2 (docs/07), indonésien (`langues.actives`, selon les pays visibles dans Cloudflare Web Analytics). Faits : anglais, nom de domaine, hébergement Cloudflare, guides locaux.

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
- **calendriers : 3 lignes par logement dans `sync-calendriers.yml`** (`_BOOKING`, `_AIRBNB`, `_DIRECT`, même pas encore créés) ; nouvelle plateforme d'un logement existant = secret + ligne dans sa fiche ; nouveau logement = ses 3 lignes, puis secret + ligne de fiche par plateforme ; les fiches ne déclarent que les plateformes réelles + « Réservations directes ».

Ne transmettez jamais de lien iCal, de clé Stripe/Resend/Cloudflare, ni le fichier JSON du compte de service Google. Les fichiers de workflow et les noms de secrets peuvent être partagés sans risque.
