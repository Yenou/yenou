# YENOU — site statique

Version statique du site YENOU (générée depuis le projet Django, même rendu, mêmes couleurs).

## Déployer sur GitHub Pages

1. Crée un dépôt sur GitHub (ex. `yenou`).
2. Envoie le contenu de ce dossier à la racine du dépôt :
   ```bash
   git init
   git add .
   git commit -m "Site YENOU statique"
   git branch -M main
   git remote add origin https://github.com/<ton-compte>/yenou.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Source : Deploy from a branch → `main` / `/ (root)`** → Save.
4. Le site sera en ligne après une minute sur `https://<ton-compte>.github.io/yenou/`.

Tous les liens sont relatifs : le site fonctionne aussi bien dans un sous-dossier (`/yenou/`) qu'avec un domaine personnalisé.

## Structure

| Page Django            | Fichier statique                     |
|------------------------|--------------------------------------|
| `/` (splash)           | `index.html`                         |
| `/home/`               | `home/index.html`                    |
| `/service/`            | `service/index.html`                 |
| `/service/<slug>/`     | `service/<slug>/index.html`          |
| `/apropos/`            | `apropos/index.html`                 |
| `/contact/`            | `contact/index.html`                 |
| `static/`              | `static/` (CSS, JS, images)          |

## Formulaire de contact

GitHub Pages n'exécute pas de code serveur. Le formulaire garde sa validation JavaScript mais n'envoie rien
(c'était déjà le cas dans la version Django, dont la vue ne traitait pas les messages).
Pour recevoir les messages par e-mail, il suffit de remplacer l'attribut `action` du formulaire
dans `contact/index.html` par l'URL d'un service comme Formspree, et `method="get"` par `method="post"`.
