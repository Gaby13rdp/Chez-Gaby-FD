# 05 — Réglages et tarifs

Tous les réglages généraux sont dans **`config/site.yml`**, chacun expliqué par un commentaire en français. On l'ouvre dans Pages CMS (**Réglages**) ou sur github.com (clic sur le fichier, puis crayon ✏️).

Règles d'écriture : modifiez seulement ce qui suit les deux-points, gardez les espaces en début de ligne, `true` = oui, `false` = non. Une faute de frappe est signalée en français lors de la publication (avec une suggestion : « Vouliez-vous dire… »), et le site en ligne reste inchangé.

Ce guide présente les réglages les plus utiles ; le fichier contient les autres, tous commentés.

---

## 1. Apparence

Tout se règle dans `config/site.yml`, rubrique `theme` (sur Pages CMS : **Réglages**). Après l'enregistrement, le site change d'apparence en 2 à 5 minutes.

### 1.1 Changer d'identité visuelle (une seule ligne)

```yaml
theme:
  identite: chez-gaby     # chez-gaby = charte graphique « Chez Gaby »
                          # classique = apparence d'origine du site
```

- **`chez-gaby`** : logo « Chez Gaby », bleu `#123D8D` / jaune `#F5B51B` / crème `#FAF6EE`, titres en Fraunces adoucie, texte en Montserrat, point jaune après les titres, petit trait jaune sous les surtitres, pied de page bleu surmonté du panorama du Mans, images de partage encadrées.
- **`classique`** : l'apparence d'origine, à l'identique (couleurs « chaleureux », Fraunces + Inter, logo texte).

Ce choix n'est pas un bouton pour les visiteurs : seul le propriétaire le change, dans les réglages.

### 1.2 Régler chaque élément séparément

Chaque ligne vaut `auto` par défaut (= la valeur de l'identité choisie). Remplacez `auto` pour imposer un élément, sans toucher au reste :

```yaml
  preset: auto              # couleurs : auto | chez-gaby | chaleureux | lumineux | sombre-elegant
  couleur_accent: ""        # ex. "#2F6F62" ; vide = couleur du préréglage
  police_titres: auto       # auto | fraunces-doux | fraunces | playfair | cormorant
  police_texte: auto        # auto | montserrat | inter | systeme
  logo: auto                # auto | chez-gaby | 24h-du-mans | le-mans-classic | fete-nationale | marche-de-noel | texte
  illustrations: auto       # auto | oui | non (panorama du Mans, pastilles décoratives)
  croquis_fond_sombre: jaune # panorama du Mans en mode sombre : jaune | creme
  cadre_partage: auto       # cadre des images de partage : auto | 1 | 2 | 3 | 4 | aucun
  arrondi: auto             # auto | aucun | petit | moyen | grand
  mode_sombre_auto: true    # suit le réglage clair/sombre du téléphone
```

Exemples : garder la charte mais avec le logo texte → `logo: texte` ; apparence classique avec le logo de la charte → `identite: classique` et `logo: chez-gaby`. Les décors propres à la charte (point jaune, trait sous les surtitres, pied de page bleu) suivent les **couleurs** `chez-gaby`.

**Croquis du Mans en mode sombre** (`croquis_fond_sombre`) : sur fond clair, le panorama du pied de page reste bleu. En mode sombre (téléphone ou ordinateur réglé en sombre), il passe en **jaune** (réglage par défaut) ou en **crème** : remplacez `jaune` par `creme` pour changer, et inversement. Les deux dessins sont dans `public/marque/` (`illustration-panorama-le-mans-jaune.svg`, `illustration-panorama-le-mans-creme.svg`).

### 1.3 Logos des événements : à la main ou automatiquement

- **À la main** : `logo: 24h-du-mans` (ou `le-mans-classic`, `fete-nationale`, `marche-de-noel`) impose ce logo toute l'année ; `logo: auto` revient au logo normal.
- **Automatiquement** (avec `logo: auto`) : le logo de l'événement s'affiche pendant les périodes indiquées, puis le logo normal revient tout seul.

```yaml
  logos_saison:
    active: true                  # false = jamais de logo de saison
    periodes:
      - logo: 24h-du-mans
        du: "2027-06-05"          # « AAAA-MM-JJ » = une seule fois
        au: "2027-06-14"
      - logo: marche-de-noel
        du: "11-21"               # « MM-JJ » = chaque année
        au: "12-27"
```

Le site est republié au moins toutes les 4 heures (synchronisation des calendriers) : le logo change donc au plus tard 4 h après le début de la période (heure de Paris). Pensez à mettre à jour les dates des 24 Heures et du Mans Classic chaque année. Le pied de page affiche la version complète du logo (avec le nom de l'événement).

### 1.4 Accessibilité des couleurs (WCAG 2.2 AA)

À chaque publication, le site vérifie les contrastes de toutes les combinaisons utilisées (mode clair et mode sombre) et signale tout problème dans le rapport. Pour la charte, ces règles ont été appliquées :

| Combinaison de la charte | Contraste | Usage retenu |
|---|---|---|
| Bleu `#123D8D` sur crème | 9,4:1 | titres, liens, boutons ✔ |
| Jaune `#F5B51B` sur bleu (et bleu sur jaune) | 5,5:1 | pastilles d'icônes, liens du pied de page, focus ✔ |
| Jaune sur crème ou sur blanc | 1,7 à 1,8:1 ✘ | **jamais pour du texte** : seulement décors (point des titres, traits, pastilles) |
| Bleu gris `#718096` sur crème | 3,7:1 ✘ | remplacé par `#57667B` (5,4:1) pour le texte secondaire |
| Terracotta `#C86C4A` sur crème | 3,4:1 ✘ | remplacé par `#A34B29` (5,4:1) pour les erreurs |
| Vert sauge `#A7B89A` sur crème | 2,0:1 ✘ | remplacé par `#5A694E` (5,5:1) pour les confirmations |

Les teintes d'origine restent utilisées en fonds légers (messages, encadrés). En mode sombre, la charte passe en bleu nuit (`#0E2354`) avec texte crème et accents jaunes.

### 1.5 Polices

Toutes sont hébergées dans le site (aucun appel à Google Fonts) et sous licence libre SIL Open Font License : **Fraunces** (titres ; version « adoucie » pour la charte, qui remplace Recoleta, police payante non publiée), **Montserrat** (texte de la charte), **Inter**, **Playfair Display**, **Cormorant Garamond**. Le navigateur ne télécharge que les polices utilisées.

### 1.6 Logo personnalisé, favicon, images de partage

- Logo à vous : déposez le fichier (SVG ou PNG) dans `public/` et indiquez `marque > logo: "mon-logo.svg"` : il remplace tous les autres.
- Favicon : généré automatiquement (symbole « G » de la charte, ou initiale du nom en apparence classique), sauf si `marque > favicon` indique un fichier.
- Images de partage (Facebook, WhatsApp…) : avec la charte, la photo est posée dans un cadre bleu portant le logo crème (4 variantes, `cadre_partage: 1` à `4`, ou `aucun`).

### 1.7 Ajouter une troisième identité plus tard

Le mode d'emploi est en tête du fichier `scripts/lib/theme.mjs` : ajouter une entrée dans `IDENTITES` (et, si besoin, une palette dans `PALETTES`, des polices, des logos dans `public/marque/`), puis le nom de l'identité dans la liste `identite` de `scripts/lib/schemas.mjs`, et lancer `npm test` puis `npm run build` (le contrôle des contrastes s'applique automatiquement). C'est un travail technique : demandez-le à votre assistant.

## 2. Prix : le principe

Dans chaque logement, vous saisissez le **prix plateforme** par nuit (`prix_nuit`) : le prix **Booking** pour Le 84 et Le 47, le prix **Airbnb** (en roupies) pour la Villa Sagara. Le site affiche le **prix direct** = prix plateforme − remise directe. La remise est **un seul réglage**, dans `config/site.yml` :

```yaml
tarifs:
  remise_directe_pct: 15     # 15 % moins cher que sur la plateforme
  afficher_prix_plateforme: false
  remises_cumulables: false
```

Exemples : prix Booking 100 € → prix direct affiché 85 € ; prix Airbnb de la villa 3 000 000 IDR → 2 550 000 IDR. Un logement peut avoir sa propre remise (`remise_directe_pct` dans sa rubrique Tarifs).

**Prix barré** (« ~~100 €~~ 85 € ») : il n'apparaît que si `afficher_prix_plateforme: true` **et** si le logement indique `prix_plateforme_verifie: true`. N'activez cette option que si vos prix Booking saisis sont exacts et tenus à jour : afficher un prix de référence inexact est une pratique commerciale trompeuse.

Proposer un prix plus bas sur votre propre site est permis : depuis 2024, Booking.com ne peut plus l'interdire dans l'Union européenne (règlement européen sur les marchés numériques). Voir [08-obligations-legales.md](08-obligations-legales.md).

## 3. Prix d'un logement, en détail

Rubrique **Tarifs** du logement :

| Champ | Rôle | Exemple |
|---|---|---|
| `prix_nuit` | prix plateforme de base, par nuit (Booking ou Airbnb) | `82` |
| `frais_menage` | par séjour | `30` |
| `voyageurs_inclus` | voyageurs compris dans le prix (vide = capacité maximale) | `2` |
| `supplement_voyageur_nuit` | par voyageur en plus, par nuit | `10` |
| `supplement_weekend` | nuits concernées (`vendredi`, `samedi`) + montant **ou** pourcentage | `montant: 8` |
| `saisons` | prix différent sur une période qui revient chaque année (`MM-JJ`) ou des dates précises (`AAAA-MM-JJ`) | Été `07-01` → `08-31` : `92` |
| `periodes_speciales` | dates précises, **prioritaires** sur les saisons ; prix, durée minimale, ou fermeture | 24 Heures du Mans : `240`, 3 nuits min. |
| `remises` | 7 nuits et plus, 28 nuits et plus, réservation anticipée, dernière minute (en %) | semaine `10`, mois `25` |
| `frais_animal` | par séjour et par animal | `15` |
| `caution` | dépôt de garantie, affiché à titre d'information | `300` |

Pour une saison ou une période spéciale, `au` est la **dernière nuit** comprise. Une période avec `ferme: true` rend les dates non réservables (travaux, usage personnel).

Par défaut, une seule remise s'applique (la plus avantageuse). `remises_cumulables: true` les additionne (plafond 90 %).

Les prix sont arrondis selon l'établissement (`arrondi_prix` : `1` = à l'euro ; `1000` pour les roupies indonésiennes).

### Équivalent en euros des prix en roupies

Pour la Villa Sagara, chaque prix en roupies est suivi de son **équivalent indicatif en euros** : « ≈ 127 € (indicatif) » sous le prix « à partir de », sur les cartes de la liste, dans la barre du téléphone, et dans le devis (total et dépôt de garantie seulement). Une phrase rappelle que **seul le prix en roupies fait foi**. Les montants sont arrondis à l'euro (à la dizaine d'euros au-delà de 1 000 €).

Réglage dans `config/site.yml`, rubrique `equivalent_euros` :

```yaml
equivalent_euros:
  active: true            # false = jamais d'équivalent en euros
  source: bce             # bce = taux de la Banque centrale européenne ; fixe = taux de secours
  taux_secours:
    - devise: IDR
      taux: 20136.83      # roupies pour 1 €
      date: "2026-11-27"
```

- Avec `source: bce`, le site lit le **taux de référence de la BCE** (publié chaque jour ouvré vers 16 h) à chaque publication du site, c'est-à-dire au moins toutes les 4 heures grâce à la synchronisation des calendriers (`synchronisation: republier_toutes_les_heures`). Si la BCE ne répond pas, il prend le **taux de secours** et l'onglet Actions affiche un avertissement : rien à faire si c'est ponctuel.
- Avec `source: fixe`, le taux de secours est toujours utilisé. Un avertissement apparaît s'il date de plus de 3 mois : mettez-le à jour (taux du jour sur le site de la BCE, page « Euro foreign exchange reference rates »).
- Les prix en euros (Le Mans) ne sont jamais convertis.

## 4. Le devis affiché aux voyageurs

Sur chaque page logement, dès que des dates sont choisies, le voyageur voit le détail : nuits, remise, ménage, suppléments, taxe de séjour, total, acompte et solde. Il porte la mention « Devis indicatif et non contractuel » (`tarifs: devis: mention`). C'est vous qui confirmez le prix définitif par écrit.

## 5. Taxe de séjour

Elle se règle dans chaque **établissement** (rubrique **Taxe de séjour**), car elle dépend de la commune :

| Mode | Usage | Calcul |
|---|---|---|
| `aucune` | pas de taxe, ou taxe incluse dans le prix | — |
| `fixe` | meublé **classé** (étoiles) | montant par adulte et par nuit |
| `pourcentage` | meublé **non classé** (France) | % du prix par personne et par nuit, plafonné, × nombre d'adultes |

Réglage de Le 84 et Le 47 : grille de **Le Mans Métropole au 1er janvier 2027** (délibération du 25 juin 2026), logement **non classé** : 5 % du coût de la nuitée par personne, plafonné à 4 €, majoré de 10 % de taxe additionnelle départementale. Les tarifs changent au 1er janvier : vérifiez chaque année sur [taxedesejour.lemansmetropole.fr](https://taxedesejour.lemansmetropole.fr/).

```yaml
taxe_sejour:
  mode: pourcentage
  pourcentage: 5                 # % du prix de la nuit par personne
  plafond_par_adulte_nuit: 4     # plafond, hors part départementale
  taxe_additionnelle_pct: 10     # taxe additionnelle départementale
  age_exoneration: 18            # les mineurs ne paient pas
```

Exemple : nuit à 100 € pour 2 adultes → 50 € par personne × 5 % = 2,50 € par adulte et par nuit (sous le plafond de 4 €), + 10 % → 2,75 € par adulte et par nuit, soit 5,50 € par nuit pour le couple. Le devis applique cette grille à tous les séjours, y compris ceux de décembre 2026 (encore à l'ancienne grille) : ajustez la facture si besoin.

Si un logement obtient un **classement en étoiles**, passez en `mode: fixe` avec le montant de sa catégorie (ex. 3 étoiles : 1,50 € + 10 % → `montant_par_adulte_nuit: 1.5`, `taxe_additionnelle_pct: 10`).

En réservation directe, **c'est vous qui collectez la taxe et la reversez** à la collectivité : voir [08-obligations-legales.md](08-obligations-legales.md). Pour la Villa Sagara, `mode: aucune` : la taxe locale sur l'hébergement (PBJT, 10 %) est comprise dans le prix, et la taxe touristique d'entrée à Bali (150 000 IDR par personne) est payée par le voyageur lui-même sur lovebali.baliprov.go.id.

## 6. Règles de séjour

```yaml
sejour:
  nuits_min: 2
  nuits_max: 28
  jours_arrivee: []        # ex. [samedi] ; vide = tous les jours
  jours_depart: []
  nuits_preparation: 0     # nuits bloquées avant et après chaque séjour
  delai_min_jours: 1       # arrivée au plus tôt demain
  horizon_mois: 18         # réservable 18 mois à l'avance
```

Chaque logement peut remplacer ces valeurs (rubrique **Règles de séjour**), et une période spéciale peut imposer sa propre durée minimale. Le calendrier du site applique ces règles en direct et propose d'autres dates si celles choisies ne conviennent pas.

### Réservation « sur demande »

Réglage `reservation: sur-demande` dans un logement (avec `calendriers: []`) : pas de calendrier en ligne ni de paiement ; le voyageur envoie une demande avec ou sans dates, vous vérifiez et confirmez par écrit. Les règles de séjour (nuits minimum…) et le devis indicatif restent actifs quand il indique des dates. Utilisé pour la Villa Sagara (gestion déléguée, `nuits_min: 2`). Voir [10-ajouter-un-logement.md](10-ajouter-un-logement.md#étape-5--option--réservation-sur-demande-).

## 7. Politique d'annulation

Dans chaque logement, rubrique **Politique d'annulation**, modèle :

- **flexible** : acompte remboursé intégralement jusqu'à 7 jours avant l'arrivée ;
- **moderee** : remboursement intégral jusqu'à 30 jours avant, puis 50 % de l'acompte jusqu'à 14 jours avant ;
- **stricte** : 50 % des sommes versées remboursées jusqu'à 30 jours avant ;
- **personnalisee** : votre propre texte.

Ces textes sont repris dans la page « Conditions de réservation ». Faites-les correspondre à ce que vous appliquez réellement.

## 8. Contact et boutons

```yaml
contact:
  email: "…"               # reçoit les demandes (affiché de façon protégée contre les robots)
  telephone: "+33 6 …"     # format international conseillé
  whatsapp: "+336…"        # vide = pas de bouton WhatsApp
boutons_contact:
  appel: true
  whatsapp: true
  email: true
  barre_mobile: true        # barre fixe en bas de l'écran sur téléphone
  message_whatsapp: "Bonjour, je suis intéressé(e) par {logement} du {arrivee} au {depart} pour {voyageurs}. Est-ce disponible ?"
```

Les mots entre accolades sont remplacés automatiquement par le logement et les dates choisis.

## 9. Avis et arguments

- `avis: active` affiche les avis ; `afficher_note_moyenne` calcule la moyenne **uniquement sur de vrais avis**.
- `pourquoi_reserver_en_direct` : quatre arguments avec une icône (noms d'icônes sur [lucide.dev/icons](https://lucide.dev/icons), ex. `piggy-bank`, `shield-check`).

## 10. Carte et itinéraires

```yaml
carte:
  fournisseur: osm            # OpenStreetMap, sans cookies (conseillé)
  precision: approximative    # cercle d'environ 300 m ; adresse exacte envoyée après confirmation
  boutons_itineraire: true    # Google Maps, Apple Plans, Waze
```

- **`osm` (réglage actuel) : affichage automatique.** La carte OpenStreetMap se charge d'elle-même quand le visiteur arrive à sa hauteur dans la page (rien n'est chargé avant). Aucun cookie, donc aucun consentement à demander. Si le service de cartes ne répond pas, un message s'affiche avec un bouton « Réessayer » et un lien vers OpenStreetMap.
- **`google-au-clic` : affichage au clic.** Google Maps ne se charge que si le visiteur clique (Google dépose des cookies : il faut donc son accord, donné par ce clic).

En mode `approximative`, la carte montre un cercle d'environ 300 m dont le centre est volontairement décalé : l'adresse exacte n'apparaît nulle part sur le site.

Les tuiles OpenStreetMap sont gratuites pour un site comme celui-ci (faible trafic, attribution « © les contributeurs d'OpenStreetMap » affichée). La carte fonctionne de la même façon sur GitHub Pages et sur Cloudflare.

## 11. Statistiques de visite

Par défaut : `fournisseur: aucun`. Les outils respectueux de la vie privée (**Plausible**, **Umami**, **GoatCounter**, **Cloudflare Web Analytics**) ne nécessitent pas de bandeau de cookies. **Google Analytics (GA4)** affiche automatiquement un bandeau de consentement, et rien n'est chargé tant que le visiteur n'a pas accepté.

## 12. Langues

```yaml
langues:
  defaut: fr
  actives: [fr, en]     # fr, en, id
  selecteur: true
```

Voir [02-utilisation-quotidienne.md](02-utilisation-quotidienne.md#traduire-le-site-anglais-indonésien).

## 13. Catalogue des équipements

`config/equipements.yml` liste les équipements possibles (icône, catégorie, traductions FR/EN/ID, filtre de recherche). Dans un logement, cochez les équipements du catalogue ; pour un équipement rare, utilisez **Autres équipements (texte libre)**. Pour ajouter un équipement au catalogue, copiez un bloc existant et adaptez-le (clé en minuscules, sans accents).

## 14. Adresses qui changent (redirections)

`config/redirections.yml` : quand une page change d'adresse ou disparaît, ajoutez une ligne `de` → `vers` pour ne pas perdre les visiteurs venus de Google. Le formulaire de suppression d'un logement le fait pour vous.
