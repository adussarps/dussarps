# Dussarps — une enquête de famille

Page statique, sans dépendance ni build : `index.html`, `registres.html` et leurs images. Elle
s'ouvre en double-cliquant le fichier, ou se publie telle quelle sur GitHub Pages.

En ligne : **https://adussarps.github.io/dussarps/**

## Structure

```
index.html          l'enquête (CSS et JS inclus)
registres.html      les registres feuilletables (grilles générées, voir plus bas)
assets/             images optimisées de l'enquête (5,8 Mo)
archives/           registres entiers, page par page (173 Mo, 628 vues)
tools/              import et génération des planches de vignettes
.nojekyll           désactive la compilation Jekyll sur GitHub Pages
.gitignore          fichiers locaux ignorés (.DS_Store, *.log, exports AD40)
PUBLISH.md          état de la publication et procédure de mise à jour
```

## Sections

1. **Le point de départ** — l'acte de naissance de Georges Dussarps, 26 juin 1926, Tilh (4 E 316/24).
2. **L'arbre** — six niveaux et deux branches : les parents de Jean Dussarps (Jean Dussarps et
   Jeanne Victor) et ceux de Marie Sousleys (Jean Sousleys et Anne Duboy), tous deux non identifiés
   au-dessus, jusqu'à la génération non publiée.
3. **La chronologie** — dix jalons, 1633-2014.
4. **Les lieux** — 206 individus recensés, répartition par commune (22 communes, plus Tilh à zéro).
5. **Les orthographes** — Dessarps 129, Dussarps 72, Desarps 5, avec la règle de comptage sous le
   graphique (femmes mariées comptées sous leur nom de naissance).
6. **La liseuse** — dix-huit documents, feuilletés un par un, agrandissables au clic.
7. **Ce qui manque** — les trois trous et les cotes qui les combleraient.

`assets/acte-1729.jpg` reste dans le dossier mais n'est plus référencé par la page : la liseuse
affiche `bearn-1729-page.jpg` et `bearn-1729-zoom.jpg`, plus lisibles. Le fichier est conservé.

## Règle de publication

**Aucune personne vivante n'est nommée.** La génération suivante apparaît comme un nœud vide. Toute
personne ajoutée au site doit avoir plus de 100 ans, ou être décédée et déjà publique.

## Sources

| Cote | Contenu | Dépôt |
|---|---|---|
| 4 E 316/17 | Naissances de Tilh, 1890-1909 | AD Landes |
| 4 E 316/19 | Mariages de Tilh, 1890-1909 | AD Landes |
| 4 E 316/24 | État civil de Tilh, 1922-1927 | AD Landes |
| 6 M 105 | Recensement de 1819 | AD Landes |
| GG 1 / 5Mi479/1 | Registre paroissial de Saint-Girons-en-Béarn (1729), naissances de 1816 | AD Pyrénées-Atlantiques |

Trois cotes antérieures à 1870, non numérisées aux AD40, sont citées dans « Ce qui manque » :
`4 E 214/6` (naissances d'Ossages 1832-1869), `4 E 214/8` (mariages d'Ossages 1832-1869) et
`4 E 316/10` (mariages de Tilh 1850-1869). Les deux premières figurent aussi au pied de page.

Tous les actes cités sont librement communicables (délai de 75 ans, code du patrimoine, art. L. 213-1
et L. 213-2).

## Impression et partage

La page a une feuille `@media print` : lightbox, liseuse interactive et flèches masquées, sections
non coupées, images à leur place. La liseuse imprime le document affiché, suivi de l'inventaire des
dix-huit documents en liste — c'est ce qui évite les pages vides. `Ctrl`/`Cmd` + `P` suffit ; le
résultat tient en cinq pages A4.

Les balises `og:` et `twitter:` pointent vers l'adresse publique. Elles sont absolues : à remettre à
jour si le nom du dépôt ou le domaine changent (voir `PUBLISH.md`).

## Mettre à jour

- **Remplacer une image** : déposer le JPEG dans `assets/`, garder le même nom de fichier. Pour
  l'image de tête, mettre à jour les attributs `width` et `height` de la balise `<img>` si les
  dimensions changent — ils réservent la place et évitent que la page saute au chargement. Dans la
  liseuse, ce n'est pas nécessaire : la scène a une hauteur fixe.
- **Ajouter ou retirer un document de la liseuse** : modifier le tableau `DOCS` en tête de script,
  seul endroit à toucher. Le compteur, la légende, la note, le lien « Voir à la source » et
  l'inventaire imprimé en sont dérivés. Chaque entrée : `{src, alt, cote, legende, lien}` et,
  facultativement, `note` — affichée en petit sous la légende. `legende` peut porter du gras ou de
  l'italique (`<b>`, `<i>`) ; les balises sont retirées des contextes texte (aria-label, inventaire
  imprimé).
- **Ajouter un jalon** : dupliquer un `<div class="tick">` — la grille a cinq colonnes (deux
  lignes de cinq jalons), à ajuster dans `.ticks` si le nombre change (et dans les deux media
  queries qui la repassent à 2 puis 1).
- **Changer les barres** : la longueur est portée par `--w`, en pourcentage du maximum. Une barre
  vide porte la classe `empty` (Tilh, absent de l'index).

## Les registres entiers

`registres.html` feuillette les registres complets, une planche de vignettes par registre et une
visionneuse plein écran (flèches, compteur, champ « aller à la vue », Échap).

Les images vivent dans `archives/<cote>/` : `f001.jpg`… pour les pages, `thumb/t001.jpg`… pour les
vignettes, `index.tsv` pour leurs dimensions. **Les originaux des Archives départementales ne sont
jamais copiés dans le dépôt** : le script lit les fichiers là où ils sont téléchargés.

### Ajouter un registre

```bash
# 1. convertir (les fichiers source restent dans ~/Downloads)
tools/import-register.sh 4E316-19 FRAD040_4E_316_19

# 2. déclarer le registre dans tools/build-registres.py (liste REGISTERS), puis
python3 tools/build-registres.py
```

`import-register.sh <cote> <préfixe-source> [dossier-source]` :

- crée `archives/<cote>/` et `archives/<cote>/thumb/` ;
- convertit chaque page en JPEG de 1600 px de côté maximum, numéroté sur trois chiffres ;
- génère les vignettes de 320 px ;
- descend la qualité tant qu'une page dépasse 350 Ko ou une vignette 25 Ko, de sorte que les vues
  légères gardent la meilleure qualité possible ;
- signale les doublons de navigateur (`0018 (1).JPG`) au lieu de les importer en silence ;
- écrit `index.tsv` et affiche le compte, le poids moyen et les dépassements.

`build-registres.py` réécrit la région `<main>` de `registres.html` comprise entre les marqueurs
`REGISTRES:DEBUT` et `REGISTRES:FIN` : une section par registre, avec sa cote, sa période, son type
d'acte, son nombre de vues et sa planche de vignettes. Le reste de la page se modifie à la main.

Les vignettes portent `loading="lazy"` et `decoding="async"` : le navigateur ne demande que celles
qui approchent de l'écran, et la visionneuse ne charge une page qu'à l'ouverture (plus la suivante,
une seule à la fois).
