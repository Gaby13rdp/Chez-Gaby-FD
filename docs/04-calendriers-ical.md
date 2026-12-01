# 04 — Calendriers : Airbnb, Booking.com, Google Agenda

Objectif : que le calendrier du site, celui d'Airbnb et celui de Booking.com montrent **les mêmes dates occupées**, pour éviter les doubles réservations.

## Où en est Chez Gaby (1er décembre 2026)

| Élément | État |
|---|---|
| 7 agendas Google « direct » (un par logement) et leurs 7 secrets `…_DIRECT` | ✅ fait, chaîne testée : un événement bloque bien les dates sur le site |
| Calendrier « Réservations directes » déclaré dans les 7 fiches | ✅ fait |
| Liste des secrets dans le workflow de synchronisation | ✅ à jour : les 15 secrets prévus y figurent déjà |
| Imports et exports sur Booking et Airbnb, 8 secrets `…_BOOKING` et `…_AIRBNB` | ⏳ à faire : voir [Mise en place groupée pour Chez Gaby](#mise-en-place-groupée-pour-chez-gaby) |

**Tant que la dernière ligne n'est pas faite :**

- le site ne voit pas les réservations Booking et Airbnb : ces dates y paraissent libres. **Vérifiez toujours vos plateformes avant de confirmer une demande** ;
- une réservation notée dans Google ne bloque pas encore Booking ni Airbnb : **fermez aussi les dates à la main** sur la plateforme concernée.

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

## Le calendrier « maître » des réservations directes (Google Agenda)

Pour les réservations obtenues en direct (site, téléphone, habitués), tenez **un agenda Google par logement**, tous dans **un seul compte Google** : un compte peut contenir autant d'agendas que nécessaire. Vous y notez chaque réservation directe. Chaque agenda est lu par le site, **et importé par Airbnb et Booking**, qui bloquent alors ces dates automatiquement.

Pourquoi pas un seul agenda pour tout : chaque lien iCal est importé dans **une** annonce et lu pour **un** logement. Avec un agenda commun, une réservation au 47 bloquerait aussi tous les autres logements, sur toutes les plateformes.

```
                    ┌──────────► Airbnb      (importe l'agenda Google + l'export Booking)
 Agenda Google ─────┼──────────► Booking.com (importe l'agenda Google + l'export Airbnb)
 « direct »         └──────────► Site        (lit les trois)
```

### Les agendas de Chez Gaby

| Agenda (nom conseillé) | Logement (dossier) |
|---|---|
| Le 84 – Studio standard – direct | `le-84-studio-standard` |
| Le 84 – Appartement 1 chambre – direct | `le-84-appartement-1-chambre` |
| Le 84 – Studio – direct | `le-84-studio` |
| Le 84 – Grand appartement – direct | `le-84-grand-appartement` |
| Le 84 – Studio canapé-lit – direct | `le-84-studio-canape-lit` |
| Le 47 – direct | `le-47-studio` |
| Le 37 Gare – direct | `le-37-gare-appartement` |

La Villa Sagara n'en a pas : elle est en réservation « sur demande ».

### Créer un agenda (une fois par logement)

Sur ordinateur, sur [calendar.google.com](https://calendar.google.com). Les libellés de l'interface anglaise sont indiqués entre parenthèses.

1. À gauche, **+** à côté de « Autres agendas » (*Other calendars*) › **Créer un agenda** (*Create new calendar*).
2. Nom : par exemple « Le 47 – direct ». Laissez le fuseau horaire sur Paris › **Créer l'agenda** (*Create calendar*). L'agenda apparaît sous « Mes agendas » (*My calendars*).
3. Pour copier son lien : roue dentée ⚙️ › **Paramètres** (*Settings*) › dans la colonne de gauche, cliquez l'agenda › rubrique **Intégrer l'agenda** (*Integrate calendar*) › **Adresse secrète au format iCal** (*Secret address in iCal format*) › icône de copie. N'utilisez pas l'« adresse publique ».

Le lien reste disponible à cet endroit : inutile de le noter ailleurs. Un secret GitHub, lui, ne se relit plus.

### Bonnes pratiques

- Donnez une couleur différente à chaque agenda. Dans l'application Google Agenda, ils s'affichent ensemble : vous avez une vue d'ensemble de vos réservations directes.
- En créant un événement, vérifiez l'agenda choisi dans le menu déroulant : un événement placé dans le mauvais agenda bloquerait le mauvais logement.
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

Extranet › **Tarifs et disponibilités** › **Calendrier** (ou *Calendrier et tarifs*) › **Synchroniser les calendriers** › **Ajouter une connexion de calendrier** › copiez le lien Booking.com proposé. Vous pouvez passer l'étape d'import si vous ne voulez qu'exporter.

La synchronisation par iCal n'est proposée par Booking.com que pour certains types d'hébergements (logement entier, une unité par type). Elle n'est pas disponible si un gestionnaire de canaux (channel manager) est déjà connecté. Si l'option n'apparaît pas, voir « Passer à un channel manager » plus bas.

### Google Agenda (export)

Voir ci-dessus : **Adresse secrète au format iCal** (*Secret address in iCal format*).

## Étape 2 — Ranger chaque lien dans un secret GitHub

1. Dans le dépôt GitHub : **Settings › Secrets and variables › Actions › New repository secret**.
2. **Name** : `ICAL_` + dossier du logement en MAJUSCULES (tirets remplacés par `_`) + la source : `_AIRBNB`, `_BOOKING` ou `_DIRECT` (agenda Google). Majuscules, chiffres et `_` uniquement.
3. **Secret** : collez le lien iCal. **Add secret**.

Les secrets de Chez Gaby :

| Logement (dossier) | Source | Nom du secret | État au 1er décembre 2026 |
|---|---|---|---|
| le-84-studio-standard | Google direct | `ICAL_LE_84_STUDIO_STANDARD_DIRECT` | ✅ créé |
| le-84-studio-standard | Booking | `ICAL_LE_84_STUDIO_STANDARD_BOOKING` | à créer |
| le-84-appartement-1-chambre | Google direct | `ICAL_LE_84_APPARTEMENT_1_CHAMBRE_DIRECT` | ✅ créé |
| le-84-appartement-1-chambre | Booking | `ICAL_LE_84_APPARTEMENT_1_CHAMBRE_BOOKING` | à créer |
| le-84-studio | Google direct | `ICAL_LE_84_STUDIO_DIRECT` | ✅ créé |
| le-84-studio | Booking | `ICAL_LE_84_STUDIO_BOOKING` | à créer |
| le-84-grand-appartement | Google direct | `ICAL_LE_84_GRAND_APPARTEMENT_DIRECT` | ✅ créé |
| le-84-grand-appartement | Booking | `ICAL_LE_84_GRAND_APPARTEMENT_BOOKING` | à créer |
| le-84-studio-canape-lit | Google direct | `ICAL_LE_84_STUDIO_CANAPE_LIT_DIRECT` | ✅ créé |
| le-84-studio-canape-lit | Booking | `ICAL_LE_84_STUDIO_CANAPE_LIT_BOOKING` | à créer |
| le-47-studio | Google direct | `ICAL_LE_47_STUDIO_DIRECT` | ✅ créé |
| le-47-studio | Booking | `ICAL_LE_47_STUDIO_BOOKING` | à créer |
| le-47-studio | Airbnb | `ICAL_LE_47_STUDIO_AIRBNB` | à créer |
| le-37-gare-appartement | Google direct | `ICAL_LE_37_GARE_APPARTEMENT_DIRECT` | ✅ créé |
| le-37-gare-appartement | Airbnb | `ICAL_LE_37_GARE_APPARTEMENT_AIRBNB` | à créer |
| villa-sagara-2-chambres | — | aucun (réservation sur demande) | — |

Une fois enregistré, un secret ne peut plus être lu, seulement remplacé (**Update**) ou supprimé. La liste des secrets n'affiche que leurs noms. GitHub accepte jusqu'à 100 secrets par dépôt, assez pour une trentaine de logements à trois calendriers.

## Étape 3 — Ajouter le secret à la liste du workflow

Depuis l'été 2026, GitHub bloque les workflows des dépôts publics qui transmettent tous les secrets d'un coup. L'exécution reste alors en « Action required » avec le message *This workflow file may be malicious*. Le workflow `.github/workflows/sync-calendriers.yml` liste donc **chaque secret de calendrier un par un**, dans l'étape « Préparer les liens des calendriers » (corrigé le 1er décembre 2026).

- Les 15 secrets du tableau ci-dessus y figurent déjà : rien à faire pour eux, même ceux pas encore créés. Un secret de la liste qui n'existe pas encore est simplement ignoré.
- **Pour tout nouveau calendrier** (nouveau logement, nouvelle plateforme, channel manager), ajoutez sa ligne : github.com › `.github` › `workflows` › `sync-calendriers.yml` › crayon ✏️ (sur la branche `main`) › dans la liste sous `env:`, ajoutez une ligne sur le modèle des autres › **Commit changes**.

Modèle (même nom à gauche et à droite, 10 espaces au début, aligné exactement sous les autres lignes) :

```yaml
          ICAL_LE_47_STUDIO_2_AIRBNB: ${{ secrets.ICAL_LE_47_STUDIO_2_AIRBNB }}
```

Sans cette ligne, le résumé de synchronisation affiche « secret … absent » alors que le secret existe.

## Étape 4 — Déclarer les calendriers dans la fiche du logement

Dans Pages CMS (**Logements** › le logement › **Calendriers**) ou dans `index.md` :

```yaml
calendriers:
  - nom: Airbnb
    type: airbnb
  - nom: Booking.com
    type: booking
  - nom: Réservations directes
    type: direct
```

Types possibles : `airbnb`, `booking`, `google-agenda`, `direct`, `channel-manager`, `autre`. Seul le **nom** du secret peut apparaître ici (ligne `secret:`), jamais le lien. Si vous omettez la ligne `secret`, le nom est calculé automatiquement selon le modèle de l'étape 2 (`ICAL_` + dossier + type).

Vos fiches actuelles déclarent leurs plateformes réelles (Booking et/ou Airbnb) et « Réservations directes », sans ligne `secret` : les noms sont calculés automatiquement (tableau de l'étape 2). Un logement en `reservation: sur-demande` (Villa Sagara) n'a pas de calendrier : ses éventuelles lignes de calendrier sont ignorées.

Ne déclarez que les plateformes où le logement est réellement en ligne. Un calendrier déclaré « au cas où » afficherait « secret absent » en permanence et masquerait une vraie erreur de nom.

## Étape 5 — Lancer et vérifier la synchronisation

1. **Actions › Synchroniser les calendriers › Run workflow**.
2. Dans l'exécution, l'étape **Lire les calendriers** › **Préparer les liens des calendriers** indique le nombre de liens trouvés (par exemple « 7 lien(s) de calendrier enregistré(s) dans les secrets »).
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

## Étape 6 — Relier Airbnb et Booking entre eux (fortement conseillé)

Le site ne transmet rien aux plateformes : il **lit** seulement. Pour que les plateformes se bloquent mutuellement :

- **dans Airbnb** : **Disponibilités › Associer des calendriers › Importer un calendrier** : collez le lien d'export **Booking**, puis refaites l'opération avec le lien de l'agenda Google « direct » ;
- **dans Booking** : **Synchroniser les calendriers** › importez le lien d'export **Airbnb**, puis celui de l'agenda Google « direct ».

Un logement présent sur une seule plateforme n'importe que son agenda Google « direct ». Chez Gaby, seul Le 47 est sur les deux plateformes.

## Mise en place groupée pour Chez Gaby

Il reste à faire, dans cet ordre (environ 20 minutes). Ouvrez trois onglets : Google Agenda (**Paramètres**), GitHub (page des secrets) et Booking ou Airbnb. Rien à modifier dans les fiches ni dans le workflow : c'est déjà prêt.

**A. Booking — les 5 logements du 84.** Pour chacun :

1. **Booking** : **Tarifs et disponibilités** › **Calendrier** › **Synchroniser les calendriers** › **Ajouter une connexion de calendrier** › choisissez le bon hébergement.
2. **Google** : copiez le lien secret de l'agenda du logement.
3. **Booking** : collez-le dans la case d'import, nommez-le « Google direct », puis copiez le lien d'export Booking proposé.
4. **GitHub** : créez le secret `…_BOOKING` du logement avec ce lien d'export.

Si Booking ne propose pas la synchronisation pour un hébergement, notez lequel et continuez (voir « Passer à un channel manager »).

**B. Airbnb — Le 37 Gare.**

1. **Airbnb** : **Calendrier** › l'annonce › **Disponibilités** › **Associer des calendriers** › **Importer un calendrier** › collez le lien Google du 37 Gare, nommé « Google direct ».
2. **Airbnb** : **Exporter le calendrier** › copiez le lien.
3. **GitHub** : créez le secret `ICAL_LE_37_GARE_APPARTEMENT_AIRBNB` avec ce lien.

**C. Le 47 — les deux plateformes croisées.**

1. **Booking** (Le 47) : importez le lien Google du 47 (« Google direct ») › copiez l'export Booking.
2. Collez cet export Booking à deux endroits :
   - **GitHub**, dans le secret `ICAL_LE_47_STUDIO_BOOKING` ;
   - **Airbnb** (Le 47), avec **Importer un calendrier**, nommé « Booking ».
3. **Airbnb** (Le 47) : importez aussi le lien Google du 47 (« Google direct ») › **Exporter le calendrier** › copiez l'export Airbnb.
4. Collez cet export Airbnb à deux endroits :
   - **GitHub**, dans le secret `ICAL_LE_47_STUDIO_AIRBNB` ;
   - **Booking** (Le 47), avec une 2e connexion de calendrier, nommée « Airbnb ».

**D. Vérifier** : étape 5. Résultat attendu : « 15 lien(s) de calendrier enregistré(s) », chaque logement en « ok », plus aucun « secret absent ». Cochez ensuite la ligne « Secrets GitHub » du README et mettez à jour le tableau « Où en est Chez Gaby » en haut de ce fichier.

## Délais et risque de double réservation

Chaque plateforme relit les calendriers des autres à son propre rythme :

| Qui | Fréquence de mise à jour |
|---|---|
| Le site | toutes les 30 min (GitHub peut retarder de quelques minutes à plus d'une heure aux heures chargées) |
| Airbnb (imports) | environ toutes les 3 heures (bouton « Actualiser » possible) |
| Booking.com (imports) | plusieurs fois par jour, fréquence non publiée (bouton « Importer maintenant ») |

Il existe donc toujours une **fenêtre de quelques heures** pendant laquelle deux voyageurs peuvent réserver les mêmes dates sur deux plateformes différentes. Pour la réduire :

- après une réservation directe, notez-la **immédiatement** dans l'agenda Google, puis cliquez **Actualiser / Importer maintenant** sur Airbnb et Booking pour les dates proches ;
- sur le site, la demande **n'engage pas** : vérifiez toujours vos calendriers avant de confirmer ;
- pour les périodes très demandées (24 Heures du Mans), désactivez la réservation instantanée sur les plateformes ;
- `nuits_preparation` (dans `sejour`) peut ajouter une nuit tampon entre deux séjours.

## Boucles à éviter

- N'importez **jamais** dans l'agenda Google « direct » les calendriers Airbnb ou Booking : Airbnb réimporterait ses propres réservations via Google et bloquerait des dates de façon incohérente (et Google ne relit les calendriers importés que toutes les 8 à 24 heures).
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
       secret: ICAL_LE_47_STUDIO_CHANNEL
     - nom: Réservations directes
       type: direct
   ```

2. Rangez le lien iCal d'export du channel manager dans ce secret.
3. Ajoutez ce nom à la liste du workflow (étape 3).

Le calendrier « Réservations directes » peut rester déclaré si vous continuez à utiliser l'agenda Google. Supprimez ensuite les anciens secrets Airbnb et Booking et leurs lignes dans le workflow.
