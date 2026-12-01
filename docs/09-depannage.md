# 09 — Dépannage

## Le réflexe : l'onglet « Actions »

Toute modification passe par une vérification automatique. Pour savoir où en est une publication :

1. Dépôt GitHub › onglet **Actions**.
2. La ligne la plus haute est la plus récente :
   - **rond jaune** = en cours ;
   - **coche verte** = réussi ;
   - **croix rouge** = refusé ;
   - **triangle jaune « Action required »** = GitHub attend votre approbation (voir « Calendriers »).
3. Cliquez sur une croix rouge, puis sur l'étape en rouge : le message explique **en français** quoi corriger et dans quel fichier. Un résumé apparaît aussi en bas de la page de l'exécution.

**Une publication refusée ne casse jamais le site** : la dernière version valide reste en ligne. Corrigez, enregistrez : une nouvelle publication démarre.

Quand plusieurs publications démarrent en même temps, seule la plus récente compte : il est normal que les précédentes apparaissent annulées (rond gris).

GitHub vous envoie aussi un e-mail lorsqu'une exécution échoue.

---

## Messages fréquents lors de la publication

| Message (extrait) | Cause | Solution |
|---|---|---|
| « n'a pas encore de photo : il reste masqué » (avertissement) | dossier `photos/` du logement encore vide | normal en attendant les photos : lancez **Importer les photos** ou déposez-les ; le logement apparaît tout seul |
| « Aucun logement visible : … attendent encore leurs photos » | aucun logement n'a de photo (par ex. exemples supprimés avant l'import) | lancez **Actions › Importer les photos** (ou déposez les photos), le site se republie ; en attendant, le site en ligne reste inchangé |
| « fait référence à « dossier-de-l-adresse », qui n'existe pas » | fiche copiée du modèle sans remplir `etablissement` | indiquez le dossier de l'adresse (ex. `le-47`) |
| « Comments must be separated from other tokens » | un `#` collé à une valeur | ajoutez un espace avant le `#`, ou placez l'explication sur sa propre ligne |
| « le champ … est obligatoire » | champ requis vide | complétez le champ indiqué |
| « Vouliez-vous dire … ? » | faute de frappe dans un nom de réglage ou de dossier | corrigez selon la suggestion |
| Erreur de lecture YAML, « ligne N » | indentation ou guillemet manquant dans la partie réglages | vérifiez les espaces en début de ligne et fermez les guillemets ; comparez avec le modèle `content/_modeles/` |
| « format HEIC (iPhone) » | photo iPhone non convertie | voir [03-photos.md](03-photos.md#photos-prises-avec-un-iphone-format-heic) |
| « LIEN iCAL PRIVÉ semble collé » | un lien de calendrier a été écrit dans un fichier | retirez-le immédiatement et rangez-le dans un secret ([04](04-calendriers-ical.md)) ; si le fichier a été enregistré, **régénérez le lien** sur la plateforme (l'historique GitHub est public) |
| « semble contenir un code d'accès » | un code de porte, de boîte à clés ou un mot de passe dans un texte | retirez-le ; envoyez les codes par message, jamais sur le site |
| « Le secret … est utilisé par deux calendriers » | même nom de secret dans deux logements | donnez un nom différent à chaque calendrier |
| « la période … se termine avant de commencer » | dates de saison inversées | corrigez `du` / `au` |
| « contient encore des données d'exemple » / « photo(s) d'exemple » / « À COMPLÉTER » | le site est en `production: true` et un exemple subsiste | remplacez l'élément cité, ou repassez en `production: false` le temps de finir |
| « Hébergeur cloudflare : indiquez l'adresse publique » | `url` vide avec Cloudflare ou Netlify | renseignez `url` dans `config/site.yml` |
| « Lien cassé » | un lien interne pointe vers une page qui n'existe plus | corrigez le lien dans le texte cité, ou ajoutez une redirection |
| « Équivalent en euros : taux de la BCE indisponible » (avertissement) | le site de la Banque centrale européenne n'a pas répondu | rien à faire si c'est ponctuel : le taux de secours de `config/site.yml > equivalent_euros` est utilisé et le taux du jour revient à la publication suivante |
| « Équivalent en euros : le taux … date du …, il y a plus de 3 mois » | `source: fixe` avec un vieux taux | mettez à jour `taux` et `date` dans `equivalent_euros` ([05](05-reglages-et-tarifs.md)) |

## Problèmes de mise en ligne

**« Get Pages site failed » ou « Not Found » à la première publication** — GitHub Pages n'est pas activé : **Settings › Pages › Source : GitHub Actions** ([01](01-mise-en-ligne.md)), puis sur l'exécution en échec : **Re-run jobs**.

**Le site ne change pas après une modification** — vérifiez dans **Actions** que la publication est terminée (2 à 5 min). Puis rechargez la page sans le cache du navigateur (**Ctrl + F5** sur PC, **Cmd + Maj + R** sur Mac) ou testez en navigation privée.

**Le crayon ✏️ n'apparaît pas sur un fichier de github.com** — vous regardez une ancienne version : le menu en haut à gauche affiche un code (ex. `92fcf86`) au lieu de `main`. Choisissez **main** dans ce menu (onglet **Branches**), ou repartez de la page d'accueil du dépôt.

**« Secrets Cloudflare manquants »** — `hebergeur: cloudflare` sans les secrets `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID` ([01](01-mise-en-ligne.md#cloudflare-alternative-recommandée)). Si la clé existe mais est refusée (« Authentication error »), recréez-la avec le modèle **Edit Cloudflare Workers**.

**« You need to register a workers.dev subdomain »** — ouvrez une fois **Workers & Pages** dans le tableau de bord Cloudflare, puis relancez.

**Nom de domaine : « DNS check unsuccessful »** — attendez jusqu'à 24 h après la modification DNS et vérifiez les enregistrements ([12](12-cloudflare-et-domaine.md)).

## Calendriers

Ouvrez **Actions › Synchroniser les calendriers** › dernière exécution › résumé : chaque logement y figure avec son état et le détail de ses calendriers.

| État affiché | Cause | Solution |
|---|---|---|
| « ignoré (secret … absent) » / logement « non configuré » | le secret n'existe pas sous ce nom, **ou** il manque dans la liste du workflow | vérifiez l'orthographe exacte du nom (majuscules, `_`) dans **Settings › Secrets** **et** dans `.github/workflows/sync-calendriers.yml` (étape « Préparer les liens des calendriers ») ; ajoutez la ligne si elle manque ([04](04-calendriers-ical.md), étape 3) |
| « le calendrier n'existe plus (HTTP 404/410) » | le lien a été régénéré ou l'annonce supprimée | recopiez le nouveau lien d'export dans le secret (**Settings › Secrets › Update**) |
| « accès refusé (HTTP 401/403) » | lien invalide ou expiré | idem |
| « trop de requêtes (HTTP 429) » | la plateforme limite temporairement | rien à faire : la prochaine synchronisation réessaie |
| « pas un calendrier iCal » | le secret contient autre chose qu'un lien iCal (page web, lien tronqué) | recopiez le lien complet |
| « pas de réponse après 25 secondes » | plateforme lente | rien à faire si ponctuel |

Depuis le 1er décembre 2026, toutes les plateformes réelles sont reliées : un « secret absent » signale donc un vrai problème. Causes fréquentes : secret encore sous un ancien nom (les dossiers ont été renommés ce jour-là, par exemple `ICAL_LE_84_STUDIO_DIRECT` est devenu `ICAL_LE_84_7_STUDIO_DIRECT`), ligne manquante dans le workflow, ou plateforme déclarée dans la fiche sans annonce réelle. La liste des noms attendus est dans [04](04-calendriers-ical.md), étape 2. La publication du site signale aussi les lignes manquantes dans le workflow (avertissement « ligne(s) à ajouter dans .github/workflows/sync-calendriers.yml »).

**Une exécution affiche « Action required » (triangle jaune) et ne démarre pas** — cliquez dessus et lisez le bandeau jaune.

*This workflow file may be malicious* : depuis l'été 2026, GitHub retient les workflows des dépôts publics qui transmettent tous les secrets d'un coup (`toJSON(secrets)`). Le workflow de synchronisation a été corrigé le 1er décembre 2026 : il liste désormais les secrets un par un. Si le message réapparaît (sur ce workflow ou un autre) :

1. Ouvrez le fichier du workflow cité › **History** : toutes les modifications doivent venir de vous.
2. Pour débloquer une fois : page de l'exécution › **Summary** › **Approve and run**.
3. Pour corriger durablement : le fichier contient sans doute `toJSON(secrets)`. Demandez à un assistant de le remplacer par la liste des secrets utiles, en lui joignant le fichier (il ne contient que des noms de secrets).

Les exécutions retenues et non approuvées échouent d'elles-mêmes au bout de 30 jours : vous pouvez les ignorer.

*Review deployments* ou *Waiting for review* : un environnement exige une approbation.

1. Approuvez : **Review deployments** › cochez › **Approve and deploy**.
2. Supprimez l'obligation, sinon chaque synchronisation automatique attendra votre clic : **Settings › Environments** › l'environnement › décochez **Required reviewers** › **Save protection rules**.

**Le site affiche « Disponibilités à confirmer »** — aucune synchronisation réussie depuis 6 heures. Vérifiez la dernière exécution ; lancez **Run workflow** à la main.

**La synchronisation ne tourne plus du tout** — **Actions › Synchroniser les calendriers** : si GitHub affiche « This scheduled workflow is disabled… », cliquez **Enable workflow**. Les exécutions planifiées peuvent aussi être retardées aux heures de forte charge chez GitHub : c'est normal si cela reste ponctuel. Si les exécutions récentes sont toutes en « Action required », voir ci-dessus.

**Une réservation n'apparaît pas encore** — délais normaux : jusqu'à 30 minutes (plus le délai éventuel de GitHub) pour le site, environ 3 heures pour Airbnb. Forcez la synchronisation (**Run workflow**) et, sur Airbnb ou Booking, utilisez **Actualiser / Importer maintenant**. Pour un agenda Google, Google met parfois quelques minutes à mettre à jour le lien iCal.

**Une date bloquée ne se libère pas** — si un calendrier est en erreur, ses dernières dates connues sont conservées par prudence ; réparez le lien en erreur.

## Formulaire de demande

**Le bouton « Envoyer la demande » ouvre la messagerie au lieu d'envoyer** — la clé du prestataire (`web3forms_cle`…) est vide : c'est le mode de secours. Voir [02](02-utilisation-quotidienne.md#recevoir-les-demandes-par-e-mail). Si la clé vient d'être ajoutée, rechargez la page sans le cache (**Ctrl + F5**).

**Le bouton « E-mail » ouvre la messagerie avec contact@chezgaby.fr** — c'est normal : c'est le contact direct par e-mail (`contact: email`), distinct du formulaire de demande.

**Je ne reçois pas les demandes** :

1. Regardez dans les spams de Gmail, et créez le filtre « Ne jamais envoyer dans le spam » ([02](02-utilisation-quotidienne.md#recevoir-les-demandes-par-e-mail)).
2. Vérifiez dans le tableau de bord Web3Forms ([app.web3forms.com](https://app.web3forms.com)) le destinataire du formulaire et le quota (250 demandes par mois en gratuit).
3. Vérifiez le renvoi contact@chezgaby.fr → Gmail : Cloudflare › `chezgaby.fr` › **Email** › **Email Routing** › **Overview**. L'état doit être *Routing enabled* et la destination *Verified* ([12](12-cloudflare-et-domaine.md), partie D).
4. Faites un essai vous-même : un e-mail à contact@chezgaby.fr, puis une demande depuis une fiche logement.

**Des demandes « robots »** — le champ piège en arrête la plupart. Si cela continue : prestataire `worker` avec Cloudflare Turnstile ([07](07-paiement-option.md)).

## Photos

**Une photo n'apparaît pas** — vérifiez son emplacement (`content/logements/NOM/photos/`), son extension (`.jpg`, `.jpeg`, `.png`, `.webp`), et qu'elle fait moins de 25 Mo (limite de l'envoi par navigateur).

**L'ordre n'est pas le bon** — l'ordre suit les numéros des noms de fichiers (`01-`, `02-`…), sauf si vous l'avez défini dans Pages CMS (« Photos : légendes et ordre »).

**« Importer les photos » : des photos en échec ❌** — lisez la raison dans le résumé de l'exécution :
- « HTTP 403 », « HTTP 429 » ou « connexion impossible » : le site (Booking, Airbnb) refuse temporairement les serveurs de GitHub. Relancez plus tard ; si cela persiste, utilisez le script Windows ([03-photos.md](03-photos.md#si-booking-ou-airbnb-refusent-les-serveurs-de-github--le-script-windows)).
- « photo introuvable (HTTP 404) » : la photo a été retirée ou remplacée sur l'annonce. Copiez la nouvelle adresse de la photo dans `config/photos-a-importer.yml`.
- « la réponse n'est pas une image » : adresse incorrecte (page de l'annonce au lieu de la photo). Sur l'annonce : clic droit sur la photo › **Copier l'adresse de l'image**.
- « Dossier introuvable » : créez d'abord la fiche du logement ou de l'adresse (mémos [10](10-ajouter-un-logement.md) et [11](11-ajouter-une-adresse.md)), ou corrigez le nom du dossier dans la liste.
- « La liste … est mal écrite » : décalage d'espaces dans `config/photos-a-importer.yml` ; comparez avec les blocs existants (2 espaces par niveau).

**Le script Windows ne se lance pas** — clic droit sur `importer-photos.bat` › **Exécuter en tant qu'administrateur** n'est pas nécessaire ; vérifiez plutôt que vous l'ouvrez bien depuis votre copie du dépôt (GitHub Desktop › **Repository › Show in Explorer**), dans `scripts\windows`.

## Pages CMS

**Le dépôt n'apparaît pas** — l'application GitHub de Pages CMS n'a pas accès au dépôt : sur GitHub, **Settings** (de votre compte) › **Applications** › Pages CMS › **Configure** › ajoutez le dépôt.

**« Configuration invalide »** — le fichier `.pages.yml` a été modifié à la main. Il est généré automatiquement : restaurez-le depuis l'historique (voir ci-dessous).

## Paiement en ligne (niveau 2)

Ouvrez l'adresse du service (`https://paiement-worker….workers.dev`) : la page d'état indique ce qui manque.

| Message affiché au voyageur | Cause |
|---|---|
| « Le paiement en ligne n'est pas encore configuré » | clé Stripe (ou Xendit) absente du service, ou clé **de test** alors que le site est en `production: true` |
| « Les disponibilités ne peuvent pas être confirmées » | aucune synchronisation récente des calendriers |
| « Site en démonstration : seul le mode test… » | clé Stripe réelle alors que le site est en `production: false` |
| « Ces dates ne sont plus disponibles » | dates prises entre-temps (fonctionnement normal) |

Dans Stripe : **Développeurs › Webhooks** › votre destination › onglet des tentatives :
- un code 400 signifie un secret de signature (`STRIPE_WEBHOOK_SECRET`) erroné ;
- un code 500 signifie que ni l'e-mail ni les notifications n'ont pu vous prévenir (vérifiez Resend) : Stripe renvoie alors automatiquement la notification pendant plusieurs jours.

Google Cloud refuse de créer une clé JSON (« Key creation is disabled ») : cela arrive avec un compte Google d'entreprise ; utilisez un compte Google personnel pour le projet.

## Contrôle qualité en rouge

L'automatisme **Contrôle qualité** (tests, audit de performance et d'accessibilité) ne bloque jamais la publication. Un échec ponctuel de l'audit Lighthouse peut venir d'une lenteur passagère de la machine de GitHub : relancez-le (**Re-run jobs**). S'il échoue durablement après une modification du code, c'est la modification qu'il faut revoir.

## Mises à jour automatiques (Dependabot)

Une fois par mois, **Dependabot** (robot de GitHub, réglé dans `.github/dependabot.yml`) propose de mettre à jour les outils du site. Chaque proposition est une **pull request**, dans l'onglet **Pull requests** du dépôt ; rien ne change sur le site tant que vous ne l'acceptez pas. Il y en a au plus trois sortes :

| Titre (en anglais) | Ce que c'est |
|---|---|
| « Bump the dependances group… » | petites mises à jour (correctifs et améliorations) des outils du site, regroupées |
| « Bump the actions group… » | mises à jour des étapes des automatismes GitHub (Actions) |
| « Bump … in /paiement-worker » | outils du service de paiement facultatif (sans effet tant qu'il n'est pas utilisé) |
| « Bump astro from 7.x to 8.0 » (premier nombre qui change) | **mise à jour majeure**, proposée seule : elle peut demander des changements du code |

Pour chaque proposition :

1. Ouvrez-la et vérifiez qu'elle vient bien de **dependabot[bot]** (le dépôt est public : n'acceptez jamais une proposition d'une autre personne).
2. Attendez la fin du **Contrôle qualité**, en bas de la page (quelques minutes) :
   - **coche verte** (« All checks have passed ») : cliquez **Merge pull request**, puis **Confirm merge**. Le site est reconstruit et republié tout seul ; vérifiez ensuite que **Actions › Publier le site** est vert et que le site s'affiche bien ;
   - **croix rouge** : n'acceptez pas. Cliquez **Details** pour voir l'étape en erreur ; si c'est l'audit Lighthouse, relancez-le une fois (**Re-run jobs**, lenteur passagère possible). Si l'erreur persiste, laissez la proposition ouverte et demandez de l'aide (capture de l'erreur).
3. **Mise à jour majeure** : ne l'acceptez pas seul, même avec une coche verte. Faites-la vérifier (le site complet doit être relu : affichage, formulaire, calendriers). Vous pouvez aussi la fermer (**Close pull request**) : Dependabot la reproposera.
4. En cas de doute après une acceptation : **Revenir en arrière** ci-dessus (GitHub Desktop › History › Revert changes in commit).

Ne modifiez pas une proposition de Dependabot vous-même. Si deux propositions touchent le même fichier, acceptez la première : Dependabot met la seconde à jour tout seul (quelques minutes).

---

## Revenir en arrière

Tout l'historique est conservé par GitHub.

- **Un fichier** : ouvrez-le sur github.com › **History** (en haut à droite) › choisissez la version voulue › **⋯** › **View file** › copiez le contenu › revenez au fichier actuel (sur la branche `main`) › crayon ✏️ › collez › **Commit changes**.
- **Une photo supprimée** : **History** du dossier `photos/` › ouvrez la modification › **Browse files** › téléchargez la photo › renvoyez-la.
- Pour revenir en arrière sur un ensemble de modifications, GitHub Desktop propose **History › clic droit › Revert changes in commit**.

## Demander de l'aide

Transmettez :

1. une capture de l'écran d'erreur (page de l'exécution dans **Actions**, partie en rouge ou bandeau jaune) ;
2. ce que vous avez modifié juste avant ;
3. le fichier `memoire_site_papa.md` (description complète du projet) si vous faites appel à un assistant ou à un développeur.

Ne transmettez **jamais** vos liens iCal, clés Stripe, Resend ou Cloudflare : personne n'en a besoin pour vous aider. Les fichiers de workflow et la liste des noms de secrets peuvent être partagés sans risque.
