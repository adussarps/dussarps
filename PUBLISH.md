# Publication

Le site est en ligne : **https://adussarps.github.io/dussarps/**

Il est servi par GitHub Pages depuis le dépôt public `adussarps/dussarps`, branche `main`, dossier
`/ (root)`. Le site est statique : aucun build, aucune dépendance. GitHub Pages sert `index.html` tel
quel ; le fichier `.nojekyll` (présent) désactive la compilation Jekyll et fait servir les fichiers à
l'identique.

## Ce qui a été fait

```bash
cd site
git add index.html README.md PUBLISH.md assets/
git commit -m "…"
gh repo create dussarps --public --source=. --remote=origin --push
gh api -X POST repos/adussarps/dussarps/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/adussarps/dussarps/pages --jq '.html_url, .status'
```

Les quatre adresses absolues de `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`)
pointent déjà vers `https://adussarps.github.io/dussarps/`. Aucune ne contient plus `votre-compte` :

```bash
grep -c "votre-compte" index.html   # doit renvoyer 0
```

## Mettre à jour

```bash
cd site
git add -A
git commit -m "Description du changement"
git push
```

Pages reconstruit à chaque push sur `main` (une minute environ). Pour forcer une reconstruction :
`gh api -X POST repos/adussarps/dussarps/pages/builds`.

Si le site répond 404 après un premier déploiement, attendre deux à trois minutes : la première
construction est plus lente que les suivantes.

## Points à savoir

- **Nom de domaine** : possible plus tard via `Settings → Pages → Custom domain` (fichier `CNAME`
  créé automatiquement). Les quatre adresses absolues de `index.html` sont alors à remettre à jour.
- **Aperçu de partage** : `assets/acte-1926-zoom.jpg` fait 1400 × 1244 px. Les cartes de partage
  attendent plutôt du 16/9 (1200 × 630) ; l'image est donc recadrée par les réseaux sociaux, jamais
  déformée.
- **Contenu** : la règle du `README.md` s'applique — aucune personne vivante nommée, sauf les
  souches déjà publiques (BODACC/RNE ou presse locale), sans date exacte, adresse ni descendance.
- **Images** : 5,8 Mo dans `assets/`, 173 Mo dans `archives/` — sous la limite de 1 Go par site
  et de 100 Mo par fichier.
- **Dépôt privé** : Pages sur dépôt privé demande un plan payant. Sur un compte gratuit, l'API
  renvoie `422`. Le dépôt actuel est public, la question ne se pose pas.
