# 06 — Être trouvé : référencement et visibilité

## Ce que le site fait tout seul

- Pages rapides sur téléphone (photos optimisées, peu de code), accessibles et sans cookies par défaut : des critères que Google prend en compte.
- Titres et descriptions de chaque page, adresse canonique, plan du site (`/sitemap.xml`, sans date de mise à jour car le site est republié toutes les 4 heures), fichier `robots.txt`.
- Une seule adresse pour le site : `https://chezgaby.fr` (l'adresse technique `workers.dev` est coupée, `www` et `http` sont redirigés).
- Données structurées comprises par Google : organisation, logements de vacances, fil d'Ariane, questions fréquentes, avis (uniquement s'ils sont réels).
- Aperçus soignés lors d'un partage (WhatsApp, Facebook…) avec la photo de couverture.
- Version anglaise (`/en/…`, activée le 2 décembre 2026) signalée à Google : balises `hreflang` (fr, en, x-default) sur chaque page et dans le plan du site, une adresse canonique par langue, page 404 en anglais pour les adresses `/en/`.

Tant que `production: false`, le site demande à Google de **ne pas** l'indexer. Les démarches ci-dessous se font **après** le passage en mode réel.

### Comment le site se cache, puis se montre à Google

| | `production: false` (préparation) | `production: true` (mode réel) |
|---|---|---|
| Balise `robots` des pages | `noindex, nofollow` partout | `index, follow` sur les pages publiques |
| En-tête `X-Robots-Tag: noindex` (fichier `_headers`, images comprises) | oui | non |
| `robots.txt` | exploration autorisée, sans plan du site | ligne `Sitemap: https://chezgaby.fr/sitemap.xml` |
| `sitemap.xml` | vide | toutes les pages publiques |

Restent toujours non indexées : la page 404, les anciennes adresses (redirigées), la page « infos voyageurs », les pages de paiement et la page de maintenance.

## 0. Où modifier les textes pour Google

| Page | Où | Requête visée (à titre indicatif) |
|---|---|---|
| Accueil | **Page d'accueil** › Référencement | location studio Le Mans |
| Nos logements, Nos destinations | **Pages** › « Nos logements » / « Nos destinations » | — (pages de navigation) |
| Le Mans | **Destinations** › Le Mans › Référencement, « Titre affiché (H1) », « Section Où loger ? » | location appartement Le Mans |
| Balangan | **Destinations** › Balangan › Référencement, « Titre affiché (H1) » | villa Balangan |
| Le 84 | **Établissements** › Le 84 › Référencement | appartement centre-ville Le Mans |
| Chaque logement | **Logements** › le logement › Référencement | ex. studio près de la gare du Mans (Le 47) |
| À propos, FAQ, Contact | **Pages** › la page › Référencement | marque « Chez Gaby » |
| Guides | **Guides locaux** › le guide › Référencement | ex. 24 Heures du Mans tramway |
| Pages en anglais | même rubrique « Référencement » dans **Anglais · …**, ou dans le fichier `.en.md` (**Pages**, **Guides locaux**) | ex. apartment rental Le Mans |

Règles simples :
- **Titre pour Google** : 48 caractères au plus (le site ajoute « | Chez Gaby »), le mot-clé principal au début, le nom affiché du logement conservé.
- **Description pour Google** : 120 à 155 caractères, des faits réels (surface, quartier, distance), une invitation à réserver.
- **Un mot-clé principal par page**, sans répétition. **Rien d'inventé** : seulement des informations vraies sur les logements.
- Champ vide = texte automatique (ex. « Le 47 — Studio au Mans »).


## 1. Google Search Console (indispensable, gratuit)

C'est l'outil qui indique à Google que votre site existe et vous montre les recherches qui y mènent. À faire **après** le passage en mode réel (`production: true`) : avant, le plan du site est vide et les pages demandent à ne pas être indexées.

1. Allez sur [search.google.com/search-console](https://search.google.com/search-console) et connectez-vous avec votre compte Google.
2. **Ajouter une propriété** › type **Préfixe de l'URL** (à droite) › saisissez exactement `https://chezgaby.fr/` › **Continuer**.
3. Dans **Autres méthodes de validation**, ouvrez **Balise HTML** : la balise ressemble à `<meta name="google-site-verification" content="AbC123…" />`. Copiez **uniquement** la valeur entre les guillemets après `content=` (laissez la fenêtre ouverte).
4. Pages CMS › **Réglages du site (avancé)** › rubrique `seo` › ligne `google_site_verification: ""` : collez la valeur entre les guillemets › **Save**. Cette valeur n'est pas secrète (elle est visible dans chaque page).
5. Attendez la coche verte de **Actions › Publier le site** (2 à 5 minutes), revenez dans Search Console › **Valider**.
6. Menu **Sitemaps** › champ « Ajouter un sitemap » : saisissez `sitemap.xml` › **Envoyer**. Il contient les pages françaises et anglaises (46 adresses en décembre 2026), avec leurs versions linguistiques.
7. Facultatif : **Inspection de l'URL** › collez `https://chezgaby.fr/` › **Demander une indexation** (à refaire pour 2 ou 3 pages importantes, par exemple `/logements/le-mans/` et `/en/`).

Ensuite, consultez de temps en temps **Performances** (recherches, clics) et **Pages** (pages indexées ou non, et pourquoi). L'indexation prend de quelques jours à quelques semaines. Les anciennes adresses (redirigées), la page 404 et la page « infos voyageurs » apparaîtront comme « exclues » : c'est normal.

## 2. Bing Webmaster Tools (5 minutes)

Bing alimente aussi DuckDuckGo, Ecosia et certains assistants. Une fois le site validé dans Search Console :

1. Allez sur [bing.com/webmasters](https://www.bing.com/webmasters) et connectez-vous (compte Microsoft, ou **Google** avec le même compte que Search Console).
2. Choisissez **Importer** sous « Importer vos sites depuis GSC » › **Continuer** › autorisez l'accès en lecture › cochez `https://chezgaby.fr/` › **Importer**. Le site, sa validation et son plan du site sont repris automatiquement.
3. Sinon (sans Search Console) : **Ajouter manuellement** › `https://chezgaby.fr/` › méthode **Balise meta HTML** : copiez la valeur de `content="…"` dans `seo: bing_site_verification: ""` (même rubrique que Google), attendez la publication, puis **Vérifier**, et envoyez `https://chezgaby.fr/sitemap.xml` dans **Sitemaps**.

## 3. Fiches locales : ce qui est possible (et ce qui ne l'est pas)

Soyons clairs, car beaucoup de conseils en ligne sont faux sur ce point :

| Service | Logement de vacances individuel | Ce qui est possible |
|---|---|---|
| **Google Business Profile** (fiche Google Maps) | **non éligible** : Google exclut les biens « en location (maisons de vacances, appartements…) » et exige un accueil physique du public aux horaires indiqués | une **agence ou un bureau de gestion** avec accueil physique peut l'être |
| **Google Vacation Rentals** (encarts « locations de vacances » dans Google) | **non éligible** pour un propriétaire individuel | être présent via une plateforme ou un gestionnaire partenaire de Google (Booking, Airbnb, de nombreux channel managers) |
| **Apple Business** (Plans) | adresse résidentielle non éligible | idem : uniquement un lieu qui reçoit du public |
| **Bing Places** | règles non publiées pour ce cas ; en pratique, alignées sur Google | à tenter seulement si vous avez un bureau |

Créer une fiche Google pour un studio en contournant ces règles (fausse « agence », adresse inventée) expose à une suspension. Ce n'est pas nécessaire : le référencement passe par le site lui-même et par les plateformes.

Sources : aide Google Business Profile (« Établissements non éligibles »), aide Google Vacation Rentals, guide Apple Business (« location eligibility »), vérifiés en octobre 2026. Ces règles peuvent évoluer : vérifiez-les si votre situation change (par exemple, création d'une conciergerie avec bureau).

## 4. Ce qui fait vraiment venir des réservations directes

1. **Les voyageurs qui reviennent** : une carte de visite avec l'adresse du site, laissée dans le logement, est une pratique courante. Vérifiez toutefois les conditions d'Airbnb et de Booking, qui encadrent la sollicitation des voyageurs réservés par leur intermédiaire : en particulier, ne proposez jamais de réserver ou de payer « en dehors » dans leur messagerie.
2. **L'office de tourisme** : référencez vos logements auprès de l'office de tourisme du Mans ; un classement « meublé de tourisme » (étoiles) donne aussi droit à un abattement fiscal plus favorable (voir docs/08).
3. **Les grands événements** : pages et textes qui citent les 24 Heures du Mans, le Mans Classic, la Nuit des Chimères (rubrique « Guides locaux », `guides_locaux: active: true`).
4. **Des descriptions originales** : ne copiez pas mot pour mot vos annonces Airbnb, Google les considère comme du contenu en double. Reformulez et enrichissez (quartier, conseils, accès).
5. **Des photos légendées** (voir [03-photos.md](03-photos.md)).
6. **Des avis réels** recopiés sur le site, avec leur source.
7. **Les mêmes coordonnées partout** (nom, téléphone, e-mail identiques sur le site, les réseaux sociaux et les annuaires).
8. **Les réseaux sociaux** : un compte Instagram avec le lien du site dans la biographie ; publiez les disponibilités de dernière minute.

## 5. Ce qu'il ne faut pas faire

- Inventer des avis ou une note moyenne : interdit (pratique commerciale trompeuse) et détecté par Google.
- Répéter des mots-clés à l'excès dans les textes.
- Afficher un prix barré qui ne correspond pas au prix réel sur la plateforme.
- Acheter des liens ou des « packs de référencement ».

## 6. Contrôles après la mise en ligne (sans Search Console)

1. Ouvrir `https://chezgaby.fr/robots.txt` : il contient une ligne `Sitemap:`.
2. Ouvrir `https://chezgaby.fr/sitemap.xml` : il liste les pages publiques (ni anciennes adresses, ni pages privées).
3. Afficher le code source d'une fiche (Ctrl+U) : `<meta name="robots" content="index, follow…">`, le titre et la description prévus.
4. Sur [httpstatus.io](https://httpstatus.io) : les pages répondent 200, sans `X-Robots-Tag: noindex` ; les anciennes adresses et `www.chezgaby.fr` répondent 301 vers la bonne adresse ; une adresse inventée répond 404.
5. [Test des résultats enrichis](https://search.google.com/test/rich-results) sur une fiche : fil d'Ariane détecté, sans erreur.
6. Coller le lien d'une fiche dans WhatsApp : la photo et le titre apparaissent.
7. Version anglaise : `https://chezgaby.fr/en/` s'affiche en anglais, le lien « Français » en haut mène à la même page en français ; dans le code source (Ctrl+U), trois lignes `hreflang` (fr, en, x-default) ; une adresse inventée en `/en/` (ex. `https://chezgaby.fr/en/xyz/`) affiche la page « Page not found ».
8. Après 1 à 3 semaines : rechercher `site:chezgaby.fr` sur Google et sur Bing.

## 7. Mesurer

Activez un outil de statistiques respectueux de la vie privée (Plausible, GoatCounter…, voir [05-reglages-et-tarifs.md](05-reglages-et-tarifs.md#11-statistiques-de-visite)) et suivez Search Console. Un site de réservation directe se construit dans la durée : comptez plusieurs mois avant un flux régulier de demandes venant de Google.
