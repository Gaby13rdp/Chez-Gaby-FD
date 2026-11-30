# 12 — Cloudflare, nom de domaine chezgaby.fr et adresse contact@chezgaby.fr

Ce mémo pas à pas fait passer le site de GitHub Pages (`gaby13rdp.github.io/Chez-Gaby-FD`) à **Cloudflare**, avec l'adresse définitive **https://chezgaby.fr**, puis crée l'adresse **contact@chezgaby.fr**, renvoyée vers une boîte Gmail.

Tout est gratuit (hors renouvellement annuel du domaine chez IONOS). Comptez une heure d'actions, plus un délai d'attente technique (de quelques minutes à 48 h) après le changement des serveurs de noms.

**Ordre à respecter** : A (Cloudflare) → B (serveurs de noms IONOS) → C (relier le domaine) → D (adresse e-mail) → E (arrêter GitHub Pages). Le site reste en ligne pendant toute l'opération.

Déjà prêt dans le dépôt : `wrangler.jsonc` (nom du site chez Cloudflare : `chez-gaby`), les en-têtes de sécurité et de cache (`_headers`, créés à chaque construction), et les commentaires de `config/site.yml`.

> **Adresse du site : automatique ou écrite ?** Sur GitHub Pages, l'adresse est détectée toute seule (`url: ""`). Sur Cloudflare, elle doit être **écrite** dans `config/site.yml` > `url` : c'est elle qui sert aux liens de partage, au plan du site et à l'adresse « canonique » lue par Google. Les étapes A6 et C4 indiquent quoi écrire.

---

## Partie A — Publier le site sur Cloudflare (adresse provisoire)

**A1. Créer le compte.** Allez sur [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up), créez un compte gratuit et validez l'e-mail reçu.

**A2. Obtenir votre sous-domaine.** Dans le menu de gauche, ouvrez une fois **Workers & Pages** (en anglais : *Compute (Workers)* › *Workers & Pages* selon l'affichage). Cloudflare vous attribue une adresse du type `VOTRE-SOUS-DOMAINE.workers.dev` : notez-la.

**A3. Créer la clé d'accès (pour GitHub).** Icône de profil en haut à droite › **Profile** › **API Tokens** › **Create Token** › modèle **Edit Cloudflare Workers** › **Use template** › en bas : **Continue to summary** › **Create Token**. Copiez la clé affichée (elle ne sera plus jamais montrée) dans un endroit sûr, temporairement.

**A4. Relever l'identifiant du compte.** Page d'accueil du compte, ou **Workers & Pages** › colonne de droite : **Account ID** › **Copy**.

**A5. Donner ces deux informations à GitHub (secrets).** Sur github.com, dépôt `Chez-Gaby-FD` › **Settings** › **Secrets and variables** › **Actions** › **New repository secret** :

| Name (nom exact) | Secret (valeur) |
|---|---|
| `CLOUDFLARE_API_TOKEN` | la clé de l'étape A3 |
| `CLOUDFLARE_ACCOUNT_ID` | l'identifiant de l'étape A4 |

Cliquez **Add secret** à chaque fois. Ensuite, effacez la copie temporaire de la clé.

**A6. Basculer la publication.** Dans `config/site.yml` (Pages CMS › Réglages, ou crayon ✏️ sur github.com), modifiez deux lignes :

```yaml
url: "https://chez-gaby.VOTRE-SOUS-DOMAINE.workers.dev"
hebergeur: cloudflare
```

Enregistrez (**Commit changes**).

**A7. Attendre la publication.** Onglet **Actions** › **Publier le site** : coche verte en 3 à 6 minutes. En cas de croix rouge « Secrets Cloudflare manquants », vérifiez l'orthographe des deux noms de l'étape A5.

**A8. Vérifier.** Ouvrez `https://chez-gaby.VOTRE-SOUS-DOMAINE.workers.dev` :

- l'accueil, la liste des logements, une fiche logement (photos, calendrier, carte de réservation) ;
- **la carte** : sur une fiche logement, descendez jusqu'à « Emplacement » : le plan apparaît tout seul avec le cercle bleu de la zone ;
- une page qui n'existe pas (ex. `/test`) affiche la page « 404 » du site.

GitHub Pages fonctionne toujours en parallèle à ce stade : rien n'est cassé si une vérification échoue (il suffit de remettre `hebergeur: github-pages`).

---

## Partie B — Confier le domaine chezgaby.fr à Cloudflare (chez IONOS)

Le domaine reste acheté et renouvelé chez IONOS ; seule sa « gestion technique » (les serveurs de noms, ou DNS) passe chez Cloudflare.

**B1. Ajouter le domaine dans Cloudflare.** Page d'accueil du compte › **Add a domain** (ou **+ Add** › **Connect a domain**) › saisissez `chezgaby.fr` › laissez **Quick scan for DNS records** › **Continue** › choisissez l'offre **Free** (en bas de la liste) › **Continue**.

**B2. Relire les enregistrements DNS proposés.** Cloudflare affiche ce qu'il a trouvé chez IONOS. Comme le domaine ne sert encore à rien (pas de site, pas de boîte mail IONOS) :

- **supprimez** les lignes de type `A`, `AAAA` ou `CNAME` dont le nom est `chezgaby.fr` (ou `@`) ou `www` : c'est la page d'attente IONOS, elle empêcherait de relier le site à l'étape C1 (icône **Edit** › **Delete**) ;
- s'il y a des lignes `MX` (messagerie IONOS), supprimez-les aussi : l'étape D les remplacera.

Puis **Continue to activation**.

**B3. Noter les deux serveurs de noms Cloudflare.** Cloudflare affiche deux adresses du type `xxxx.ns.cloudflare.com` et `yyyy.ns.cloudflare.com`. Gardez cette page ouverte.

**B4. Vérifier le DNSSEC chez IONOS (avant tout changement).** Connectez-vous sur [ionos.fr](https://www.ionos.fr) › **Menu** › **Domaines & SSL** › cliquez sur `chezgaby.fr`. Si une rubrique **DNSSEC** indique « activé », désactivez-la d'abord et attendez la confirmation (sinon le domaine peut devenir injoignable pendant plusieurs jours). S'il n'est pas activé, passez à B5.

**B5. Remplacer les serveurs de noms chez IONOS.**

1. **Menu** › **Domaines & SSL**.
2. Sur la ligne `chezgaby.fr`, colonne **Actions** : cliquez l'**icône d'engrenage ⚙️**.
3. Choisissez **Serveurs de noms** (ou *Name Server*).
4. Cochez **Utiliser des serveurs de noms personnalisés** (ou *Use Custom Name Servers*).
5. **Serveur de noms 1** : collez la 1re adresse Cloudflare ; **Serveur de noms 2** : la 2e. Laissez les champs 3 et 4 **vides** (effacez-les s'ils sont remplis).
6. **Enregistrer**.

IONOS prévient que le changement peut prendre jusqu'à 48 h. Pour revenir en arrière : même écran, **Réinitialiser les paramètres**.

**B6. Confirmer dans Cloudflare.** Revenez à la page de B3 › **Check nameservers now**. L'activation prend en général moins d'une heure (parfois jusqu'à 48 h) ; Cloudflare envoie un e-mail « … is now active on a Cloudflare Free plan ». Le domaine apparaît alors **Active** dans la liste.

---

## Partie C — Relier chezgaby.fr au site

**C1. Ajouter le domaine au site.** **Workers & Pages** › cliquez sur **chez-gaby** › onglet **Settings** › section **Domains & Routes** › **+ Add** › **Custom domain** › saisissez `chezgaby.fr` › **Add domain**. Recommencez avec `www.chezgaby.fr`. Cloudflare crée lui-même les enregistrements DNS et les certificats HTTPS (quelques minutes ; l'état passe à **Active**).

> Message « hostname already has externally managed DNS records » : un ancien enregistrement `A`/`CNAME` existe encore (étape B2). Supprimez-le dans **DNS › Records**, puis recommencez.

**C2. Rediriger www vers l'adresse sans www.** Cliquez sur le domaine `chezgaby.fr` › **Rules** › **Overview** › **Templates** › **Redirect from WWW to root** (ou *Redirect from WWW to Root [Template]*) › **Use template** › vérifiez :

- quand la requête correspond à : `https://www.*` (*Wildcard pattern*) ;
- alors : URL cible `https://${1}`, code **301**, **Preserve query string** coché ;

› **Deploy**. Ainsi `https://www.chezgaby.fr/…` renvoie vers `https://chezgaby.fr/…`.

**C3. Forcer le HTTPS.** Domaine `chezgaby.fr` › **SSL/TLS** › **Edge Certificates** › **Always Use HTTPS** : **On**. (Les adresses `http://` deviennent `https://`, y compris pour `www`.)

**C4. Écrire l'adresse définitive.** Dans `config/site.yml` :

```yaml
url: "https://chezgaby.fr"
```

Enregistrez, attendez la coche verte de **Publier le site**, puis testez : `https://chezgaby.fr` (le site), `https://www.chezgaby.fr` et `http://chezgaby.fr` (redirigés vers `https://chezgaby.fr`), et la carte sur une fiche logement.

L'adresse `chez-gaby.….workers.dev` continue de fonctionner (c'est la même publication) ; seule `https://chezgaby.fr` est annoncée à Google.

---

## Partie D — L'adresse contact@chezgaby.fr (renvoyée vers Gmail)

IONOS n'inclut pas de boîte mail avec ce domaine : on utilise **Cloudflare Email Routing** (gratuit), qui **reçoit** les messages adressés à `contact@chezgaby.fr` et les **renvoie** vers la boîte de votre choix.

**D1. Activer le renvoi.** Domaine `chezgaby.fr` › **Email** › **Email Routing** › **Get started** (ou **Enable Email Routing**) :

1. **Custom address** : `contact` ;
2. **Destination** : `gd13rdp@gmail.com` ;
3. **Create and continue** : Cloudflare envoie un e-mail de vérification à `gd13rdp@gmail.com` › ouvrez-le dans Gmail › **Verify email address** ;
4. de retour sur Cloudflare : **Add records and enable** (Cloudflare ajoute seul les enregistrements `MX` et `TXT` nécessaires).

**D2. Tester.** Depuis une autre adresse (téléphone, adresse d'un proche), écrivez à `contact@chezgaby.fr` : le message arrive dans la boîte Gmail en moins d'une minute (pensez à regarder les spams la première fois).

**D3. Changer la boîte qui reçoit (à tout moment, 2 minutes).**

1. **Email › Email Routing** › onglet **Destination addresses** › **Add destination address** › saisissez la nouvelle adresse › elle reçoit un e-mail › cliquez **Verify email address**.
2. Onglet **Routing rules** › ligne `contact@chezgaby.fr` › **Edit** › choisissez la nouvelle destination › **Save**.

Vous pouvez aussi créer d'autres adresses (ex. `reservation@chezgaby.fr`) avec **Create address**, et supprimer l'ancienne destination une fois le changement fait.

**D4. Afficher contact@chezgaby.fr sur le site.** Quand le test D2 est concluant, dans `config/site.yml` :

```yaml
contact:
  email: "contact@chezgaby.fr"
```

Les boutons « E-mail » et le formulaire de demande utilisent cette adresse. Si vous activez plus tard Web3Forms (docs/02), demandez la clé avec `contact@chezgaby.fr` : les demandes arriveront aussi dans Gmail.

**D5. Répondre aux voyageurs : ce que change Gmail en janvier 2027.** Email Routing ne fait que **recevoir**. Quand vous répondez depuis Gmail, le voyageur voit l'adresse Gmail comme expéditeur. La fonction Gmail « Envoyer des e-mails en tant que » (répondre avec une autre adresse) n'acceptera plus les adresses extérieures à partir de **janvier 2027** pour les comptes Gmail personnels, et les nouvelles configurations sont déjà restreintes : inutile de la mettre en place. Trois possibilités :

1. **Répondre depuis Gmail** (gratuit, conseillé pour commencer) : le voyageur écrit à `contact@chezgaby.fr`, vous répondez depuis `gd13rdp@gmail.com`. Signez vos réponses « Chez Gaby » pour qu'il fasse le lien.
2. **Une petite boîte mail payante liée au domaine** (IONOS, Infomaniak, Proton, Zoho…, quelques euros par mois) pour envoyer *et* recevoir avec `contact@chezgaby.fr`. Le fournisseur indiquera des enregistrements `MX` à saisir dans Cloudflare (**DNS › Records**) à la place de ceux d'Email Routing.
3. **Google Workspace** (payant) : une vraie adresse `contact@chezgaby.fr` dans l'interface Gmail.

En attendant l'étape D, le site affiche l'adresse de l'annonce Airbnb (`config/site.yml` > `contact` > `email`).

---

## Partie E — Arrêter GitHub Pages

Une fois `https://chezgaby.fr` vérifié (étape C4) : dépôt sur github.com › **Settings** › **Pages** › à droite du message « Your site is live at… », cliquez **⋯** › **Unpublish site**.

L'adresse `gaby13rdp.github.io/Chez-Gaby-FD` cesse alors de répondre. Aucune redirection n'est nécessaire puisqu'elle n'a pas été diffusée. Le dépôt, ses automatismes (publication, calendriers, photos) et Pages CMS continuent de fonctionner normalement : la publication part désormais vers Cloudflare.

---

## Limites de l'offre gratuite Cloudflare (vérifiées le 30 novembre 2026)

| Limite | Offre gratuite | Le site aujourd'hui |
|---|---|---|
| Fichiers par publication | 20 000 | environ 900 |
| Taille d'un fichier | 25 Mio | moins de 0,3 Mio |
| Visites des pages et photos (fichiers statiques) | gratuites et illimitées | — |
| Renvoi d'e-mails (Email Routing) | gratuit | 1 adresse |

Le site n'utilise aucun « script » Cloudflare payant : uniquement des fichiers statiques. Le service de paiement facultatif (docs/07) est séparé et a ses propres limites.

## En cas de problème

- **Croix rouge dans Actions** : ouvrez l'étape en rouge, le message est en français (docs/09-depannage.md).
- **Le domaine reste « Pending » après 48 h** : chez IONOS, vérifiez que seuls les deux serveurs Cloudflare figurent (B5) et que le DNSSEC est désactivé (B4).
- **Page « This site can't be reached » sur chezgaby.fr** : les certificats HTTPS sont peut-être en cours de création (C1) : patientez 15 minutes.
- **E-mails non reçus** : **Email › Email Routing** › onglet **Overview** : l'état doit être *Routing enabled* et la destination *Verified* ; regardez les spams de Gmail.
- **Revenir à GitHub Pages** (avant l'étape E) : `hebergeur: github-pages` et `url: ""`.
