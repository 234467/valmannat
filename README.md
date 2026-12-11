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

## Mode partagé (optionnel)
Par défaut, les choix sont stockés dans le navigateur de chaque invité (mode démo).
Pour un récap partagé entre tous les invités, déployer un petit endpoint Google Apps Script
qui lit/écrit dans une feuille Google Sheets, puis renseigner son URL dans la constante
`SHARED_ENDPOINT` en haut de `app.js`.
