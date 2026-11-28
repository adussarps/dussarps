# Publier sur GitHub Pages

Rien n'est publié pour l'instant : le dépôt local existe, aucun dépôt distant n'a été créé.
Les commandes ci-dessous sont à exécuter plus tard, à la main.

Le site est statique : aucun build, aucune dépendance. GitHub Pages sert `index.html` tel quel.
Le fichier `.nojekyll` (déjà présent) désactive la compilation Jekyll et fait servir les fichiers
à l'identique.

## 1. Remplacer l'adresse provisoire (obligatoire avant publication)

`index.html` contient quatre adresses de remplacement, toutes en `https://votre-compte.github.io/dussarps/` :

| Ligne | Balise |
|---|---|
| `link rel="canonical"` | adresse de référence |
| `og:url` | partage Open Graph |
| `og:image` | aperçu du partage |
| `twitter:image` | aperçu du partage (X) |

Remplacer `votre-compte` par le compte GitHub et, si le dépôt ne s'appelle pas `dussarps`, `dussarps`
par son nom. Les balises de partage exigent une adresse absolue : c'est pour cela qu'elles ne
peuvent pas être relatives.

```bash
cd site
sed -i '' 's|votre-compte|MON-COMPTE|g' index.html   # macOS ; GNU sed : sed -i
grep -n "votre-compte" index.html                    # doit ne rien renvoyer
```

## 2. Variante A — dépôt public (Pages gratuit)

```bash
cd site
git init -b main                      # déjà fait
git add .
git commit -m "Page Dussarps : version publiable"
gh repo create dussarps --public --source=. --remote=origin --push
gh api -X POST repos/{owner}/dussarps/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/{owner}/dussarps/pages --jq '.html_url, .status'
```

Sans `gh`, par l'interface web :

1. **New repository** → nom `dussarps`, visibilité **Public**, sans README ni `.gitignore`.
2. Dans le dépôt local : `git remote add origin git@github.com:MON-COMPTE/dussarps.git` puis
   `git push -u origin main`.
3. **Settings → Pages → Source : Deploy from a branch → Branch : `main`, dossier `/ (root)` → Save.**
4. Le site est en ligne sous une minute à `https://MON-COMPTE.github.io/dussarps/`.

## 3. Variante B — dépôt privé

Pages sur dépôt privé demande un plan payant (GitHub Pro, Team ou Enterprise). Sur un compte
gratuit, l'activation échoue (l'API renvoie `422`) : dans ce cas, voir la variante B2.

```bash
cd site
gh repo create dussarps --private --source=. --remote=origin --push
gh api -X POST repos/{owner}/dussarps/pages -f "source[branch]=main" -f "source[path]=/"
```

### B2 — dépôt privé et pas de Pages du tout

Le dépôt reste privé, aucune page publique n'est créée. Trois façons de consulter le site :

- ouvrir `index.html` en double-cliquant (le site fonctionne sans serveur) ;
- servir le dossier localement : `python3 -m http.server 8777 --directory site` ;
- publier plus tard une copie dans un dépôt public distinct, si le contenu doit être visible.

## 4. Mettre à jour

```bash
cd site
git add -A
git commit -m "Description du changement"
git push
```

Pages reconstruit à chaque push sur `main` (une minute environ). Pour forcer une reconstruction :
`gh api -X POST repos/{owner}/dussarps/pages/builds`.

## 5. Points à savoir

- **Nom de domaine** : possible plus tard via `Settings → Pages → Custom domain` (fichier `CNAME`
  créé automatiquement). Les quatre adresses de l'étape 1 sont alors à remettre à jour.
- **Aperçu de partage** : `assets/acte-1926-zoom.jpg` fait 1400 × 1244 px. Les cartes de partage
  attendent plutôt du 16/9 (1200 × 630) ; l'image est donc recadrée par les réseaux sociaux, jamais
  déformée.
- **Contenu** : la règle du `README.md` s'applique — aucune personne vivante nommée.
- **Images** : 2,1 Mo au total, sous la limite de 1 Go par site et de 100 Mo par fichier.
