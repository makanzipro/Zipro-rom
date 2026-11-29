# ZIPRO ROM — première version GitHub Pages

## Contenu
- `index.html` : page principale
- `styles.css` : interface noire et bleu néon responsive
- `app.js` : recherche, filtres et ouverture des liens externes
- `games.json` : catalogue modifiable
- `assets/` : logo ZIPRO ROM et 7 jaquettes reçues

## Publier sur GitHub
1. Crée un dépôt GitHub nommé `zipro-rom` (ou le nom de ton choix).
2. Envoie tous les fichiers et le dossier `assets` à la racine du dépôt.
3. Dans le dépôt, ouvre **Settings > Pages**.
4. Choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
5. Attends la publication. GitHub affichera l'adresse du site.

## Ajouter un lien de téléchargement
Ouvre `games.json`. Pour chaque jeu, remplace la valeur vide de `downloadUrl` par un lien direct vers un fichier que tu as le droit de distribuer.

Exemple :
`"downloadUrl": "https://exemple.org/fichier-autorise.zip"`

Le bouton ouvrira alors le lien dans un nouvel onglet du navigateur. Les liens actuellement fournis pour des jeux commerciaux ne sont pas intégrés : vérifie les droits de distribution et utilise uniquement des fichiers que tu es autorisé à partager.

## Ajouter / remplacer une image
Place la nouvelle image dans `assets/`, puis modifie le champ `image` du jeu correspondant dans `games.json`, par exemple :
`"image": "assets/ma-jaquette.webp"`

## À savoir
Cette livraison est un site web mobile prêt pour GitHub Pages, pas encore un APK Android. Elle n'utilise pas encore Supabase : le catalogue est dans `games.json` et les images sont dans `assets/`. On pourra connecter Supabase dans une étape ultérieure.
