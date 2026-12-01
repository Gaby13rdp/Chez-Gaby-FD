# 04 — Calendriers : Airbnb, Booking.com, Google Agenda

Objectif : que le calendrier du site, celui d'Airbnb et celui de Booking.com montrent **les mêmes dates occupées**, pour éviter les doubles réservations.

## Où en est Chez Gaby (1er décembre 2026)

Tout est relié. Il reste une seule action, après la remise en ligne du dépôt : voir [Après le renommage du 1er décembre 2026](#après-le-renommage-du-1er-décembre-2026).

| Élément | État |
|---|---|
| 7 agendas Google « direct » (un par logement, tous dans un seul compte Google) | ✅ créés et testés |
| Booking : connexion « Google direct gd13rdp » sur chaque hébergement (portes 1, 3, 5, 7 et 8 du 84, Le 47) | ✅ validée |
| Booking : connexions « AIRBNB APPT 1 », « AIRBNB APPT 3 », « AIRBNB APPT 7 » et « AIRBNB 47 » | ✅ validées |
| Airbnb (portes 1, 3, 7 du 84, Le 47, Le 37 Gare) : import de l'agenda Google « Google direct gd13rdp » et, pour les logements aussi sur Booking, du calendrier Booking | ✅ |
| Google Agenda : abonnements en lecture seule aux exports Booking et Airbnb, nommés « … (lecture) » | ✅ |
| 18 secrets GitHub sous les nouveaux noms ([étape 2](#étape-2--ranger-chaque-lien-dans-un-secret-github)) | ✅ créés |
| Workflow de synchronisation : 21 lignes, 3 par logement ([étape 3](#étape-3--la-liste-du-workflow-3-lignes-par-logement)) | ✅ à jour |
| Fiches des logements : plateformes réelles + « Réservations directes » ([étape 4](#étape-4--déclarer-les-calendriers-dans-la-fiche-du-logement)) | ✅ à jour |
| Suppression des 7 anciens secrets `ICAL_LE_…_DIRECT` | ⏳ après la première synchronisation réussie sous les nouveaux noms |

## Comment ça marche

Chaque plateforme fournit un **lien iCal** (adresse se terminant souvent par `.ics`) qui donne la liste des dates réservées. Toutes les 30 minutes, GitHub lit ces liens et met à jour les disponibilités du site.

```
   Airbnb ──────┐
   Booking.com ─┼──► lecture toutes les 30 min ──► calendrier du site
   Google Agenda┘    (dates bloquées uniquement)
   « direct »
```

- Seules les **dates** sont publiées : jamais de nom de voyageur, de description ni de numéro de réservation.
- Les liens iCal sont **secrets** : quiconque les possède voit vos réservations. Ils ne sont **jamais** écrits dans les fichiers du site. Ils sont rangés dans les **secrets GitHub**, illisibles par quiconque, même par vous après enregistrement. Si un lien était collé par erreur dans un fichier, la publication est bloquée avec un message d'alerte.
- Chaque secret doit aussi être **listé dans le workflow de synchronisation** (étape 3) : c'est une exigence de GitHub.

## L'organisation des calendriers de Chez Gaby

Trois sources par logement, chacune lue par le site et importée par les autres :

```
 Agenda Google « direct » (un par logement)
   ├──► Booking.com : connexion « Google direct gd13rdp » (import)
   ├──► Airbnb      : calendrier importé « Google direct gd13rdp »
   └──► site        : secret …_DIRECT

 Booking.com (lien d'export de la connexion « Google direct gd13rdp »)
   ├──► site        : secret …_BOOKING
   ├──► Airbnb      : calendrier Booking importé (logements présents sur les deux)
   └──► Google      : abonnement « … (lecture) », pour voir seulement

 Airbnb (lien d'export de l'annonce)
   ├──► site        : secret …_AIRBNB
   ├──► Booking.com : connexions « AIRBNB APPT 1 », « AIRBNB APPT 3 », « AIRBNB APPT 7 », « AIRBNB 47 »
   └──► Google      : abonnement « … (lecture) », pour voir seulement
```

| Logement (nom interne) | Dossier | Booking | Airbnb | Agenda Google « direct » |
|---|---|---|---|---|
| Le 84 – 1 – Studio standard | `le-84-1-studio-standard` | ✅ | ✅ (« AIRBNB APPT 1 » sur Booking) | ✅ |
| Le 84 – 3 – Appartement 1 chambre | `le-84-3-appartement-1-chambre` | ✅ | ✅ (« AIRBNB APPT 3 » sur Booking) | ✅ |
| Le 84 – 5 – Grand appartement | `le-84-5-grand-appartement` | ✅ | — | ✅ |
| Le 84 – 7 – Studio | `le-84-7-studio` | ✅ | ✅ (« AIRBNB APPT 7 » sur Booking) | ✅ |
| Le 84 – 8 – Studio canapé-lit | `le-84-8-studio-canape-lit` | ✅ | — | ✅ |
| Le 47 – Sagebien | `le-47-sagebien-studio` | ✅ | ✅ (« AIRBNB 47 » sur Booking) | ✅ |
| Le 37 Gare – Sable d'or | `le-37-gare-sable-d-or-appartement` | — | ✅ | ✅ |
| Villa Sagara | `villa-sagara-2-chambres` | réservation sur demande : aucun calendrier | | |

Le nom interne (champ `nom_interne` de la fiche) n'est jamais affiché sur le site : il sert à se repérer dans les fichiers, dans Pages CMS et ici. Le dossier et les noms des secrets en découlent.

**Règles à retenir :**

- **Ne supprimez jamais la connexion Booking « Google direct gd13rdp ».** Son lien d'export est celui que lit le site (secrets `…_BOOKING`) et celui des abonnements Google en lecture. La supprimer couperait ces deux lectures.
- Sur Booking, **chaque connexion associe un import et un export** : une connexion d'export seule ne peut pas être finalisée.
- Les abonnements Google « (lecture) » ne servent qu'à voir les réservations des plateformes dans Google Agenda. Leurs liens ne sont importés nulle part : ni sur Booking, ni sur Airbnb, ni dans le site.
- Les connexions de Booking, les imports d'Airbnb et les abonnements Google ne dépendent pas des noms techniques du site (dossiers, secrets) : renommer un dossier ne demande **rien** sur les plateformes.

## Le calendrier « maître » des réservations directes (Google Agenda)

Pour les réservations obtenues en direct (site, téléphone, habitués), tenez **un agenda Google par logement**, tous dans **un seul compte Google** : un compte peut contenir autant d'agendas que nécessaire. Vous y notez chaque réservation directe. Chaque agenda est lu par le site, **et importé par Airbnb et Booking**, qui bloquent alors ces dates automatiquement.

Pourquoi pas un seul agenda pour tout : chaque lien iCal est importé dans **une** annonce et lu pour **un** logement. Avec un agenda commun, une réservation au 47 bloquerait aussi tous les autres logements, sur toutes les plateformes.

La Villa Sagara n'a pas d'agenda : elle est en réservation « sur demande ».

### Créer un agenda (une fois par logement)

Sur ordinateur, sur [calendar.google.com](https://calendar.google.com). Les libellés de l'interface anglaise sont indiqués entre parenthèses.

1. À gauche, **+** à côté de « Autres agendas » (*Other calendars*) › **Créer un agenda** (*Create new calendar*).
2. Nom : par exemple « Le 84 – 2 – direct ». Laissez le fuseau horaire sur Paris › **Créer l'agenda** (*Create calendar*). L'agenda apparaît sous « Mes agendas » (*My calendars*).
3. Pour copier son lien : roue dentée ⚙️ › **Paramètres** (*Settings*) › dans la colonne de gauche, cliquez l'agenda › rubrique **Intégrer l'agenda** (*Integrate calendar*) › **Adresse secrète au format iCal** (*Secret address in iCal format*) › icône de copie. N'utilisez pas l'« adresse publique ».

Le lien reste disponible à cet endroit : inutile de le noter ailleurs. Un secret GitHub, lui, ne se relit plus.

### Bonnes pratiques

- Donnez une couleur différente à chaque agenda. Dans l'application Google Agenda, ils s'affichent ensemble : vous avez une vue d'ensemble de vos réservations directes.
- En créant un événement, vérifiez l'agenda choisi dans le menu déroulant : un événement placé dans le mauvais agenda bloquerait le mauvais logement. Les agendas « … (lecture) » ne peuvent pas recevoir d'événement : ce sont des abonnements.
- N'utilisez jamais l'agenda principal du compte (celui qui porte votre nom) : vos rendez-vous personnels bloqueraient le logement.
- Les agendas intégrés « Anniversaires » (*Birthdays*) et « Tâches » (*Tasks*) ne peuvent pas être supprimés : décochez-les pour les masquer. Ils n'ont aucun effet sur le site.
- Pour qu'un proche note aussi des réservations : **Paramètres et partage** (*Settings and sharing*) › **Partager avec des personnes** (*Share with specific people*) › autorisation **Apporter des modifications aux événements** (*Make changes to events*).

### Noter une réservation directe

Créez un événement **« Toute la journée »** du **jour d'arrivée** jusqu'à la **veille du départ**.
Exemple : arrivée le 12 novembre, départ le 15 → événement du 12 au **14** novembre (nuits du 12, 13 et 14).

Titre libre (« Réservé »). Ne mettez pas d'informations personnelles sur le voyageur : l'export iCal de Google peut en transmettre le titre aux plateformes.

> Avec le paiement en ligne (niveau 2, [07-paiement-option.md](07-paiement-option.md)), le site ajoute lui-même l'événement dans cet agenda dès que l'acompte est payé.

---

## Étape 1 — Récupérer les liens iCal

### Airbnb (export)

Sur ordinateur : **Calendrier** › choisissez l'annonce › **Disponibilités** › rubrique **Associer des calendriers** › **Exporter le calendrier Airbnb** (*Airbnb calendar export*) › **copiez le lien**.

### Booking.com (export)

Extranet › **Tarifs et disponibilités** › **Calendrier** (ou *Calendrier et tarifs*) › **Synchroniser les calendriers** › **Ajouter une connexion de calendrier**.

Chaque connexion **associe un import et un export** : vous collez le lien d'un autre calendrier (import), et Booking propose son propre lien (export). Une connexion d'export seule ne peut pas être finalisée. Chez Gaby, le lien d'export lu par le site est celui de la connexion **« Google direct gd13rdp »**, qui importe l'agenda Google du logement.

La synchronisation par iCal n'est proposée par Booking.com que pour certains types d'hébergements (logement entier, une unité par type). Elle n'est pas disponible si un gestionnaire de canaux (channel manager) est déjà connecté. Si l'option n'apparaît pas, voir « Passer à un channel manager » plus bas.

### Google Agenda (export)

Voir ci-dessus : **Adresse secrète au format iCal** (*Secret address in iCal format*).

## Étape 2 — Ranger chaque lien dans un secret GitHub

1. Dans le dépôt GitHub : **Settings › Secrets and variables › Actions › New repository secret**.
2. **Name** : `ICAL_` + dossier du logement en MAJUSCULES (tirets remplacés par `_`) + la source : `_BOOKING`, `_AIRBNB` ou `_DIRECT` (agenda Google). Majuscules, chiffres et `_` uniquement.
3. **Secret** : collez le lien iCal. **Add secret**.

Chaque logement a **3 noms de secrets possibles** ; seuls ceux des plateformes réelles sont créés. Les secrets de Chez Gaby :

| Logement (dossier) | Source | Nom du secret | État au 1er décembre 2026 |
|---|---|---|---|
| le-84-1-studio-standard | Booking | `ICAL_LE_84_1_STUDIO_STANDARD_BOOKING` | ✅ créé |
| le-84-1-studio-standard | Airbnb | `ICAL_LE_84_1_STUDIO_STANDARD_AIRBNB` | ✅ créé |
| le-84-1-studio-standard | Google direct | `ICAL_LE_84_1_STUDIO_STANDARD_DIRECT` | ✅ créé |
| le-84-3-appartement-1-chambre | Booking | `ICAL_LE_84_3_APPARTEMENT_1_CHAMBRE_BOOKING` | ✅ créé |
| le-84-3-appartement-1-chambre | Airbnb | `ICAL_LE_84_3_APPARTEMENT_1_CHAMBRE_AIRBNB` | ✅ créé |
| le-84-3-appartement-1-chambre | Google direct | `ICAL_LE_84_3_APPARTEMENT_1_CHAMBRE_DIRECT` | ✅ créé |
| le-84-5-grand-appartement | Booking | `ICAL_LE_84_5_GRAND_APPARTEMENT_BOOKING` | ✅ créé |
| le-84-5-grand-appartement | Airbnb | `ICAL_LE_84_5_GRAND_APPARTEMENT_AIRBNB` | — pas d'annonce Airbnb |
| le-84-5-grand-appartement | Google direct | `ICAL_LE_84_5_GRAND_APPARTEMENT_DIRECT` | ✅ créé |
| le-84-7-studio | Booking | `ICAL_LE_84_7_STUDIO_BOOKING` | ✅ créé |
| le-84-7-studio | Airbnb | `ICAL_LE_84_7_STUDIO_AIRBNB` | ✅ créé |
| le-84-7-studio | Google direct | `ICAL_LE_84_7_STUDIO_DIRECT` | ✅ créé |
| le-84-8-studio-canape-lit | Booking | `ICAL_LE_84_8_STUDIO_CANAPE_LIT_BOOKING` | ✅ créé |
| le-84-8-studio-canape-lit | Airbnb | `ICAL_LE_84_8_STUDIO_CANAPE_LIT_AIRBNB` | — pas d'annonce Airbnb |
| le-84-8-studio-canape-lit | Google direct | `ICAL_LE_84_8_STUDIO_CANAPE_LIT_DIRECT` | ✅ créé |
| le-47-sagebien-studio | Booking | `ICAL_LE_47_SAGEBIEN_STUDIO_BOOKING` | ✅ créé |
| le-47-sagebien-studio | Airbnb | `ICAL_LE_47_SAGEBIEN_STUDIO_AIRBNB` | ✅ créé |
| le-47-sagebien-studio | Google direct | `ICAL_LE_47_SAGEBIEN_STUDIO_DIRECT` | ✅ créé |
| le-37-gare-sable-d-or-appartement | Booking | `ICAL_LE_37_GARE_SABLE_D_OR_APPARTEMENT_BOOKING` | — pas d'annonce Booking |
| le-37-gare-sable-d-or-appartement | Airbnb | `ICAL_LE_37_GARE_SABLE_D_OR_APPARTEMENT_AIRBNB` | ✅ créé |
| le-37-gare-sable-d-or-appartement | Google direct | `ICAL_LE_37_GARE_SABLE_D_OR_APPARTEMENT_DIRECT` | ✅ créé |
| villa-sagara-2-chambres | — | aucun (réservation sur demande) | — |

Soit **18 secrets créés**. Les 3 secrets « pas d'annonce » sont déjà prévus dans le workflow : le jour où l'annonce existe, il suffit de créer le secret et d'ajouter la plateforme dans la fiche (étape 4).

Une fois enregistré, un secret ne peut plus être lu, seulement remplacé (**Update**) ou supprimé. La liste des secrets n'affiche que leurs noms. GitHub accepte jusqu'à 100 secrets par dépôt, assez pour une trentaine de logements à trois calendriers.

## Étape 3 — La liste du workflow (3 lignes par logement)

Depuis l'été 2026, GitHub bloque les workflows des dépôts publics qui transmettent tous les secrets d'un coup. L'exécution reste alors en « Action required » avec le message *This workflow file may be malicious*. Le workflow `.github/workflows/sync-calendriers.yml` liste donc **chaque secret de calendrier un par un**, dans l'étape « Préparer les liens des calendriers ».

**La règle : chaque logement y a ses 3 lignes** (`…_BOOKING`, `…_AIRBNB`, `…_DIRECT`), même pour un secret pas encore créé, qui est alors simplement ignoré. Les 21 lignes des 7 logements de Chez Gaby y figurent.

- **Mettre un logement existant sur une nouvelle plateforme** : rien à changer dans le workflow. Créez le secret (étape 2) et ajoutez la plateforme dans la fiche (étape 4).
- **Nouveau logement** : ajoutez ses 3 lignes (github.com › `.github` › `workflows` › `sync-calendriers.yml` › crayon ✏️, sur la branche `main` › sous les autres lignes `ICAL_…` › **Commit changes**), puis secret + ligne de fiche pour chaque plateforme réelle. Le formulaire **Créer un logement** donne ces 3 lignes dans le résumé de son exécution : il ne peut pas les ajouter lui-même, car un workflow ne peut pas modifier un fichier de workflow.
- **Logement supprimé** : retirez ses 3 lignes et ses secrets (le formulaire **Archiver ou supprimer un logement** le rappelle).

Modèle (même nom à gauche et à droite, 10 espaces au début, aligné exactement sous les autres lignes) :

```yaml
          # Le 84 – 2 – Studio (le-84-2-studio)
          ICAL_LE_84_2_STUDIO_BOOKING: ${{ secrets.ICAL_LE_84_2_STUDIO_BOOKING }}
          ICAL_LE_84_2_STUDIO_AIRBNB: ${{ secrets.ICAL_LE_84_2_STUDIO_AIRBNB }}
          ICAL_LE_84_2_STUDIO_DIRECT: ${{ secrets.ICAL_LE_84_2_STUDIO_DIRECT }}
```

Sans ces lignes, le résumé de synchronisation affiche « secret … absent » alors que le secret existe. La publication du site le signale aussi : un avertissement « ligne(s) à ajouter dans .github/workflows/sync-calendriers.yml » cite les noms manquants.

## Étape 4 — Déclarer les calendriers dans la fiche du logement

Dans Pages CMS (**Logements** › le logement › **Calendriers**) ou dans `index.md` :

```yaml
calendriers:
  - nom: Booking.com
    type: booking
  - nom: Airbnb
    type: airbnb
  - nom: Réservations directes
    type: direct
```

Types possibles : `airbnb`, `booking`, `google-agenda`, `direct`, `channel-manager`, `autre`. Seul le **nom** du secret peut apparaître ici (ligne `secret:`), jamais le lien. Si vous omettez la ligne `secret`, le nom est calculé automatiquement selon le modèle de l'étape 2 (`ICAL_` + dossier + type).

**Les fiches ne déclarent que les plateformes réelles, plus « Réservations directes ».** Chez Gaby : Booking + Airbnb pour les portes 1, 3 et 7 du 84 et pour Le 47 ; Booking seul pour les portes 5 et 8 ; Airbnb seul pour Le 37 Gare ; « Réservations directes » partout. Un calendrier déclaré « au cas où » afficherait « secret absent » en permanence et masquerait une vraie erreur de nom. Un logement en `reservation: sur-demande` (Villa Sagara) n'a pas de calendrier : ses éventuelles lignes de calendrier sont ignorées.

## Étape 5 — Lancer et vérifier la synchronisation

1. **Actions › Synchroniser les calendriers › Run workflow**.
2. Dans l'exécution, l'étape **Lire les calendriers** › **Préparer les liens des calendriers** indique le nombre de liens trouvés. Chez Gaby : « **18** lien(s) de calendrier enregistré(s) dans les secrets ».
3. Le résumé en bas de page commence par « N calendrier(s) interrogé(s), N erreur(s) », suivi d'un tableau **Logement / État / Plages bloquées / Détail** :
   - « ok » : le logement est synchronisé ;
   - « ignoré (secret … absent) » : ce secret n'est pas encore créé, son nom est mal orthographié, ou il manque dans la liste du workflow (étape 3) ;
   - les autres problèmes (« lien expiré », « le calendrier n'existe plus »…) sont expliqués dans [09-depannage.md](09-depannage.md#calendriers).
4. Sur la page du logement, les dates occupées apparaissent grisées.

Ensuite, tout est automatique. Le site affiche « Disponibilités à confirmer » si aucune synchronisation n'a réussi depuis 6 heures (réglage `fraicheur_max_heures`) : le voyageur peut toujours envoyer une demande.

### Tester la chaîne (5 minutes)

1. Dans un agenda « direct », créez un événement « toute la journée », par exemple du 12 au 13 janvier.
2. Relancez la synchronisation : la ligne du logement indique **1** plage bloquée.
3. Après la republication (2 à 5 minutes), ces dates sont grisées sur la fiche du logement.
4. Supprimez l'événement et relancez la synchronisation.

Google met parfois quelques minutes à mettre à jour le lien iCal : si rien n'apparaît, réessayez un quart d'heure plus tard.

## Étape 6 — Relier les plateformes entre elles (nouveau logement)

Le site ne transmet rien aux plateformes : il **lit** seulement. Pour qu'un nouveau logement suive l'organisation ci-dessus :

1. **Google Agenda** : créez son agenda « direct » et copiez son adresse secrète iCal (voir plus haut).
2. **Booking** (s'il y est) : **Ajouter une connexion de calendrier**, nommée « Google direct gd13rdp », qui importe l'agenda Google. Copiez le lien d'export de cette connexion : il va dans le secret `…_BOOKING`.
3. **Airbnb** (s'il y est) : **Disponibilités › Associer des calendriers › Importer un calendrier** : l'agenda Google (« Google direct gd13rdp ») et, si le logement est aussi sur Booking, le calendrier Booking. **Exporter le calendrier** : ce lien va dans le secret `…_AIRBNB`.
4. **Booking**, si le logement est sur les deux plateformes : une connexion « AIRBNB … » qui importe l'export Airbnb.
5. **Google Agenda**, facultatif : pour voir les réservations des plateformes, **Autres agendas › + › À partir de l'URL** (*From URL*) avec l'export Booking ou Airbnb, nommé « … (lecture) ». Ces abonnements ne sont importés nulle part.
6. **GitHub** : les secrets (étape 2), les 3 lignes du workflow (étape 3), les calendriers dans la fiche (étape 4), puis la vérification (étape 5).

## Après le renommage du 1er décembre 2026

Les dossiers des 7 logements du Mans ont reçu leur numéro de porte ou leur nom (`le-84-studio` → `le-84-7-studio`, `le-47-studio` → `le-47-sagebien-studio`…), donc les noms des secrets aussi. Les 18 secrets existent déjà sous les nouveaux noms ; les 7 anciens secrets `…_DIRECT` restent jusqu'à la vérification.

Rien n'est à refaire sur Booking, Airbnb ni Google Agenda : ces liens ne dépendent pas des noms du site. Les anciennes adresses des pages redirigent vers les nouvelles (`config/redirections.yml`).

Une fois le dépôt remis en ligne :

1. **Actions › Synchroniser les calendriers › Run workflow** : « 18 lien(s) de calendrier enregistré(s) », chaque logement en « ok », aucun « secret absent ».
2. **Settings › Secrets and variables › Actions** : supprimez les 7 anciens secrets (icône corbeille, puis confirmer) :
   `ICAL_LE_84_STUDIO_STANDARD_DIRECT`, `ICAL_LE_84_APPARTEMENT_1_CHAMBRE_DIRECT`, `ICAL_LE_84_STUDIO_DIRECT`, `ICAL_LE_84_GRAND_APPARTEMENT_DIRECT`, `ICAL_LE_84_STUDIO_CANAPE_LIT_DIRECT`, `ICAL_LE_47_STUDIO_DIRECT`, `ICAL_LE_37_GARE_APPARTEMENT_DIRECT`.
3. Relancez la synchronisation : même résultat (18 liens, tout en « ok »).
4. Cochez la dernière ligne du tableau « Où en est Chez Gaby » en haut de ce fichier.

## Délais et risque de double réservation

Chaque plateforme relit les calendriers des autres à son propre rythme :

| Qui | Fréquence de mise à jour |
|---|---|
| Le site | toutes les 30 min (GitHub peut retarder de quelques minutes à plus d'une heure aux heures chargées) |
| Airbnb (imports) | environ toutes les 3 heures (bouton « Actualiser » possible) |
| Booking.com (imports) | plusieurs fois par jour, fréquence non publiée (bouton « Importer maintenant ») |
| Google Agenda (abonnements « lecture ») | toutes les 8 à 24 heures : pratique pour voir, pas pour vérifier une date |

Il existe donc toujours une **fenêtre de quelques heures** pendant laquelle deux voyageurs peuvent réserver les mêmes dates sur deux plateformes différentes. Pour la réduire :

- après une réservation directe, notez-la **immédiatement** dans l'agenda Google, puis cliquez **Actualiser / Importer maintenant** sur Airbnb et Booking pour les dates proches ;
- sur le site, la demande **n'engage pas** : vérifiez toujours vos calendriers avant de confirmer, sur les plateformes elles-mêmes plutôt que dans les abonnements Google ;
- pour les périodes très demandées (24 Heures du Mans), désactivez la réservation instantanée sur les plateformes ;
- `nuits_preparation` (dans `sejour`) peut ajouter une nuit tampon entre deux séjours.

## Boucles à éviter

- N'importez **jamais** dans l'agenda Google « direct » les calendriers Airbnb ou Booking : Airbnb réimporterait ses propres réservations via Google et bloquerait des dates de façon incohérente. Les abonnements « … (lecture) » sont des agendas séparés : laissez-les ainsi.
- N'importez nulle part le lien d'un abonnement « (lecture) ».
- N'importez jamais dans une plateforme son propre lien d'export.
- Un agenda Google personnel (rendez-vous, vacances) ne doit pas servir de calendrier « direct » : tous ses événements bloqueraient le logement.

## Changer la fréquence de synchronisation

1. Dans `config/site.yml`, `synchronisation: intervalle_minutes: 30` (information affichée).
2. Dans `.github/workflows/sync-calendriers.yml`, ligne `- cron: '*/30 * * * *'` : remplacez `30` par l'intervalle voulu (minimum 5 ; `*/15` = toutes les 15 minutes). GitHub peut retarder ou sauter des exécutions aux heures de forte charge : 30 minutes est un bon compromis.

Le site est republié lorsqu'une date change, et au moins toutes les 4 heures (`republier_toutes_les_heures`) pour que l'indicateur de fraîcheur reste à jour.

## Fiabilité : ce qui se passe en cas de panne

- Si un lien ne répond pas, **les dernières dates connues sont conservées** : par prudence, aucune date n'est libérée.
- Les autres calendriers continuent d'être lus normalement.
- Après 24 heures d'échecs, l'exécution apparaît en rouge et GitHub vous envoie un e-mail. Causes et solutions : [09-depannage.md](09-depannage.md#calendriers).
- Si une exécution reste en « Action required » (triangle jaune) au lieu de démarrer, GitHub attend une approbation : voir [09-depannage.md](09-depannage.md#calendriers).
- GitHub met en pause les tâches planifiées d'un dépôt public sans aucune activité pendant 60 jours. Ici, la synchronisation enregistre régulièrement les disponibilités (activité) et une tâche hebdomadaire la réactive par précaution. Si elle était tout de même désactivée : **Actions › Synchroniser les calendriers › Enable workflow**.

## Mode temps réel (avancé, facultatif)

Avec le service Cloudflare facultatif ([07-paiement-option.md](07-paiement-option.md)), chaque visite d'une page logement peut relire les calendriers en direct (au plus une lecture par minute et par calendrier, pour ne pas surcharger les plateformes). Les mêmes liens iCal doivent alors être enregistrés une seconde fois, **sous les mêmes noms**, dans les secrets du service Cloudflare : **tous** les calendriers du logement, sinon le service se fie aux données publiées, plus anciennes. La liste du workflow (étape 3) ne concerne que GitHub : côté Cloudflare, il suffit d'enregistrer les secrets. Réglage : `calendrier: temps_reel: active: true` et `url:` (adresse du service). Les données publiées restent utilisées en secours.

## Passer à un channel manager

Au-delà d'une dizaine de logements, ou si les doubles réservations deviennent fréquentes, un **gestionnaire de canaux** (Beds24, Smoobu, Lodgify, Hostaway… abonnements de l'ordre de quelques dizaines d'euros par mois, à comparer) synchronise Airbnb et Booking en quelques secondes par connexion directe (API), et gère aussi les prix.

Le site reste compatible. Pour chaque logement :

1. Remplacez dans la fiche les calendriers Airbnb et Booking par un seul calendrier de type `channel-manager`, avec un nom de secret explicite :

   ```yaml
   calendriers:
     - nom: Channel manager
       type: channel-manager
       secret: ICAL_LE_47_SAGEBIEN_STUDIO_CHANNEL
     - nom: Réservations directes
       type: direct
   ```

2. Rangez le lien iCal d'export du channel manager dans ce secret.
3. Ajoutez ce nom à la liste du workflow (étape 3) : c'est une 4e ligne pour ce logement.

Le calendrier « Réservations directes » peut rester déclaré si vous continuez à utiliser l'agenda Google. Supprimez ensuite les anciens secrets Airbnb et Booking ; leurs lignes dans le workflow peuvent rester (règle des 3 lignes).
