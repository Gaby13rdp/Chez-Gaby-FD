# 12 — Cloudflare, nom de domaine chezgaby.fr et adresse contact@chezgaby.fr

*Mis à jour le 1er décembre 2026 d'après les écrans Cloudflare et IONOS de cette date. Cloudflare modifie régulièrement ses menus : les noms des boutons peuvent changer, mais la logique reste la même.*

Ce mémo décrit le passage du site de GitHub Pages à **Cloudflare**, avec l'adresse définitive **https://chezgaby.fr**, et la création de l'adresse **contact@chezgaby.fr**, renvoyée vers une boîte Gmail. L'opération a été faite le 1er décembre 2026. Le mémo sert désormais à la refaire, la vérifier ou la modifier : changer la boîte qui reçoit les e-mails, renouveler la clé d'accès, revenir en arrière.

Tout est gratuit, hors renouvellement annuel du domaine chez IONOS. Comptez une heure d'actions, plus l'activation du domaine après le changement des serveurs de noms : 10 minutes en pratique, jusqu'à 48 h au pire.

**Ordre à respecter** : A (Cloudflare) → B (serveurs de noms IONOS) → C (relier le domaine) → D (adresse e-mail) → E (arrêter GitHub Pages). Le site reste en ligne pendant toute l'opération.

Déjà prêt dans le dépôt : `wrangler.jsonc` (nom du site chez Cloudflare : `chez-gaby`), les en-têtes de sécurité et de cache (`_headers`, créés à chaque construction) et les commentaires de `config/site.yml`.

> **Adresse du site : automatique ou écrite ?** Sur GitHub Pages, l'adresse est détectée toute seule (`url: ""`). Sur Cloudflare, elle doit être **écrite** dans `config/site.yml` > `url`. C'est elle qui sert aux liens de partage, au plan du site et à l'adresse « canonique » lue par Google. Les étapes A6 et C4 indiquent quoi écrire.

> **Menu de gauche introuvable ?** Sur un écran étroit ou zoomé, Cloudflare masque le menu des rubriques du domaine (DNS, SSL/TLS, Rules, Email…). Dézoomez (**Ctrl** et **−**), agrandissez la fenêtre, ou passez par les liens de la page d'accueil du domaine, par exemple le lien **SSL/TLS**.

---

## État de la configuration (1er décembre 2026)

| Élément | Valeur |
|---|---|
| Adresse du site | **https://chezgaby.fr** (`www` et `http://` redirigés vers elle) |
| Adresse technique Cloudflare | `https://chez-gaby.gd13rdp.workers.dev` : **coupée depuis le 1er décembre 2026** (`"workers_dev": false` dans `wrangler.jsonc`) pour qu'il n'existe qu'une adresse du site |
| Domaine | acheté et renouvelé chez **IONOS** ; DNS géré par **Cloudflare** (offre Free) |
| Serveurs de noms | `chip.ns.cloudflare.com`, `desi.ns.cloudflare.com` (anciens, chez IONOS : `ns1039.ui-dns.biz`, `ns1073.ui-dns.org`, `ns1120.ui-dns.de`, `ns1123.ui-dns.com`) |
| Redirections | règle « Redirect from WWW to root » (301) ; **Always Use HTTPS** activé ; HSTS volontairement désactivé |
| E-mail | `contact@chezgaby.fr` → `gd13rdp@gmail.com` (Email Routing) ; catch-all désactivé |
| Secrets GitHub | `CLOUDFLARE_API_TOKEN` (modèle « Edit Cloudflare Workers », sans expiration), `CLOUDFLARE_ACCOUNT_ID` |
| GitHub Pages | arrêté (« Unpublish site ») le 1er décembre 2026 |

---

## Partie A — Publier le site sur Cloudflare (adresse provisoire)

**A1. Créer le compte.** Allez sur [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up), créez un compte gratuit et validez l'e-mail reçu.

**A2. Obtenir votre sous-domaine.** Dans le menu de gauche, ouvrez une fois **Workers & Pages** (selon l'affichage : *Compute (Workers)* › *Workers & Pages*). Cloudflare vous attribue une adresse du type `VOTRE-SOUS-DOMAINE.workers.dev`. Ici, c'est `gd13rdp.workers.dev`, d'où l'adresse provisoire `chez-gaby.gd13rdp.workers.dev`.

**A3. Créer la clé d'accès (pour GitHub).** Icône de profil en haut à droite › **Profile** › **API Tokens** › **Create Token**. L'écran **Create token** n'a plus de bouton « Use template » : les modèles sont maintenant la liste **Policies**.

1. **Token name** : un nom pour vous y retrouver, par exemple `GitHub Chez Gaby`.
2. **Policies** : cliquez sur **Edit Cloudflare Workers** (13 permissions), et rien d'autre. Trois blocs apparaissent :
   - **Zone policy** : dans la 2e case, remplacez **Specific zone** par **All zones from an account**, puis choisissez votre compte. Sans cela, le message rouge « Choose a zone resource » s'affiche.
   - **Account policy** : à droite de **Include**, remplacez **Select…** par votre compte.
   - **User policy** (User Details Read, Memberships Read) : rien à faire.

   Ne touchez pas aux permissions déjà cochées (Developer Platform, Account & Billing…) : ce sont celles du modèle.
3. **Token expiration** : **No expiration**. Avec une durée limitée, la publication tomberait en panne à l'échéance (voir « Renouveler la clé d'accès » plus bas).
4. **Client IP address filtering** : laissez **vide**. Les machines de GitHub changent d'adresse à chaque publication.
5. **Continue to summary** › **Create Token**. Copiez la clé affichée dans un endroit sûr, temporairement : elle ne sera plus jamais montrée.

> **« Continue to summary » ne fait rien ?** Une case obligatoire est vide, le plus souvent le **Token name** (tout en haut) ou le compte de l'**Account policy**. Un message d'erreur peut aussi s'afficher en haut de la page.

**A4. Relever l'identifiant du compte.** **Workers & Pages** › colonne de droite, ou page d'accueil d'un domaine › colonne de droite, rubrique **API** : **Account ID** › icône de copie.

**A5. Donner ces deux informations à GitHub (secrets).** Sur github.com, dépôt `Chez-Gaby-FD` › **Settings** › **Secrets and variables** › **Actions** › **New repository secret** :

| Name (nom exact) | Secret (valeur) |
|---|---|
| `CLOUDFLARE_API_TOKEN` | la clé de l'étape A3 |
| `CLOUDFLARE_ACCOUNT_ID` | l'identifiant de l'étape A4 |

Cliquez **Add secret** à chaque fois. Ensuite, **effacez la copie temporaire de la clé**.

**A6. Basculer la publication.** Dans `config/site.yml` (Pages CMS › Réglages, ou crayon ✏️ sur github.com), modifiez deux lignes :

```yaml
url: "https://chez-gaby.gd13rdp.workers.dev"
hebergeur: cloudflare
```

Enregistrez (**Commit changes**).

**A7. Attendre la publication.** Onglet **Actions** › **Publier le site** : la coche verte apparaît en 3 à 6 minutes. En cas de croix rouge « Secrets Cloudflare manquants », vérifiez l'orthographe des deux noms de l'étape A5.

**A8. Vérifier.** Ouvrez `https://chez-gaby.gd13rdp.workers.dev` et contrôlez (si vous refaites un jour cette partie A : l'adresse technique est désactivée par `"workers_dev": false` dans `wrangler.jsonc` ; mettez `true` le temps des essais) :

- l'accueil, la liste des logements, une fiche logement (photos, calendrier, carte de réservation) ;
- **la carte** : sur une fiche logement, descendez jusqu'à « Emplacement » ; le plan apparaît tout seul avec le cercle bleu de la zone ;
- une page qui n'existe pas (par exemple `/test`) affiche la page « 404 » du site.

Dans **Workers & Pages** › **chez-gaby** › **Settings**, les messages « … cannot be added to a Worker that only has static assets » sont normaux : le site n'est fait que de fichiers.

Tant que la partie E n'est pas faite, GitHub Pages fonctionne en parallèle : rien n'est cassé si une vérification échoue, il suffit de remettre `hebergeur: github-pages`.

---

## Partie B — Confier le domaine chezgaby.fr à Cloudflare (chez IONOS)

Le domaine reste acheté et renouvelé chez IONOS. Seule sa « gestion technique » (les serveurs de noms, ou DNS) passe chez Cloudflare.

**B1. Ajouter le domaine dans Cloudflare.** Accueil du compte › **Domains** › **Add domain**. Sur l'écran **Connect your domain** :

- **Domain name** : `chezgaby.fr` ;
- **I monetize pages that serve ads** : décoché (le site n'a pas de publicité) ;
- **Search** : **Allow**. C'est indispensable : ce réglage concerne les robots des moteurs de recherche, donc la présence dans Google ;
- **Agents** et **Personal Agents** : **Allow**. Ce sont les assistants qui cherchent ou réservent pour le compte d'un voyageur ;
- **Training** : choix personnel. Il s'agit des robots qui collectent des textes pour entraîner des IA. **Allow** est sans effet sur le site ; choisissez **Disallow** si vous préférez que textes et photos n'y servent pas. Ne bloquez jamais **Search** ;
- **Enable Bot Preference Sync** : activé. Cloudflare n'ajoute des consignes en tête du `robots.txt` du site que si un réglage est sur « bloquer » ou *Disallow*, et il ne supprime jamais celles du site ;
- **Import DNS records** : **Automatic**.

Continuez, puis choisissez l'offre **Free**.

**B2. Relire les enregistrements DNS (écran « Review your DNS records »).** Cloudflare affiche ce qu'il a trouvé chez IONOS. Le domaine ne servant à rien jusque-là (ni site ni boîte mail IONOS), **supprimez toutes les lignes** : **Delete** sur chaque ligne, ou cases à cocher puis suppression groupée. Le 1er décembre 2026, il y en avait 8 :

| Type | Nom | Rôle chez IONOS |
|---|---|---|
| A, AAAA | `chezgaby.fr` | page d'attente : bloquerait l'étape C1 |
| MX (×2) | `chezgaby.fr` | messagerie IONOS : remplacée à l'étape D |
| TXT `v=spf1 … ionos …` | `chezgaby.fr` | autorisation d'envoi IONOS : un domaine n'en a qu'une, celle de Cloudflare viendra à l'étape D |
| CNAME | `autodiscover`, `_dmarc`, `_domainconnect` | réglages automatiques IONOS, inutiles chez Cloudflare |

Une liste vide est normale : Cloudflare recrée ce qu'il faut aux étapes C1 et D. Ignorez le message bleu sur le sous-domaine `www`, qui sera réglé à l'étape C1. Cliquez ensuite **Continue to activation**.

> Ne supprimez rien dans la liste DNS d'IONOS (Domaines & SSL › chezgaby.fr › onglet DNS). Elle cesse de servir dès l'étape B5, et la garder permet de revenir en arrière.

**B3. Noter les deux serveurs de noms Cloudflare.** L'écran **Update your nameservers to activate Cloudflare** les affiche. Pour ce domaine : `chip.ns.cloudflare.com` et `desi.ns.cloudflare.com`. Les quatre serveurs IONOS barrés en rouge sont ceux à remplacer. Gardez cette page ouverte.

**B4. Vérifier le DNSSEC chez IONOS (avant tout changement).** Chez IONOS, le DNSSEC fait partie de l'option payante « Protection de domaine ». Si la page du domaine propose de la **commander**, c'est que le DNSSEC n'est pas activé : c'était le cas ici. S'il était activé, il faudrait le désactiver et attendre la confirmation avant B5, sinon le domaine peut devenir injoignable pendant plusieurs jours. Ne commandez ni « DNS Pro » ni « Protection de domaine ».

**B5. Remplacer les serveurs de noms chez IONOS.**

1. [ionos.fr](https://www.ionos.fr) › **Menu** › **Domaines & SSL** › cliquez sur `chezgaby.fr`.
2. Onglet **Serveur de noms** (entre « Transfert et renouvellement » et « DNS ») › **Modifier les serveurs de noms**.
3. Choisissez les **serveurs de noms personnalisés** : champ 1 `chip.ns.cloudflare.com`, champ 2 `desi.ns.cloudflare.com`, champs 3 et 4 **vides**.
4. **Enregistrer**. IONOS confirme « Le serveur de nom a été modifié avec succès » et précise que sa propre zone DNS sera désactivée : c'est normal.
5. Contrôle : l'onglet **Serveur de noms** n'affiche plus que les deux serveurs Cloudflare, de type « Personnalisé ». Leur ordre n'a pas d'importance.

Sur la page du domaine, ignorez **Certificat SSL › Activer** (Cloudflare fournit le HTTPS gratuitement) et **Créez une adresse e-mail** (boîte payante ; l'adresse viendra de l'étape D). Pour revenir en arrière : onglet **Serveur de noms** › **Réinitialiser les serveurs de noms**.

**B6. Confirmer dans Cloudflare.** Revenez à la page de B3 et cliquez **I updated my nameservers** (anciennement « Check nameservers now »). Ignorez la recommandation **Only allow Cloudflare IP addresses at your origin** : le site est hébergé chez Cloudflare, il n'y a pas de serveur « d'origine ».

Cloudflare envoie ensuite un e-mail « Our network is now boosting chezgaby.fr's speed and security ». Il est arrivé en 10 minutes le 1er décembre 2026, mais cela peut prendre jusqu'à 48 h. Le domaine apparaît alors **Active** dans **Domains**. Les suggestions de cet e-mail (Workers, vitesse, sécurité, blocage des robots d'IA) sont inutiles pour ce site.

> La page d'accueil du domaine peut afficher encore quelque temps « Waiting for your registrar to propagate your new nameservers » alors que le domaine est actif : c'est un affichage en retard. Cliquez **Check nameservers now** ou revenez plus tard. Seuls l'e-mail et l'état **Active** de la liste font foi.

---

## Partie C — Relier chezgaby.fr au site

**C1. Ajouter le domaine au site.** **Workers & Pages** › **chez-gaby** › onglet **Domains** (les domaines ne sont plus dans **Settings**) › section **Custom Domains and Routes** › **+ Add Domain** (pas « Add Route ») :

1. fenêtre **Connect domain** : cliquez sur **chezgaby.fr** (pas sur « Purchase Domain ») ;
2. **Subdomain (optional)** : laissez **vide** pour le domaine principal ; **Enable for** : **Production** › **Add domain** ;
3. recommencez avec **Subdomain** : `www`.

Les lignes `chezgaby.fr` et `www.chezgaby.fr` (type Production, zone chezgaby.fr) apparaissent. Cloudflare crée lui-même les enregistrements DNS et les certificats HTTPS en quelques minutes. Sur la page d'accueil du domaine, la rubrique **Connected Workers** affiche `chez-gaby`.

> Message « hostname already has externally managed DNS records » : un ancien enregistrement `A`/`CNAME` existe encore (étape B2). Supprimez-le dans **DNS › Records**, puis recommencez.

**C2. Rediriger www vers l'adresse sans www.** **Domains** › **chezgaby.fr** › menu du domaine : **Rules** › **Overview** › **Rule templates** › carte **Redirect from WWW to root** › **Create from template**. Attention à ne pas prendre **Redirect from root to WWW**, qui fait l'inverse.

Vérifiez les réglages, sans rien changer :

- **Wildcard pattern**, **Request URL** : `https://www.*` ;
- **Target URL** : `https://${1}` ; **Status code** : **301 - Permanent Redirect** ;
- **Preserve query string** : coché.

Cliquez **Deploy** (pas « Save as Draft », qui ne serait pas actif). Vous pouvez ignorer l'encadré sur les « POST requests ».

Si l'avertissement « This rule may not apply to your traffic » apparaît, gardez **Ignore and deploy rule anyway** › **Deploy rule**. L'outil ne reconnaît pas l'adresse `www` créée à l'étape C1 (un enregistrement spécial des Workers), mais le trafic passe bien par Cloudflare. Ne choisissez pas **Create a new proxied DNS record** : il entrerait en conflit avec celui de C1.

Résultat : **Redirect Rules** › **Single Redirects** contient une règle, interrupteur activé. Ainsi `https://www.chezgaby.fr/…` renvoie vers `https://chezgaby.fr/…`. Le modèle « Redirect from HTTP to HTTPS » est inutile : l'étape C3 s'en charge.

**C3. Forcer le HTTPS.** **SSL/TLS** › **Edge Certificates** › **Always Use HTTPS** : **On**. Les adresses `http://` deviennent `https://`, y compris pour `www`. L'avertissement sur les « redirect loops » ne concerne que les sites hébergés sur leur propre serveur.

Laissez **HTTP Strict Transport Security (HSTS)** désactivé. Il oblige les navigateurs des visiteurs à n'utiliser que HTTPS pendant des mois, ce qui est difficile à annuler en cas de changement d'hébergeur ou de sous-domaine sans certificat. « Always Use HTTPS » suffit.

**C4. Écrire l'adresse définitive.** Dans `config/site.yml` :

```yaml
url: "https://chezgaby.fr"
```

Enregistrez, attendez la coche verte de **Publier le site**, puis testez :

- `https://chezgaby.fr` affiche le site ;
- `https://www.chezgaby.fr` et `http://chezgaby.fr` sont redirigés vers `https://chezgaby.fr` ;
- la carte s'affiche sur une fiche logement.

L'adresse `chez-gaby.gd13rdp.workers.dev` a d'abord servi aux essais ; elle est coupée depuis le 1er décembre 2026 (`"workers_dev": false` dans `wrangler.jsonc`), pour que le site n'existe qu'à une seule adresse. Pour la rouvrir le temps d'un dépannage : remplacez `false` par `true` dans `wrangler.jsonc` et enregistrez (le site est republié tout seul).

---

## Partie D — L'adresse contact@chezgaby.fr (renvoyée vers Gmail)

IONOS n'inclut pas de boîte mail avec ce domaine. On utilise donc **Cloudflare Email Routing** (gratuit), qui **reçoit** les messages adressés à `contact@chezgaby.fr` et les **renvoie** vers la boîte de votre choix.

**D1. Activer le renvoi.** Domaine `chezgaby.fr` › menu du domaine : **Email** › **Email Routing**.

- **Si Cloudflare propose Get started / Enable Email Routing**, suivez l'assistant : adresse `contact`, destination `gd13rdp@gmail.com`, vérification dans Gmail, puis **Add records and enable**.
- **Sinon** (cas du 1er décembre 2026), Email Routing est déjà activé. Le **Configuration summary** indique **Routing status : Syncing** et **DNS records : Locked** : les enregistrements `MX` et `TXT` ont été ajoutés et sont protégés par Cloudflare. Il reste deux réglages :
  1. **Destination addresses** (bouton en haut à droite) › saisissez `gd13rdp@gmail.com` › **Add address**. Dans Gmail (ou les spams), ouvrez l'e-mail de Cloudflare › **Verify email address**. État attendu : **Verified**.
  2. Onglet **Routing rules** › **+ Create routing rule** › **Email pattern** : `contact` @ `chezgaby.fr` ; **Action** : *Send to an email* ; **Destination** : `gd13rdp@gmail.com` › **Save**. La ligne `contact@chezgaby.fr` apparaît avec l'état **Active**.

Laissez la ligne **Catch-all** sur **Drop** / **Disabled** : seule `contact@` fonctionne, ce qui évite le spam envoyé à des adresses inventées. Ignorez **Add a destination Worker**. Dans **Overview**, **Routing status** passe de *Syncing* à **Enabled** en quelques minutes.

**D2. Tester.** Depuis une autre adresse (téléphone, adresse d'un proche), écrivez à `contact@chezgaby.fr`. Le message arrive dans Gmail en moins d'une minute ; regardez les spams la première fois. Ne testez pas depuis `gd13rdp@gmail.com` lui-même : Gmail range alors souvent le message dans « Messages envoyés », et on croit à tort que le renvoi ne marche pas. En cas de problème, l'onglet **Activity log** indique ce qui est arrivé au message.

**D3. Changer la boîte qui reçoit (à tout moment, 2 minutes).**

1. **Destination addresses** › saisissez la nouvelle adresse › **Add address**. Elle reçoit un e-mail : cliquez **Verify email address**.
2. Onglet **Routing rules** › ligne `contact@chezgaby.fr` › **⋯** › **Edit** › choisissez la nouvelle destination › **Save**.

Pour créer d'autres adresses (par exemple `reservation@chezgaby.fr`) : **+ Create routing rule**. Pour supprimer l'ancienne destination une fois le changement fait : **Destination addresses** › **⋯** › **Delete**.

**D4. Afficher contact@chezgaby.fr sur le site.** Quand le test D2 est concluant, dans `config/site.yml` :

```yaml
contact:
  email: "contact@chezgaby.fr"
```

Ne touchez pas aux autres lignes de `contact` (téléphone, WhatsApp…). Les boutons « E-mail » et le formulaire de demande utilisent cette adresse. Si vous activez plus tard Web3Forms (docs/02), demandez la clé avec `contact@chezgaby.fr` : les demandes arriveront aussi dans Gmail.

**D5. Répondre aux voyageurs : ce que change Gmail en janvier 2027.** Email Routing ne fait que **recevoir**. Quand vous répondez depuis Gmail, le voyageur voit l'adresse Gmail comme expéditeur. La fonction Gmail « Envoyer des e-mails en tant que » (répondre avec une autre adresse) n'acceptera plus les adresses extérieures à partir de **janvier 2027** pour les comptes Gmail personnels, et les nouvelles configurations sont déjà restreintes : inutile de la mettre en place. Trois possibilités :

1. **Répondre depuis Gmail** (gratuit, conseillé pour commencer) : le voyageur écrit à `contact@chezgaby.fr`, vous répondez depuis `gd13rdp@gmail.com`. Signez vos réponses « Chez Gaby » pour qu'il fasse le lien.
2. **Une petite boîte mail payante liée au domaine** (IONOS, Infomaniak, Proton, Zoho…, quelques euros par mois) pour envoyer *et* recevoir avec `contact@chezgaby.fr`. Le fournisseur indiquera des enregistrements `MX` à saisir dans Cloudflare (**DNS › Records**) à la place de ceux d'Email Routing.
3. **Google Workspace** (payant) : une vraie adresse `contact@chezgaby.fr` dans l'interface Gmail.

---

## Partie E — Arrêter GitHub Pages

**Pourquoi.** Depuis le passage à `hebergeur: cloudflare`, chaque publication part uniquement vers Cloudflare. La copie GitHub Pages (`gaby13rdp.github.io/Chez-Gaby-FD`) n'est plus mise à jour : elle resterait figée, avec de vieilles disponibilités (dates prises affichées libres), d'anciens prix et l'ancienne adresse de contact. Deux copies du même site gêneraient aussi Google une fois le site en mode réel.

**Comment.** Une fois `https://chezgaby.fr` vérifié (étape C4) : dépôt sur github.com › **Settings** › **Pages** › à droite du message « Your site is live at… », cliquez **⋯** › **Unpublish site**.

L'adresse `gaby13rdp.github.io/Chez-Gaby-FD` cesse alors de répondre. Aucune redirection n'est nécessaire, puisqu'elle n'a pas été diffusée. Le dépôt, ses automatismes (publication, calendriers, photos) et Pages CMS continuent de fonctionner normalement. C'est réversible : **Settings** › **Pages** › **Source : GitHub Actions**.

---

## Renouveler la clé d'accès Cloudflare

Si la clé est perdue ou divulguée, ou si **Publier le site** échoue avec une erreur d'authentification Cloudflare :

1. Créez une nouvelle clé (étape A3).
2. github.com › **Settings** › **Secrets and variables** › **Actions** › `CLOUDFLARE_API_TOKEN` › ✏️ › collez la nouvelle clé › **Update secret**. Effacez ensuite la copie temporaire.
3. Cloudflare › **Profile** › **API Tokens** › ancienne clé › **⋯** › **Delete**.
4. **Actions** › **Publier le site** › **Run workflow** pour vérifier (coche verte).

## À ne pas activer ni acheter

- **Cloudflare** : HSTS (C3), *Under Attack Mode*, restriction des adresses IP « d'origine » (B6), *Purchase Domain* / *Buy domain*, un second enregistrement `www` (C2).
- **IONOS** : DNS Pro, Protection de domaine, Certificat SSL, boîte e-mail. Le domaine seul suffit.

---

## Limites de l'offre gratuite Cloudflare

Vérifiées le 30 novembre 2026 ; nombre de règles de redirection relevé le 1er décembre 2026.

| Limite | Offre gratuite | Le site aujourd'hui |
|---|---|---|
| Fichiers par publication | 20 000 | environ 900 |
| Taille d'un fichier | 25 Mio | moins de 0,3 Mio |
| Visites des pages et photos (fichiers statiques) | gratuites et illimitées | — |
| Règles de redirection (Single Redirects) | 10 | 1 |
| Renvoi d'e-mails (Email Routing) | gratuit | 1 adresse |

Le site n'utilise aucun « script » Cloudflare payant, uniquement des fichiers statiques. Le service de paiement facultatif (docs/07) est séparé et a ses propres limites.

## En cas de problème

- **Croix rouge dans Actions** : ouvrez l'étape en rouge ; le message est en français (docs/09-depannage.md).
- **« Continue to summary » sans effet (A3)** : le **Token name** ou le compte de l'**Account policy** est vide.
- **Le domaine reste « Pending » après 48 h** : chez IONOS, onglet **Serveur de noms**, vérifiez que seuls `chip` et `desi.ns.cloudflare.com` figurent (B5) et que le DNSSEC n'est pas activé (B4).
- **« Waiting for your registrar… » alors que le domaine est Active** : simple affichage en retard (B6).
- **Page « This site can't be reached » sur chezgaby.fr** : les certificats HTTPS sont peut-être en cours de création (C1). Patientez 15 minutes.
- **www ne redirige pas** : **Rules** › **Redirect Rules** : la règle doit être activée (C2), et `www.chezgaby.fr` doit figurer dans l'onglet **Domains** de **chez-gaby** (C1).
- **E-mails non reçus** : **Email › Email Routing** › **Overview** : *Routing status* doit être **Enabled** et la destination **Verified**. Consultez l'onglet **Activity log** et les spams de Gmail.
- **Revenir à GitHub Pages** : à n'envisager qu'avec de l'aide. Il faudrait réactiver Pages (partie E), remettre `hebergeur: github-pages` et `url: ""`, et `chezgaby.fr` continuerait d'afficher la dernière version publiée sur Cloudflare.
