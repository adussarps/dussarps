# Dussarps — une enquête de famille

Page statique, sans dépendance ni build : `index.html` + `assets/`. Elle s'ouvre en double-cliquant
le fichier, ou se publie telle quelle sur GitHub Pages.

En ligne : **https://adussarps.github.io/dussarps/**

## Structure

```
index.html          la page (CSS et JS inclus)
assets/             images optimisées (5,8 Mo pour les quatorze images de la page)
.nojekyll           désactive la compilation Jekyll sur GitHub Pages
.gitignore          fichiers locaux ignorés (.DS_Store, *.log)
PUBLISH.md          état de la publication et procédure de mise à jour
```

## Sections

1. **Le point de départ** — l'acte de naissance de Georges Dussarps, 26 juin 1926, Tilh (4 E 316/24).
2. **L'arbre** — cinq niveaux, du couple Jean Dussarps / Marie Sousleys au sommet vide (parents de
   Jean, non établis), jusqu'à la génération non publiée.
3. **La chronologie** — huit jalons, 1633-2014.
4. **Les lieux** — 206 individus recensés, répartition par commune (22 communes, plus Tilh à zéro).
5. **Les orthographes** — Dessarps 129, Dussarps 72, Desarps 5, avec la règle de comptage sous le
   graphique (femmes mariées comptées sous leur nom de naissance).
6. **La liseuse** — quatorze documents, feuilletés un par un, agrandissables au clic.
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

Deux cotes sont citées sans être consultées : `4 E 316/6` (naissances de Tilh 1850-1869) et
`4 E 316/15` (mariages de Tilh 1870-1889). Elles figurent dans « Ce qui manque », pas au pied de page.

Tous les actes cités sont librement communicables (délai de 75 ans, code du patrimoine, art. L. 213-1
et L. 213-2).

## Impression et partage

La page a une feuille `@media print` : lightbox, liseuse interactive et flèches masquées, sections
non coupées, images à leur place. La liseuse imprime le document affiché, suivi de l'inventaire des
quatorze documents en liste — c'est ce qui évite les pages vides. `Ctrl`/`Cmd` + `P` suffit ; le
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
- **Ajouter un jalon** : dupliquer un `<div class="tick">` — la grille a huit colonnes, à ajuster
  dans `.ticks` si le nombre change (et dans les deux media queries qui la repassent à 4 puis 2).
- **Changer les barres** : la longueur est portée par `--w`, en pourcentage du maximum. Une barre
  vide porte la classe `empty` (Tilh, absent de l'index).
