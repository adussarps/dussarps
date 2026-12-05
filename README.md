# Dussarps — une enquête de famille

Application web statique compilée avec Effect UI (`@effect/ui`) et Vite (`app/` → `app-dist/`), accompagnée des registres feuilletables (`registres.html`) et de leurs images, publiée sur GitHub Pages.

En ligne : **https://adussarps.github.io/dussarps/**

## Structure

```
index.html          point d'entrée de l'application (charge app-dist/main.js et app-dist/style.css)
app/                code source Effect UI + Leaflet (cartes IGN WMTS en direct)
app-dist/           bundle compilé (JS et CSS Leaflet inclus localement, aucun CDN tiers)
registres.html      les registres feuilletables (grilles générées, voir plus bas)
assets/             images optimisées de l'enquête et 5 cartes IGN statiques conservées en archive
archives/           registres entiers, page par page (225 Mo, 837 vues)
tools/              import et génération des planches de vignettes
.nojekyll           désactive la compilation Jekyll sur GitHub Pages
.gitignore          fichiers locaux ignorés (.DS_Store, *.log, exports AD40)
PUBLISH.md          état de la publication et procédure de mise à jour
```

## Sections

1. **En-tête et point de départ** — encart sur l'origine du nom (`de Sarps` / `Desarps` / `Dessarps` / `Dussarps`), puis l'acte de naissance de Georges Dussarps, 26 juin 1926, Tilh (4 E 316/24), avec accès direct à la liseuse et au registre.
2. **L'arbre et les fiches** — explorateur généalogique interactif sur onze générations (G11 à G2, 1690-2022, 30 nœuds cliquables, incluant Yvonne Bernadicou, 1927–2022, aux côtés de Georges Dussarps en G3, et l'ascendance Bernadicou de G4 à G8 : `? Jean-Baptiste Bernadicou × Marie-Louise Gambade` reliés par un lien pointillé d'hypothèse avec `?` à confirmer sur l'acte de 1950, puis la souche Bernadicou vérifiée sur actes AD64 jusqu'au XVIIIᵉ siècle à Lanneplaà avec les professions relevées), distinguant visuellement les filiations prouvées sur actes lus ou sources officielles (G3-G7, G8-G11 à Bonnut côté Sousleys maison *Arnauton*, G6 côté Gaïts × Destizons et Dubroca × Siberchicot, et G5-G8 souche Bernadicou dans un cadre dédié), les générations établies par indexation croisée (G8-G9 à Ossages), le chaînon hypothétique Bernadicou (G4) et la génération suivante non publiée (G2), suivi d'une note factuelle sur l'endogamie de voisinage et l'homogamie sociale. Cliquer ou activer au clavier un nœud ouvre sa fiche détaillée (dates, professions, fratrie, statut de preuve, pièce manquante et liens directs vers la liseuse et les registres).
3. **La chronologie** — douze jalons cliquables de 1633 à 2014 (dont 1690 à Bonnut maison *Arnauton*, 1752/1806 à Ossages, 1895, 1903, 1915/1823 et 1897–1926 à Tilh), avec source et accès direct à la pièce dans la liseuse lorsqu'elle est conservée sur le site.
4. **Cartographie et graphies** — 206 individus recensés dans l'index collaboratif des Landes (1807-1936, sur un fonds couvrant 1793-1936), répartis sur 22 communes (+ Tilh à zéro dans l'index, 10 mentions lues en 1819). Filtres interactifs (`Toutes 206`, `Dessarps 129`, `Dussarps 72`, `Desarps 5`), cartes navigables Leaflet alimentées en direct par les tuiles WMTS de l'IGN Géoplateforme / BnF (`État-Major 1820–1866` par défaut, `Cassini XVIIIᵉ s.`, `IGN 1950`, `Plan IGN`, `Vue aérienne` zoomable jusqu'au niveau 18), superposition historique sur la vue aérienne avec curseur d'opacité, raccourcis de cadrage (`Tout le bassin`, `Tilh · Ossages · Arracq`, `Bonnut · Saint-Girons · Maslacq`, `Dax · Rivière`), plein écran (`Échap` pour quitter), mini-carte navigable synchronisée dans l'arbre avec parcours fléchés, graphique comparatif empilé des six principaux foyers, barres par commune et répartition par année de recensement avec note méthodologique. Les fichiers statiques `assets/carte-*.jpg` sont conservés dans le dépôt en archive.
5. **Branches parallèles et figures documentées** — six dossiers présentés à part de l'arbre direct : Saint-Girons-en-Béarn (1729-1891), la branche de cour *Desarps d'Arracq* et le poète « M. Desarps » (1710-1824, avec note d'hypothèse argumentée), les métayers d'Ossages et le foyer Pierre Dessarps (1781-1921, cousinage germain établi par indexation croisée), Rivière-Saas-et-Gourby (1807-1936), la particule `de Sarps` (1690) avec le foyer de Bonnut (dont l'alliance `Sousleis × de Sarps` du 5 février 1698), et le test médiéval du *Dénombrement général des maisons de la vicomté de Béarn en 1385* sous Gaston Fébus (`AD64 306 E`, éd. Paul Raymond 1873/1874, ÖNB Digital).
6. **La liseuse** — vingt-neuf documents feuilletés un par un (dont la naissance de Jeanne Victor à Maslacq en 1823, les décès de Jean Dussarps en 1895, Louis Dussarps en 1898, Jean-Baptiste Sousleys en 1903, Jeanne Siberchicot en 1910 et Jeanne Victor en 1915, le mariage Alexis Gaïts × Jeanne Dubroca en 1897, la naissance de Jeanne Gaïts en 1905 et le mariage Jean Dussarps × Jeanne Gaïts en 1925), filtres par lieu (`Tous 29`, `Béarn 6`, `Tilh 22`, `Rivière 1`), bande de vignettes cliquables et agrandissement plein écran.
7. **Questions ouvertes** — les trois points non tranchés (pistes A et B de Baigts-de-Béarn pour Victor × Rey, branche Gaïts × Dubroca en Chalosse — Mouscardès, Estibeaux, Arsague, naissance/mariage de Pierre Dubroca à Tilh — et mariage du 1ᵉʳ mai 1950 à Saint-Girons pour trancher la filiation exacte d'Yvonne Bernadicou, jonction avant 1752 à Ossages et contrat d'Arracq) et les cotes exactes qui permettraient de les vérifier.
8. **Bibliographie et contexte historique** — études d'histoire rurale (Anne Zink, Hélène Bahus-Lescourret, Fabien Conord, colonel Jean-François Massie), *Dénombrement général des maisons de la vicomté de Béarn en 1385* (Paul Raymond, 1873/1874, ÖNB Digital), sources imprimées sur Gallica et Inventaire Condorcet (*Bulletin de la Société de Borda*, abbé Antoine Degert 1897, opuscules de Jean-Louis de Sarps 1812–1815, notice Jean-François Desarps d'Arracq), documents sur le parcours militaire et civil de Georges Dussarps (bulletins n° 5 et n° 9 du 6ᵉ RCA, Grande Chancellerie n° 710295, *Journal officiel*, *Sud-Ouest*, *Le Pays des Gaves*) et patrimoine matériel (Musée de la Chalosse).
9. **Alisse & Maerten** — la troisième branche (`#alisse`) : ascendance de Norbert Alisse (né en 1968) et de Laurence Maerten (née en 1968), entre Torcy (Pas-de-Calais) et La Bassée (Nord). Arbre interactif de six générations, quatre maires Alisse à Torcy (1848–2001), carte IGN des quatorze lieux, deux tables décennales AD59 (naissance de Pierre-Jean Maerten en 1934, mariages Maerten de 1928–1929), dossiers sur la ferme du Bois de la Chapelle, les Maerten de Flandre et la piste **Pierre Jacques Alisse × Marie Anne Macquet** (Torcy, mariage daté 1738/1778), et questions ouvertes sur les parents de Pierre-Jean, la filiation Gérard → Norbert et le baptême de Grégoire François (1788).

`assets/acte-1729.jpg` reste dans le dossier mais n'est plus référencé par la page : la liseuse
affiche `bearn-1729-page.jpg` et `bearn-1729-zoom.jpg`, plus lisibles. Le fichier est conservé.

## Règle de publication

**Aucune personne vivante n'est nommée, sauf les souches déjà publiques.** La génération suivante
apparaît comme un nœud vide. Toute personne ajoutée au site doit avoir plus de 100 ans, ou être
décédée et déjà publique. Une exception est faite pour les noms déjà parus dans un acte public
(BODACC/RNE) ou dans la presse locale, afin de matérialiser une souche : ils sont publiés sans date
de naissance exacte, sans adresse et sans descendance vivante (voir `#vasseur` et `#alisse`).

## Sources

| Cote | Contenu | Dépôt |
|---|---|---|
| 4 E 316/17 | Naissances de Tilh, 1890-1909 | AD Landes |
| 4 E 316/19 | Mariages de Tilh, 1890-1909 | AD Landes |
| 4 E 316/20 | Décès de Tilh, 1890-1909 | AD Landes |
| 4 E 316/23 | Décès de Tilh, 1910-1921 | AD Landes |
| 4 E 316/24 | État civil de Tilh, 1922-1927 (mariages 1910-1927) | AD Landes |
| 6 M 86 | Recensement de Rivière-Saas-et-Gourby, 1807 | AD Landes |
| 6 M 102 | Recensement de Dax, 1819 | AD Landes |
| 6 M 105 | Recensement de population (Ossages, Tilh, Habas), 1819 | AD Landes |
| 6 M 176 | Recensement de Tilh, 1921 | AD Landes |
| GG 1 / 5Mi479/1 | Registre paroissial de Saint-Girons-en-Béarn (1729), état civil (1816, 1870) | AD Pyrénées-Atlantiques |
| 5Mi135/1, 5Mi135/2, 5Mi135/3 | Registres paroissiaux (1612-1792) et état civil (1793-1889) de Bonnut — lignée Sousleys (*Arnauton*) et mentions *de Sarps* | AD Pyrénées-Atlantiques |
| 5Mi367/1, 5Mi367/2 | État civil de Maslacq (naissances Victor 1823, 1827, 1832 ; décès 1832) | AD Pyrénées-Atlantiques |
| 5Mi87/1, 5Mi87/2 | État civil de Baigts-de-Béarn (mariage 1819 ; décès 1845 et 1857) | AD Pyrénées-Atlantiques |
| Fiches matricules (cl. 1880–1921) | 37 fiches matricules Bernadicou / Bernardicou, bureau de Pau, dont Jean[-Baptiste] cl. 1921 mat. 472 (`ark:/81221/r355641zpxz5mk/f1`) et François cl. 1920 (`r352459z5fzb1k/f1`) | AD Pyrénées-Atlantiques |
| Bérenx (N 1893–1902) | Naissances François (1900, f32) et Jean-Baptiste Bernadicou (1901, acte n° 12, f38, mention marginale Argagnon 1924), `ark:/81221/r18364z2cjprtk` | AD Pyrénées-Atlantiques |
| Salies-de-Béarn (1793–1898) | Mariages Bernadicou 1803 (`r27870z05tlmhk/f578`, Lanneplaà), 1848 (`r27845zhnj50ck/f137`, Castetarbe), 1875 (`r27848zwtls3kk/f131`) et 1897 (`r27850ztxdqpdk/f173`) ; naissances 1878–1879 (`r27837znw5ttbk`) et 1898 (`r27838z595cswk/f190`) | AD Pyrénées-Atlantiques |
| Maslacq (D 1890–1908) | Décès Pierre Bernadicou 1902 (`ark:/81221/r24267ztt5gw8k/f19`, acte n° 12, foyer écarté) | AD Pyrénées-Atlantiques |
| 306 E | Dénombrement général des maisons de la vicomté de Béarn en 1385 (éd. Paul Raymond 1873/1874, ÖNB Digital) | AD Pyrénées-Atlantiques |
| 3E TD 004131 | Tables décennales de Steenvoorde, 1913-1922 et 1923-1932 (mariages Maerten 1928–1929) | AD Nord |
| 3E 019231 | Table décennale de Steenvoorde, 1933-1942 (naissance de Pierre-Jean Maerten, 24 janvier 1934) | AD Nord |
| M474 6/33 | Recensement de Steenvoorde, 1936 (hameaux du Ryveld, du Waten et du Zuid-beke) | AD Nord |
| 5 MIR / 3 E Torcy | État civil de Torcy (1788-1942), en attente de réouverture du visualiseur AD62 | AD Pas-de-Calais |
| 5MIR_257/3 | Registre de Créquy et Torcy (1737-1882) : mariages Alisse (Pierre Jacques × Marie Anne Macquet, 1738/1778 ; trois filles mariées 1774-1778) | AD Pas-de-Calais |
| Généalogie 62 n° 47, p. 281 | Index des mariages de Torcy 1660-1882, Ch. Alisse & G. Bastien | Association généalogique du Pas-de-Calais |
| CEGP7V bulletin 81, p. 8 | Généalogie ascendante « Alisse – Leclercq » | Centre d'études généalogiques du Pays des 7 Vallées |
| F/7/5196/2 | Dossier d'émigré de Jean Louis Sarps (1791-1815) | Archives nationales |
| WMTS (EPSG:3857) | Tuiles en direct via Leaflet : État-Major (1820–1866, Z≤15), Cassini (XVIIIᵉ s., Z≤14), SCAN 50 (1950, Z≤15), Plan IGN (Z≤16), Orthophotos aériennes (Z≤18) — Licence Ouverte | IGN Géoplateforme / BnF |

Des cotes antérieures à 1870, non numérisées aux AD40, sont citées dans « Questions ouvertes » et au pied de page :
`4 E 214/6` (naissances d'Ossages 1832-1869), `4 E 214/8` (mariages d'Ossages 1832-1869) et
`4 E 316/9–10` (mariages de Tilh 1832-1869).

Tous les actes cités sont librement communicables (délai de 75 ans, code du patrimoine, art. L. 213-1
et L. 213-2).

## Impression et partage

La page a une feuille `@media print` : barre de navigation, filtres, vignettes, lightbox et flèches masqués, cartes de branches parallèles ouvertes automatiquement avant impression (`beforeprint`), sections fluides sans pages vides. La liseuse imprime le document affiché, suivi de l'inventaire des vingt-neuf documents en liste sur deux colonnes. `Ctrl`/`Cmd` + `P` suffit.

Les balises `og:` et `twitter:` pointent vers l'adresse publique. Elles sont absolues : à remettre à
jour si le nom du dépôt ou le domaine changent (voir `PUBLISH.md`).

## Mettre à jour

- **Remplacer une image** : déposer le JPEG dans `assets/`, garder le même nom de fichier. Pour
  l'image de tête, mettre à jour les attributs `width` et `height` de la balise `<img>` si les
  dimensions changent — ils réservent la place et évitent que la page saute au chargement. Dans la
  liseuse, ce n'est pas nécessaire : la scène a une hauteur fixe.
- **Ajouter ou retirer un document de la liseuse** : modifier le tableau `DOCS` en tête de script,
  seul endroit à toucher. Le compteur, les filtres (`groupe`), la bande de vignettes (`thumb`,
  `titreCourt`), la légende, la note, le lien « Voir à la source » et l'inventaire imprimé en sont
  dérivés. `legende` peut porter du gras ou de l'italique (`<b>`, `<i>`) ; les balises sont retirées
  des contextes texte par `plain()`.
- **Mettre à jour une fiche de l'arbre ou un jalon** : modifier les objets `PERSONS` et `CHRONO`
  dans le script de `index.html`.
- **Mettre à jour les données de recensement** : recalculer les tableaux `COMMUNES` et `YEARS_DATA`
  à partir du fichier CSV source (`recensements-ad40-dussarps.csv`). Les barres, le comparatif des
  six foyers, l'histogramme annuel et les cercles de la carte géoréférencée en sont dérivés automatiquement.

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
