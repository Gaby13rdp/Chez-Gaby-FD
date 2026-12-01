# 02 — Utilisation au quotidien

Trois façons de modifier le site, de la plus simple à la plus directe :

| Méthode | Pour quoi | Où |
|---|---|---|
| **Pages CMS** (conseillé) | textes, prix, équipements, photos, avis, pages | [app.pagescms.org](https://app.pagescms.org) |
| **Formulaires « Actions »** | créer, masquer ou supprimer un logement ; synchroniser les calendriers | onglet **Actions** du dépôt GitHub |
| **github.com** directement | tout, y compris les réglages avancés | crayon ✏️ sur un fichier |

Chaque enregistrement republie le site en 2 à 5 minutes. Si une information est incorrecte (champ obligatoire vide, date mal écrite…), la publication est refusée avec un message en français et **le site en ligne reste inchangé** : rien ne peut « casser » le site affiché.

> Sur github.com, le crayon ✏️ n'apparaît que sur la branche `main`. Si le menu en haut à gauche affiche un code (ex. `92fcf86`) au lieu de `main`, vous regardez une ancienne version du fichier : choisissez **main** dans ce menu (onglet **Branches**), ou repartez de la page d'accueil du dépôt.

---

## Pages CMS : l'interface d'édition

Pages CMS est une interface gratuite (projet open source) qui présente vos fichiers sous forme de formulaires.

### Première connexion (une seule fois)

1. Allez sur [app.pagescms.org](https://app.pagescms.org) › **Sign in with GitHub**.
2. Installez l'application GitHub de Pages CMS quand elle est proposée et autorisez-la **uniquement sur le dépôt du site**.
3. Ouvrez le dépôt (`locations`) et la branche `main`.

### Ce que vous trouvez dans le menu

| Rubrique | Contenu |
|---|---|
| Logements | chaque studio, appartement ou villa : textes, capacité, équipements, prix, règles, calendriers, FAQ |
| Établissements | l'immeuble ou la propriété qui regroupe des logements : adresse, arrivée/départ, taxe de séjour, « à proximité » |
| Destinations | les villes (Le Mans, Bali…) : présentation, points forts, comment venir |
| Avis | les avis de voyageurs (réels uniquement) |
| Page d'accueil, Pages | accueil, à propos, FAQ, contact, pages légales, et les textes des pages « Nos logements » et « Nos destinations » |
| Guides locaux | articles (24 Heures en tramway, week-end au Mans…) : case **Publié** pour afficher ou masquer chacun |
| Anglais · Page d'accueil, Anglais · Logements, Anglais · Établissements, Anglais · Destinations | les textes en anglais (voir « Traduire le site » plus bas) ; les pages et guides en anglais sont dans **Pages** et **Guides locaux** (fichiers qui finissent par `.en.md`) |
| Réglages, Catalogue des équipements, Redirections | fichiers de configuration (mode texte) |
| Photos des logements / établissements / destinations, Images du site | bibliothèques de photos (voir [03-photos.md](03-photos.md)) |

Chaque champ est accompagné d'une aide. Enregistrez avec **Save** : Pages CMS crée la modification dans GitHub et la publication démarre.

---

## Modifier un prix

Dans **Logements** › le logement › rubrique **Tarifs** :

- **Prix par nuit** : saisissez le **prix affiché sur la plateforme** (Booking au Mans, Airbnb pour la villa, en roupies). Le site calcule le prix direct en appliquant la remise directe (15 % par défaut, un seul réglage : `remise_directe_pct` dans `config/site.yml`).
- **Remarque interne** : effacez la mention « À COMPLÉTER : prix provisoire » dès que le prix est le bon (tant qu'elle reste, le passage en mode réel est refusé).
- **Saisons** (ex. Été du `07-01` au `08-31`) : prix par nuit différent sur une période qui revient chaque année. Format des dates : `MM-JJ`.
- **Périodes spéciales** (ex. 24 Heures du Mans) : dates précises `AAAA-MM-JJ`, prix et durée minimale propres, ou logement fermé.
- **Ménage, voyageur supplémentaire, animaux, caution, remises** (semaine, mois, réservation anticipée, dernière minute).

Détail de tous les réglages de prix : [05-reglages-et-tarifs.md](05-reglages-et-tarifs.md).

## Changer une description

**Logements** › le logement › **Description** (zone de texte). Mise en forme : voir l'aide-mémoire Markdown en bas de page.

## Afficher, masquer ou modifier une section

Tout se fait dans Pages CMS, sans toucher au code :

| Élément | Où | Afficher / masquer |
|---|---|---|
| Paragraphe « Nos adresses » sous le texte d'accueil | **Page d'accueil** › champ « Paragraphe Nos adresses » | **Sections affichées** › case « Paragraphe Nos adresses » |
| Autres blocs de l'accueil (destinations, adresses, avis, FAQ…) | **Page d'accueil** | **Sections affichées** |
| Section « Où loger au Mans ? » | **Destinations** › Le Mans › « Section Où loger ? » (titre et texte, liens possibles) | case « Afficher la section » |
| Grand titre (H1) d'une destination | **Destinations** › « Titre affiché en haut de la page » | vide = nom de la destination |
| Titre, chapeau et introduction des pages « Nos logements » et « Nos destinations » | **Pages** › « Nos logements » / « Nos destinations » | introduction vide = pas d'introduction |
| Guides locaux | **Guides locaux** › un guide | case **Publié** ; toute la rubrique : `config/site.yml` › `guides_locaux: active` ; liste en bas des destinations : `sur_les_destinations` |
| Titre et description pour Google | rubrique **Référencement** de chaque logement, adresse, destination, page et guide | vide = texte automatique |
| Site en anglais | **Réglages du site (avancé)** › `langues: actives: [fr, en]` | `[fr]` = français seul (les textes anglais restent prêts) |
| Une page ou un guide en anglais | **Pages** / **Guides locaux** › le fichier `.en.md` | guide : case **Publié** du fichier `.en.md` ; supprimer le fichier `.en.md` = page en français seulement |

Conseils pour les textes et le référencement : [06-referencement-visibilite.md](06-referencement-visibilite.md).

## Ajouter un logement ou une adresse

Deux mémos pas à pas :

- **[10 — Ajouter un logement à une adresse existante](10-ajouter-un-logement.md)** (ex. un 2e studio au 47) ;
- **[11 — Ajouter une nouvelle adresse et ses logements](11-ajouter-une-adresse.md)** (ex. le 37, le 13 Rue de la Paille).

En résumé : copier un dossier modèle (ou utiliser le formulaire **Actions › Créer un logement**), remplir les champs, ajouter les photos (ou leurs lignes dans `config/photos-a-importer.yml` puis **Actions › Importer les photos**). Menus, accueil, destinations et listes se mettent à jour tout seuls. Un logement sans photo reste masqué jusqu'à l'arrivée de sa photo `01`.

**Seule exception : les calendriers.** Un nouveau logement demande ses 3 lignes dans `.github/workflows/sync-calendriers.yml`, puis un secret GitHub et une ligne dans sa fiche pour chaque plateforme réelle (mémo 10, étape 4). Le formulaire **Créer un logement** donne ces 3 lignes dans son résumé : un workflow ne peut pas les ajouter lui-même.

Règle de nommage : nom interne (jamais affiché) = adresse – numéro de porte (ou nom) – type, ex. « Le 84 – 7 – Studio » ; dossier du logement tiré du nom interne (`le-84-7-studio`, `le-47-sagebien-studio`) ; nom affiché sans numéro de porte (« Le 84 – Studio »). Détails : mémo 10.

### Réservation directe ou « sur demande »

Chaque logement a un réglage `reservation` :

- `directe` (par défaut) : calendrier des disponibilités synchronisé avec Booking et Airbnb ;
- `sur-demande` : pas de calendrier en ligne. Le bouton **« Demander les disponibilités »** permet d'écrire avec ou sans dates ; vous vérifiez puis confirmez. C'est le cas de la Villa Sagara (gestion déléguée). Mettez aussi `calendriers: []`.

## Masquer ou supprimer un logement

- **Masquer** (réversible) : décochez **Publié** dans Pages CMS. Le logement disparaît du site mais toutes ses données sont conservées.
- **Par le formulaire** : **Actions › Archiver ou supprimer un logement › Run workflow** :
  - dossier du logement (ex. `le-84-7-studio`) ;
  - action **masquer** (réversible) ou **supprimer** (définitif : fiche, photos et avis associés retirés du site) ;
  - pour supprimer, tapez **SUPPRIMER** en majuscules dans la case de confirmation (sécurité contre les erreurs) ;
  - option **rediriger** : l'ancienne adresse renvoie vers l'établissement ou la destination, pour ne pas perdre les visiteurs venant de Google.

Même une suppression reste récupérable dans l'historique GitHub (voir [09-depannage.md](09-depannage.md#revenir-en-arrière)). Après une suppression, retirez à la main les 3 lignes du logement dans `.github/workflows/sync-calendriers.yml` (le résumé du formulaire les cite), ses secrets de calendrier et son agenda Google « direct ».

## Synchroniser les calendriers maintenant

La synchronisation est automatique toutes les 30 minutes. Pour la forcer (par exemple juste après une réservation) : **Actions › Synchroniser les calendriers › Run workflow › Run workflow**. Le résumé de l'exécution montre l'état de chaque calendrier.

Si l'exécution affiche **« Action required »** (triangle jaune) au lieu de démarrer, voir [09-depannage.md](09-depannage.md), rubrique « Calendriers ».

## Ajouter un avis

**Avis › Add an entry**. Règles impératives :

- recopiez uniquement de **vrais avis** (Airbnb, Booking, Google, e-mails de voyageurs), avec le prénom ou l'initiale seulement ;
- indiquez la source et la date ;
- **n'inventez jamais d'avis** et ne modifiez pas leur sens : c'est une pratique commerciale trompeuse, sanctionnée.

La note moyenne est **désactivée** (`avis: afficher_note_moyenne: false` dans `config/site.yml`) : les avis publiés ne sont qu'une sélection, et leur moyenne serait plus flatteuse que la note réelle sur Booking. Les avis eux-mêmes restent affichés, points positifs et négatifs compris.

## Traduire le site (anglais)

Le site est publié en **français et en anglais** depuis le 2 décembre 2026 : chaque page a sa version anglaise sous `/en/` (ex. `/en/rentals/le-mans/le-84/`), un lien **English** / **Français** en haut de chaque page mène directement à la même page dans l'autre langue, et Google reçoit les indications nécessaires (balises `hreflang`, plan du site).

### Activer ou désactiver l'anglais

**Réglages du site (avancé)** › rubrique `langues` :

- `actives: [fr, en]` : français et anglais (réglage actuel) ;
- `actives: [fr]` : français seul. Les textes anglais restent dans le dépôt, prêts à être republiés.

### Où sont les textes en anglais

Une traduction est un fichier à côté du fichier français, avec `.en` avant `.md` : `index.en.md` à côté de `index.md`, `faq.en.md` à côté de `faq.md`. Il ne contient **que les textes** ; tout le reste (prix, photos, équipements, capacité, calendriers, cases à cocher) vient de la version française et n'existe qu'une fois.

| Contenu | Où le modifier dans Pages CMS |
|---|---|
| Page d'accueil (titre, sous-titre, paragraphe « Nos adresses », FAQ courte, texte d'introduction) | **Anglais · Page d'accueil** |
| Logements (nom, résumé, étiquettes, pièces des lits, autres équipements, règles, FAQ, description) | **Anglais · Logements** › le logement |
| Établissements (arrivée, stationnement, transports, taxe de séjour, « à proximité », FAQ, description) | **Anglais · Établissements** |
| Destinations (titre, points forts, comment venir, « Where to stay », FAQ, présentation) | **Anglais · Destinations** |
| À propos, FAQ, Contact, pages légales, textes des pages « Our rentals » et « Our destinations » | **Pages** › fichier en `.en.md` (le titre est en anglais) |
| Guides | **Guides locaux** › fichier en `.en.md` |
| Slogan, « Pourquoi réserver en direct ? », mention du devis, message WhatsApp, délai de réponse, langues parlées, description pour Google… | **Réglages du site (avancé)**, tout en bas : rubrique `traductions` › `en` |
| Légendes des photos | fichier `photos.en.yml` du dossier `photos/` (voir [03-photos.md](03-photos.md)) |

Règles à connaître :

- **Listes** (étiquettes, pièces des lits, « à proximité », points forts, arguments) : **même ordre** qu'en français. Exemple : la 2ᵉ ligne « à proximité » en anglais traduit la 2ᵉ ligne française.
- **Liens** dans les textes anglais : adresses en anglais, qui commencent par `/en/` (`/en/rentals/le-mans/le-84/`, `/en/guides/…`). Les adresses de chaque page anglaise s'affichent dans la barre d'adresse du navigateur.
- **Afficher ou masquer** une section (ex. « Où loger au Mans ? », paragraphe « Nos adresses ») : la case reste dans la fiche **française** et vaut pour les deux langues.
- **Quand vous modifiez un texte français, modifiez aussi sa traduction** (sinon la version anglaise garde l'ancien texte). Un logement ajouté sans traduction s'affiche en anglais avec son texte français et la mention « This content has not been translated yet ».
- **Nouvelle traduction** (nouveau logement, nouvelle page, nouveau guide) : sur github.com, ouvrez le dossier concerné › **Add file** › **Create new file**, nommez-le comme le fichier français avec `.en` avant `.md` (`index.en.md`, `mon-guide.en.md`), copiez-y le haut d'une traduction existante et adaptez-le. Ne créez pas de logement depuis les rubriques « Anglais · … » : le fichier serait rangé dans un nouveau dossier, que le site ignore (un avertissement l'indique).
- **Pages légales** : leur version anglaise indique que la version française fait foi. Comme en français, les mentions « À COMPLÉTER » bloquent le passage en mode réel (`production: true`) tant qu'elles restent dans le fichier français **ou** anglais.
- Les menus, boutons, formulaires et messages automatiques sont déjà traduits.

## Recevoir les demandes par e-mail

> **Chez Gaby : en place depuis le 1er décembre 2026.** Formulaire Web3Forms « chezgaby » (site `chezgaby.fr`), destinataire **contact@chezgaby.fr**. Les demandes arrivent dans Gmail grâce au renvoi Cloudflare ([12-cloudflare-et-domaine.md](12-cloudflare-et-domaine.md), partie D). Pour changer la boîte qui reçoit les demandes, modifiez seulement ce renvoi (docs/12, étape D3) : rien à changer sur Web3Forms ni sur le site.

Le formulaire « Envoyer la demande » transmet les demandes à votre boîte e-mail via un service gratuit.

### Mettre en place Web3Forms (conseillé, gratuit, 250 demandes par mois)

1. Allez sur [web3forms.com](https://web3forms.com) et créez votre compte (ou connectez-vous) avec l'adresse qui doit recevoir les demandes : de préférence **contact@chezgaby.fr**, à condition que le renvoi vers Gmail fonctionne déjà (docs/12, test D2).
2. Écran **Create Your First Form** :
   - **Form Name** : un nom pour vous repérer, par exemple `chezgaby` ;
   - **Website URL** : `chezgaby.fr`, sans `/contact`, car le formulaire figure sur chaque fiche logement ;
   - **Create Form**.
3. Copiez la clé d'accès (**Access Key**) affichée. Elle est publique et sans risque : c'est un simple alias de votre adresse, qui n'apparaît jamais sur le site.
4. Dans les réglages du formulaire (tableau de bord [app.web3forms.com](https://app.web3forms.com)), vérifiez que le destinataire est bien l'adresse voulue.
5. Dans `config/site.yml` :

   ```yaml
   formulaire:
     prestataire: web3forms
     web3forms_cle: "la-clé"
   ```

   Enregistrez, puis attendez la coche verte de **Actions › Publier le site**.

### Tester

1. Sur le site, ouvrez une fiche logement, choisissez des dates et envoyez une demande en indiquant une autre adresse que la vôtre. La demande part directement, sans ouvrir de messagerie, et un message de confirmation s'affiche.
2. La demande arrive en moins d'une minute. La première fois, regardez dans les spams. L'objet est court et en français, quelle que soit la langue de la page : « Demande – Le 47 – 18 au 20 déc. » (« dates à préciser » pour la villa sans dates, « Message – Prénom Nom » pour la page Contact ; « – en anglais » à la fin si le voyageur écrit depuis la version anglaise). L'e-mail donne chaque information une seule fois, en français : Logement, Dates (avec le nombre de nuits), Voyageurs, Prix indicatif (total, hébergement, taxe de séjour, dépôt de garantie, équivalent en euros pour la villa), Nom, email, Téléphone, Heure d'arrivée, Message, et « Langue du voyageur » s'il n'écrit pas depuis la page française. Seule la phrase d'introduction ajoutée par Web3Forms reste en anglais.
3. Cliquez **Répondre** : le destinataire proposé doit être l'adresse du voyageur.
4. Pour que les demandes n'aillent plus dans les spams, dans Gmail : ouvrez une demande › **⋮** › **Filtrer les messages similaires** › **Créer un filtre** › cochez **Ne jamais envoyer dans le spam**.

### Bon à savoir

- **Deux réglages distincts** dans `config/site.yml` :
  - `contact: email` : l'adresse **affichée**. Le bouton « E-mail » ouvre la messagerie du visiteur avec cette adresse ; c'est normal, c'est un autre moyen de contact que le formulaire.
  - `web3forms_cle` : l'adresse qui **reçoit** les demandes du formulaire.
- **Changer l'adresse de réception** : avec contact@chezgaby.fr, modifiez le renvoi Cloudflare (docs/12, D3). Pour passer à une autre adresse : réglages du formulaire dans le tableau de bord Web3Forms, ou plus simplement une nouvelle clé créée avec la nouvelle adresse, à coller dans `web3forms_cle`.
- Le devis de l'e-mail reprend les prix et la taxe de séjour calculés par le site ([05-reglages-et-tarifs.md](05-reglages-et-tarifs.md)). Vous confirmez toujours le prix définitif par écrit.
- **Autres prestataires possibles** (`prestataire:` et identifiant correspondant) :
  - Formspree, dont l'offre gratuite est plus limitée ;
  - Getform, devenu Forminit : le réglage `getform` est à revérifier avant usage ;
  - votre service Cloudflare (docs/07, avec anti-robot Turnstile et notifications Telegram).
- Sans clé, le site ouvre la messagerie du visiteur (mode de secours).

Les voyageurs peuvent aussi vous joindre par **téléphone** ou **WhatsApp** (message prérempli avec le logement, les dates et le nombre de voyageurs) : réglages dans `boutons_contact`.

Le formulaire contient un champ piège invisible contre les robots. Une demande **n'engage personne** : vous confirmez par écrit la disponibilité et le prix.

## Bandeau d'annonce et mode maintenance

Dans `config/site.yml` :

- `annonce: active: true` et le texte : bandeau en haut de toutes les pages (promotion, fermeture…).
- `maintenance: active: true` : tout le site est remplacé par une page d'attente avec vos coordonnées.

## Page « infos voyageurs »

`infos_voyageurs: active: true` publie une page non référencée (`/infos-voyageurs/`) à transmettre aux voyageurs (accès, Wi-Fi, règlement). **Cette page n'est pas protégée** : toute personne qui a le lien peut la lire. N'y mettez **jamais** de code d'accès, de code de boîte à clés ou d'alarme : envoyez-les par message, la veille de l'arrivée.

---

## Aide-mémoire Markdown (mise en forme des textes)

| Vous écrivez | Résultat |
|---|---|
| `**texte important**` | **texte important** |
| `*italique*` | *italique* |
| `## Titre de partie` | un intertitre |
| `- élément` (une ligne par élément) | une liste à puces |
| `1. étape` | une liste numérotée |
| `[texte du lien](https://exemple.fr)` | un lien |
| une ligne vide | un nouveau paragraphe |

Règles utiles :

- Laissez **une ligne vide** entre deux paragraphes.
- Les titres (`##`) se placent seuls sur leur ligne, avec un espace après les dièses. Peu importe `##` ou `###` : le site ajuste lui-même la hiérarchie des titres.
- Les images ne se mettent pas dans le texte : elles passent par le dossier `photos` (voir [03-photos.md](03-photos.md)).
- Le code HTML n'est pas interprété (sécurité).

## Le fichier d'un logement, en bref

Dans `content/logements/le-84-7-studio/` :

```
index.md              la fiche (en haut, entre les lignes ---, les réglages ; en dessous, la description)
index.en.md           les textes en anglais (Pages CMS › Anglais · Logements)
photos/               les photos (01 = photo de couverture)
photos/photos.yml     les légendes des photos (conseillé)
photos/photos.en.yml  les légendes en anglais
```

Le modèle entièrement commenté se trouve dans `content/_modeles/logement/index.md`.

Règles d'écriture des réglages (partie entre les `---`) : gardez les espaces en début de ligne (ils indiquent l'imbrication), mettez les textes entre guillemets s'ils contiennent un deux-points, `true` = oui, `false` = non.
