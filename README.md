# Repas de Noël · Choix du menu — valmannat.fr

Page statique permettant à chaque invité de choisir son entrée, son plat et son dessert,
avec un récap des choix et des compteurs.

## Fichiers
- `index.html` — structure de la page
- `style.css` — mise en page
- `app.js` — logique (invités, menu, choix, récap) et données à personnaliser en haut du fichier

## Hébergement gratuit avec GitHub Pages
1. Dans le dépôt, aller dans **Settings → Pages**.
2. Dans **Source**, choisir **Deploy from a branch**, puis la branche de cette PR et `/ (root)`.
3. Enregistrer : le site sera disponible sur `https://234467.github.io/valmannat/`.

## Relier le nom de domaine valmannat.fr
1. Chez le registrar du domaine (OVH, Gandi, etc.), ajouter un enregistrement **CNAME** :
   - Nom : `@` (ou `valmannat.fr`), cible : `234467.github.io.`
2. Optionnel : ajouter aussi les enregistrements A de GitHub Pages pour le domaine racine.
3. Dans **Settings → Pages** du dépôt, renseigner **Custom domain** : `valmannat.fr`, cocher **Enforce HTTPS**.

## Collecte privée des choix (mode RGPD)
Le site n'affiche jamais les choix des autres invités : chaque visiteur ne voit que **son propre** menu.
Les choix sont uniquement transmis à la feuille Google Sheets de l'organisateur (privée, visible uniquement par le compte Google propriétaire).

1. Crée une feuille sur [sheets.new](https://sheets.new) (par ex. « Choix menu valmannat »).
2. Ouvre **Extensions → Apps Script**, supprime le contenu par défaut et colle le contenu de `code.gs`.
3. Clique sur **Déployer → Nouveau déploiement** :
   - Type : **Application web**
   - Exécuter en tant que : **Moi**
   - Accès : **Tout le monde** (nécessaire pour que le site puisse écrire, mais la feuille reste privée)
4. Copie l'URL de l'application web déployée (elle commence par `https://script.google.com/macros/s/...`).
5. Dans `app.js`, colle cette URL dans la constante `SHARED_ENDPOINT` (à la place de `""`).
6. Pousse la modification (branche + pull request) : GitHub Pages redéploie automatiquement le site.

La feuille se remplit toute seule : une ligne par invité (Invité, Entrée, Plat, Dessert). L'organisateur consulte les choix uniquement dans cette feuille privée. Pour renforcer la confidentialité, vider régulièrement les lignes existantes.

## Compteurs anonymisés
La page affiche en bas une « Répartition anonymisée des choix » (nombre de choix par entrée/plat/dessert, sans aucun nom).
Après une modification de `code.gs` : dans Apps Script, colle le nouveau code, puis **Déployer → Gérer les déploiements → ✏️ modifier → Nouvelle version** (l'URL de l'application web ne change pas).

## Image de fond personnalisée
Le fond utilise `assets/fond.jpg` (voilé sombre pour garder le texte lisible ; si l'image est absente, le dégradé Noël s'affiche à la place).
Pour changer l'image : sur GitHub, **Add file → Upload files**, choisis ta photo et place-la dans `assets/fond.jpg` (photo personnelle ou image libre de droits uniquement), puis fusionne.

## Séminaire (janvier 2027)
La page affiche désormais le programme du séminaire (27–28 janvier 2027) et la liste des participants triée par nom de famille. Le choix de menu et la feuille Google Sheets ne sont plus utilisés.
