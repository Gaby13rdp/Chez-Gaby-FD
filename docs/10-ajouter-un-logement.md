# 10 — Mémo : ajouter un logement à une adresse existante

Exemple suivi tout au long du mémo : un **2e logement au 47**, un studio porte 2 (l'adresse `le-47` existe déjà).
Comptez 15 minutes, plus le temps des photos. La page de l'adresse, la destination, l'accueil et la liste des logements se mettent à jour toutes seules. **Seule exception : les calendriers synchronisés** demandent 3 lignes dans le workflow de synchronisation (étape 4).

> **Règle de nommage.** Chaque logement a deux noms :
> - le **nom interne**, jamais affiché sur le site : adresse – numéro de porte (ou nom) – type. Exemples réels : « Le 84 – 7 – Studio », « Le 47 – Sagebien », « Le 37 Gare – Sable d'or ». Ici : « Le 47 – 2 – Studio » ;
> - le **dossier**, tiré du nom interne : dossier de l'adresse + numéro de porte (ou nom) + type, en minuscules, chiffres et tirets, sans accents ni espaces. Exemples réels : `le-84-7-studio`, `le-47-sagebien-studio`, `le-37-gare-sable-d-or-appartement`. Ici : `le-47-2-studio`.
>
> Le **nom affiché** sur le site, lui, ne contient ni numéro de porte ni nom interne : « Le 84 – Studio », « Le 47 ». Ici, par exemple : « Le 47 – Grand studio ».
> Le dossier sert d'adresse web et de base aux noms des secrets de calendrier : choisissez-le bien dès le départ.

---

## Étape 1 — Créer la fiche (2 méthodes au choix)

### Méthode A : le formulaire (le plus simple)

1. Sur github.com, dans votre dépôt : onglet **Actions** › **Créer un logement** › bouton **Run workflow**.
2. Remplissez :
   - **Nom affiché** : `Le 47 – Grand studio`
   - **Nom interne** : `Le 47 – 2 – Studio` (il donne le dossier `le-47-2-studio`)
   - **Adresse** : `le-47`
   - **Type**, **Nombre maximum de voyageurs**, **Nombre de chambres** (0 pour un studio)
   - **Prix plateforme par nuit** (Booking ou Airbnb)
   - **Réservation** : `directe` (calendriers synchronisés) ou `sur-demande` (voir étape 5)
   - laissez **Publier** coché ; laissez vides les cases « Nouvelle adresse ».
3. Cliquez **Run workflow**. En 1 à 2 minutes, le dossier `content/logements/le-47-2-studio/` est créé à partir du modèle. Le résumé de l'exécution rappelle la suite, avec les **3 lignes à ajouter** dans le workflow de synchronisation (étape 4).

### Méthode B : copier le modèle à la main

- **Avec GitHub Desktop** (conseillé) : dans l'Explorateur Windows, copiez le dossier `content/_modeles/logement`, collez-le dans `content/logements`, renommez la copie `le-47-2-studio`.
- **Sur github.com** (qui ne sait pas copier un dossier) : ouvrez `content/_modeles/logement/index.md`, cliquez l'icône **Copy raw file** (deux feuilles, en haut à droite du fichier). Puis revenez à la racine du dépôt › **Add file** › **Create new file**, tapez le chemin `content/logements/le-47-2-studio/index.md` (les `/` créent les dossiers), collez avec Ctrl+V › **Commit changes**.

Tant que le logement n'a pas de photo, il reste **masqué** : vous pouvez enregistrer une fiche incomplète sans rien casser.

---

## Étape 2 — Remplir la fiche

Ouvrez `content/logements/le-47-2-studio/index.md` (crayon ✏️ sur github.com) ou, plus confortable, **Pages CMS › Logements › Le 47 – Grand studio** (formulaire). Chaque champ est expliqué par une ligne `#` juste au-dessus.

| Champ | Quoi mettre | Exemple |
|---|---|---|
| `nom` | Nom affiché (sans numéro de porte) | `"Le 47 – Grand studio"` |
| `nom_interne` | Nom interne, jamais affiché | `"Le 47 – 2 – Studio"` |
| `etablissement` | Dossier de l'adresse | `le-47` |
| `type`, `capacite`, `chambres`, `lits`, `salles_de_bain`, `surface_m2` | Description physique | `studio`, `2`, `0`… |
| `reservation` | `directe` ou `sur-demande` | `directe` |
| `resume` | 1 à 2 phrases (cartes et Google) | — |
| `equipements` | Clés du catalogue `config/equipements.yml` | `[wifi, chauffage, kitchenette…]` |
| `regles`, `annulation` | Règlement, politique d'annulation | `animaux: non`, `modele: moderee` |
| `tarifs > prix_nuit` | Prix **plateforme** par nuit | `45` |
| `tarifs > remarque` | Effacez le texte « À COMPLÉTER » quand le prix est bon | `""` |
| `tarifs > caution` | Dépôt de garantie affiché | `300` |
| `calendriers` | Plateformes réelles + réservations directes (les liens vont dans des secrets, étape 4) | — |
| `numero_enregistrement` | Numéro de déclaration en mairie, s'il existe | — |
| texte sous le second `---` | Description chaleureuse | — |

Astuce : ouvrez la fiche d'un logement voisin (`le-47-sagebien-studio`) et reprenez ses règles, équipements et caution.

Gardez les espaces en début de ligne et les guillemets. Une erreur de frappe ? La publication s'arrête avec un message en français qui indique le fichier et la ligne ; le site en ligne reste inchangé.

---

## Étape 3 — Les photos (2 cas)

### Cas A : le logement a une annonce Booking ou Airbnb → import automatique

1. Ouvrez `config/photos-a-importer.yml` (crayon ✏️).
2. Sous l'adresse `le-47:` puis `logements:`, ajoutez un bloc pour le nouveau logement, **en respectant exactement les espaces** :

   ```yaml
   le-47:
     logements:
       le-47-sagebien-studio:
         - url: …                       # (lignes existantes, ne pas toucher)
       le-47-2-studio:
         - url: https://a0.muscache.com/im/pictures/hosting/Hosting-…/original/….jpeg
           fichier: 01-piece-de-vie.jpg
           legende: "Pièce de vie avec lit double"
         - url: https://a0.muscache.com/im/pictures/hosting/Hosting-…/original/….jpeg
           fichier: 02-kitchenette.jpg
           legende: "Kitchenette équipée"
   ```

   - **Trouver l'adresse d'une photo** : sur l'annonce, ouvrez la photo en grand, clic droit › **Copier l'adresse de l'image**. Pas besoin de choisir la taille : le workflow prend automatiquement la plus grande (Airbnb : l'originale ; Booking : la plus grande proposée).
   - `01-…` = **photo de couverture** (cartes, partage, Google). Numérotez dans l'ordre de visite.
   - La légende est ajoutée toute seule au fichier `photos.yml` du logement.
3. **Commit changes**, puis onglet **Actions** › **Importer les photos** › **Run workflow**.
4. Ouvrez l'exécution : le résumé liste, logement par logement, les photos ajoutées ✅ et en échec ❌. Le site se met à jour tout seul à la fin.
   - Photos en échec : relancez plus tard (les photos réussies ne sont jamais re-téléchargées).
   - Si Booking ou Airbnb refusent GitHub à chaque fois : solution de secours Windows, voir [03-photos.md](03-photos.md#importer-les-photos-de-booking-et-airbnb).

### Cas B : pas d'annonce → photos déposées à la main

1. Ouvrez le dossier `content/logements/le-47-2-studio/photos/` › **Add file** › **Upload files** › glissez les photos › **Commit changes**.
2. Noms : `01-piece-de-vie.jpg`, `02-cuisine.jpg`… (minuscules, sans accents ni espaces ; `01` = couverture).
3. Légendes : complétez `photos.yml` dans le même dossier, une ligne par photo : `01-piece-de-vie.jpg: "Pièce de vie lumineuse"`.

Détails et conseils : [03-photos.md](03-photos.md).

---

## Étape 4 — Relier les calendriers (réservation directe)

Détails : [04-calendriers-ical.md](04-calendriers-ical.md). La règle de Chez Gaby :

- **nouveau logement** = ses **3 lignes** dans le workflow de synchronisation, puis, pour chaque plateforme réelle, un **secret** et une **ligne dans la fiche** ;
- plus tard, **mettre le logement sur une nouvelle plateforme** = un secret et une ligne dans sa fiche (ses 3 lignes sont déjà dans le workflow).

**Les noms des secrets** : `ICAL_` + dossier en MAJUSCULES (tirets → `_`) + la source : `_BOOKING`, `_AIRBNB` ou `_DIRECT` (agenda Google des réservations directes).
Pour `le-47-2-studio` : **`ICAL_LE_47_2_STUDIO_BOOKING`**, **`ICAL_LE_47_2_STUDIO_AIRBNB`**, **`ICAL_LE_47_2_STUDIO_DIRECT`**.

**1. GitHub, liste du workflow (les 3 lignes).** `.github/workflows/sync-calendriers.yml` › crayon ✏️ (sur la branche `main`) › dans l'étape « Préparer les liens des calendriers », sous `env:`, ajoutez les 3 lignes du logement, alignées exactement sous les autres (10 espaces au début), même nom à gauche et à droite. Le résumé du formulaire **Créer un logement** les donne toutes prêtes :

```yaml
          # Le 47 – 2 – Studio (le-47-2-studio)
          ICAL_LE_47_2_STUDIO_BOOKING: ${{ secrets.ICAL_LE_47_2_STUDIO_BOOKING }}
          ICAL_LE_47_2_STUDIO_AIRBNB: ${{ secrets.ICAL_LE_47_2_STUDIO_AIRBNB }}
          ICAL_LE_47_2_STUDIO_DIRECT: ${{ secrets.ICAL_LE_47_2_STUDIO_DIRECT }}
```

Le formulaire ne peut pas les ajouter lui-même : un workflow ne peut pas modifier un fichier de workflow. Sans ces lignes, les secrets sont ignorés (« secret absent ») : GitHub n'accepte plus qu'un workflow public lise tous les secrets d'un coup. La publication du site vous le rappelle par un avertissement tant qu'elles manquent.

**2. Google Agenda.** Dans le compte Google des agendas « direct », créez un agenda « Le 47 – 2 – direct » et copiez son **adresse secrète au format iCal** (docs/04, « Créer un agenda »).

**3. Plateformes.** Reliez l'agenda Google et les plateformes comme les autres logements (docs/04, étape 6) : connexion Booking « Google direct gd13rdp », import dans Airbnb, imports croisés si le logement est sur les deux.

**4. GitHub, secrets.** **Settings** › **Secrets and variables** › **Actions** › **New repository secret** : un secret par lien réel (lien Google, lien d'export Booking, lien d'export Airbnb). **Jamais de lien iCal dans un fichier du dépôt.**

**5. Fiche du logement.** Rubrique `calendriers` : « Réservations directes » (déjà présente dans le modèle) et une entrée par plateforme réelle, pas de calendrier « au cas où ».

```yaml
calendriers:
  - nom: Réservations directes
    type: direct
  - nom: Airbnb
    type: airbnb
```

---

## Étape 5 — Option « réservation sur demande »

Pour un logement sans calendrier fiable (gestion déléguée, comme la Villa Sagara), dans sa fiche :

```yaml
reservation: sur-demande
calendriers: []
```

La page du logement remplace alors la réservation directe par un bouton **« Demander les disponibilités »** : le voyageur peut écrire sans choisir de dates (ou avec des dates souhaitées et un devis indicatif). Vous vérifiez la disponibilité, puis confirmez par écrit. Aucun paiement en ligne n'est proposé pour ce logement. Aucun secret ni ligne de workflow n'est nécessaire. Pour revenir au calendrier : `reservation: directe`, ajoutez les 3 lignes du workflow et remettez les calendriers (étape 4).

---

## Étape 6 — Régler la remise directe

- **Pour tous les logements** : `config/site.yml` › `tarifs:` › `remise_directe_pct: 15` (15 % de moins que le prix plateforme).
- **Pour ce logement seulement** : dans sa fiche, rubrique `tarifs`, enlevez le `#` de la ligne `# remise_directe_pct: 10` et indiquez le pourcentage.

---

## Étape 7 — Vérifier

1. Onglet **Actions** : la dernière exécution de **Publier le site** est verte ✅, sans avertissement « ligne(s) à ajouter dans .github/workflows/sync-calendriers.yml ».
2. Ouvrez le site : le logement apparaît sur la page de l'adresse, sur la page Le Mans, dans « Nos logements » et dans le compteur de la carte « Le 47 » de l'accueil.
3. Onglet **Actions** › **Synchroniser les calendriers** › **Run workflow** : dans le résumé, la ligne du logement doit être « ok », sans « secret … absent ».

> **Quand une adresse passe de 1 à 2 logements** (c'est le cas ici), sa page « Le 47 » apparaît automatiquement. Renommez alors le **nom affiché** du premier logement pour les distinguer, par exemple `nom: "Le 47 – Studio"` dans `content/logements/le-47-sagebien-studio/index.md`. Ne renommez pas son **dossier** : son adresse web et les noms de ses secrets en dépendent (un renommage de dossier oblige à recréer les secrets, à changer les 3 lignes du workflow et à rediriger l'ancienne adresse dans `config/redirections.yml`).
