import type { BadgeStatus, LineageKey, PersonData, TreeNodeGeom } from "./types.ts"

export const BADGE_LABELS: Readonly<Record<BadgeStatus, string>> = {
  "acte": "Acte lu",
  "officiel": "Source officielle",
  "indexe": "Indexé",
  "presse": "Presse / Chancellerie",
  "famille": "Transmission familiale",
  "hypothese": "Hypothèse",
  "indexe-hypothese": "Indexé / Hypothèse",
  "inconnu": "Non identifié"
}

export const LINEAGE_FILTERS: ReadonlyArray<{ readonly key: LineageKey; readonly label: string }> = [
  { key: "all", label: "Toutes (30)" },
  { key: "dussarps", label: "Dussarps" },
  { key: "sousleys", label: "Sousleys" },
  { key: "gaits", label: "Gaïts–Dubroca" },
  { key: "victor", label: "Victor" },
  { key: "bernadicou", label: "Bernadicou (?)" }
]

export const PERSONS: Readonly<Record<string, PersonData>> = {
  "pierre-sousleins-1690": {
    "id": "pierre-sousleins-1690",
    "gen": "G11 · 1690 · Branche Sousleys (Bonnut, 64)",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Pierre de Sousleins dit d'Arnauton × Jeanne Ducasse dite du Loup",
    "dates": "Mariés le 31 janvier 1690 à Bonnut (Pyrénées-Atlantiques)",
    "rows": [
      {
        "k": "Double mariage à Arnauton",
        "v": "31 janvier 1690 à Saint-Martin de Bonnut (AD64 <code>5Mi135/1</code>, vue 1508) : Pierre de Sousleins dit d'Arnauton épouse Jeanne Ducasse dite du Loup, de la paroisse de Lacadée (certificat du curé Delabée daté du 30 janvier 1690). Le même jour, Catherine de Sousleins dite d'Arnauton épouse Pierre de Pédebosc dit Pinsat (Castétis). Les époux ne savent signer ; un témoin signe « Duguixenuy ».",
        "s": "acte"
      },
      {
        "k": "Enfants baptisés à Arnauton",
        "v": "Catherine (2 novembre 1690, vue 1511, parrain Pierre Ducasse dit du Loup de Lacadée), Pierre (né le 9 août 1692, vue 1530, lignée directe) et Marie (13 juillet 1699, vue 1577).",
        "s": "acte"
      },
      {
        "k": "Croisement de Sarps (1698)",
        "v": "Le parrain de leur fils Pierre en 1692, Pierre de Sousleis dit Duthen, épouse le 5 février 1698 (vue 1568) Catherine de Sarps dite du Peiré, de Saint-Boès en Béarn ; leur fils Jean est baptisé le 15 octobre 1698 (vue 1572, parrain Jean de Sarps dit Peiré de Saint-Boès).",
        "s": "acte"
      },
      {
        "k": "Horizon antérieur à 1690 (Bonnut)",
        "v": "Les registres paroissiaux de Bonnut attestent des « de Sosleys » dès 1612 (maisons Duthen, du Pouy et Laborde lues en 1648–1649, vues 1426–1427), mais aucune naissance Sousleis/Arnauton n'est indexée entre 1662 et 1689 et l'acte de 1690 ne nomme pas les parents : la filiation prouvée s'arrête à G11.",
        "s": "inconnu"
      }
    ],
    "note": "Plus ancienne génération établie sur acte original dans l'arbre. La continuité de la maison Arnauton relie quatre générations de Sousleys à Bonnut (1690–1824).",
    "missing": "Les contrats de mariage notariés (Orthez ou Amou, 1690–1777) pour franchir le verrou G11 → G12 avant 1690, et le baptême de Jeanne Ducasse dite du Loup à Lacadée (AD64).",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Bonnut",
        "label": "Bonnut",
        "detail": "mariage 1690, maison Arnauton"
      }
    ],
    "hasTrajectory": false
  },
  "pierre-sousleis-1725": {
    "id": "pierre-sousleis-1725",
    "gen": "G10 · 1692–ap. 1734 · Branche Sousleys (Bonnut, 64)",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Pierre de Sousleis × Jeanne de Guixenuy (Quixenuy)",
    "dates": "Pierre né le 9 août 1692 à Bonnut · mariés le 22 octobre 1725 à Bonnut",
    "rows": [
      {
        "k": "Baptême à Arnauton",
        "v": "Né le 9 août 1692, baptisé le 10 août 1692 à Bonnut (AD64 <code>5Mi135/1</code>, vue 1530, marge « Bap. / arnauton »), fils légitime de Pierre de Sousleix et Jeanne du Loup mariés dits d'Arnauton ; parrain Pierre de Sousleix dit Duthen, marraine Jeanne Duthen dite de Lamothe.",
        "s": "acte"
      },
      {
        "k": "Mariage à Arnauton",
        "v": "22 octobre 1725 à Bonnut (<code>5Mi135/1</code>, vue 1585, marge « arnauton / mari »), acte sommaire du curé Faget entre Pierre de Sousleis et Jeanne de Quixenuy, sans noms de parents ni signatures.",
        "s": "acte"
      },
      {
        "k": "Cinq enfants à Arnauton",
        "v": "Catherine (1726, index Gen&O), Pierre (30 septembre 1728, vue 1597, lignée directe), Bertrand (8 avril 1730, vue 1602 — décédé à 73 ans le 11 mars 1803, <code>5Mi135/3</code> vue 736, parrain en 1754), Jean (26 décembre 1731, vue 1607) et Jean (1734, index Gen&O).",
        "s": "acte"
      }
    ],
    "note": "Filiation G10 → G11 établie sur actes originaux par la maison Arnauton et l'unicité du fils prénommé Pierre né dans cette maison en 1692 (33 ans à son mariage en 1725).",
    "missing": "La sépulture de Pierre de Sousleis après 1734 dans 5Mi135/1 (âge au décès en recoupement complémentaire) et les parents de Jeanne de Guixenuy.",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Bonnut",
        "label": "Bonnut",
        "detail": "naissance 1692, mariage 1725, maison Arnauton"
      }
    ],
    "hasTrajectory": false
  },
  "pierre-sousleis-1752": {
    "id": "pierre-sousleis-1752",
    "gen": "G9 · 1728–ap. 1778 · Branche Sousleys (Bonnut, 64)",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Pierre de Sousleis dit Arnauton × Jeanne Ducasse",
    "dates": "Pierre né le 30 septembre 1728 à Bonnut · mariés le 23 juin 1752 à Bonnut",
    "rows": [
      {
        "k": "Baptême à Arnauton",
        "v": "Né le 30 septembre 1728 à Bonnut (AD64 <code>5Mi135/1</code>, vue 1597, marge « arnauton / bapt »), fils légitime de Pierre de Sousleis et Jeanne de Quixenuy (23 ans et 9 mois à son mariage de 1752).",
        "s": "acte"
      },
      {
        "k": "Mariage à Arnauton",
        "v": "23 juin 1752 à Bonnut (<code>5Mi135/1</code>, vue 1726) entre Pierre Sosleinx dit Arnauton (signe « de Sousleis ») et Jeanne Ducasse, veuve de feu Pierre Dupébé dit de Pédemasson, habitante de Tilh (certificat du curé d'Abbadie de Tilh du 15 juin 1752 ; ne sait signer).",
        "s": "acte"
      },
      {
        "k": "Descendance & parrainages",
        "v": "Parents de Bertrand de Sousleis, né le 1er octobre 1754 à Arnauton (vue 1737, parrain son oncle Bertrand né en 1730). Pierre signe comme parrain de sa petite-fille Jeanne le 13 mars 1778 (vue 36, signe « Sousleis ») ; Jeanne Ducasse est marraine de son petit-fils Pascal le 13 janvier 1780 (vue 49).",
        "s": "acte"
      }
    ],
    "note": "Filiation G9 → G10 appuyée par la maison Arnauton, l'unicité de ce Pierre de Sousleis (1728) et le parrainage de son frère cadet Bertrand (1730) en 1754. Premier lien direct entre Bonnut et Tilh via Jeanne Ducasse.",
    "missing": "La sépulture de Pierre de Sousleis à Bonnut (entre 1778 et 1802) et le premier mariage de Jeanne Ducasse avec Pierre Dupébé dit de Pédemasson à Tilh (avant 1752).",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "origine de Jeanne Ducasse"
      },
      {
        "placeId": "Bonnut",
        "label": "Bonnut",
        "detail": "naissance 1728, mariage 1752, maison Arnauton"
      }
    ],
    "hasTrajectory": true
  },
  "bernard-1752": {
    "id": "bernard-1752",
    "gen": "G9 · 1752 · Ossages (Landes)",
    "status": "indexe",
    "lineage": "dussarps",
    "name": "Bernard Dessarps × Françoise Guichemerre",
    "dates": "Mariés le 12 février 1752 à Ossages",
    "rows": [
      {
        "k": "Mariage",
        "v": "Ossages, 12 février 1752 (index Généalogie du Bas Adour, xid=252517 ; acte non filiatif dans la table).",
        "s": "indexe"
      },
      {
        "k": "Enfants indexés à Ossages",
        "v": "Jean Pierre (baptisé le 10 août 1753, lignée directe), enfant anonyme (7 août 1755) et Jean (30 août 1758).",
        "s": "indexe"
      },
      {
        "k": "Origine probable (épouse)",
        "v": "Françoise de Guichemerre, baptisée le 23 décembre 1728 à Ossages (xid=1000634), fille de Bernard Guichemerre.",
        "s": "hypothese"
      },
      {
        "k": "Hypothèse G10 (non tranchée)",
        "v": "Dans la table des baptêmes d'Ossages (1717–1745), le seul Bernard relevé est « SARPS (DE) Bernard » le 18 novembre 1725 (fils de Pierre de Sarps et Jeanne Labaste). Toutefois, une sépulture « DESARPS Bernard » a lieu le 4 décembre 1725 (seize jours plus tard) et l'année 1723 manque aux registres paroissiaux : le lien ne peut être tranché sans l'acte de mariage de 1752.",
        "s": "hypothese"
      }
    ],
    "note": "Plus ancienne génération atteinte sur la lignée paternelle par croisement des tables de Généalogie du Bas Adour ; non encore vérifiée sur registre original.",
    "missing": "L'acte de mariage du 12 février 1752 et la sépulture du 4 décembre 1725 à Ossages (AD40, registres paroissiaux 1 MiEC 214) pour vérifier les parents de Bernard.",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "mariage 12 fév. 1752"
      }
    ],
    "hasTrajectory": false
  },
  "jean-pierre-1753": {
    "id": "jean-pierre-1753",
    "gen": "G8 · 1753–1825 · Branche Dussarps (Ossages)",
    "status": "indexe",
    "lineage": "dussarps",
    "name": "Jean Pierre Desarps × Marie Dutilh",
    "dates": "b. 10 août 1753, Ossages — † prob. 2 juin 1825, Ossages",
    "rows": [
      {
        "k": "Baptême & filiation",
        "v": "Jean Pierre Dessarps, baptisé le 10 août 1753 à Ossages (xid=965926), fils de Bernard Dessarps et Françoise Guichemerre.",
        "s": "indexe"
      },
      {
        "k": "Mariage",
        "v": "Février 1781 à Ossages (xid=250949), avec Marie Dutilh, fille d'Arnaud Dutilh (probablement baptisée à Habas le 22 février 1761, fille d'Arnaud Dutilh × Catherine Cazenave).",
        "s": "indexe"
      },
      {
        "k": "Recensement 1819",
        "v": "Colon au domaine du Petit Lahitte à Ossages (6 M 105, 62 ans déclarés), avec Marie Dutilh (56 ans) et leurs enfants.",
        "s": "indexe"
      },
      {
        "k": "Décès probable",
        "v": "2 juin 1825 à Ossages (xid=639298, non filiatif dans l'index ; attribué au grand-père puisque son petit-fils Jean Pierre né en 1818 vit à Habas jusqu'en 1904).",
        "s": "hypothese"
      },
      {
        "k": "Descendance & cousinage germain",
        "v": "Six enfants nés à Ossages, dont Jean (né le 8 février 1782, lignée directe au Tolou) et son frère cadet Jean (né le 27 avril 1786, époux de Marguerite Guichemerre au Petit Lahitte, décédé en 1855) — ce second fils est l'ancêtre de Jean Dessarps × Catherine Tastet et de Pierre Dessarps (~1850, recensé à Tilh en 1921), établissant un cousinage germain entre les deux rameaux.",
        "s": "indexe"
      }
    ],
    "note": "Filiation établie par requêtes croisées sur les tables du mariage de 1806 et des baptêmes d'Ossages ; à confirmer sur l'acte de 1781.",
    "missing": "L'acte de mariage de février 1781 à Ossages (AD40) pour confirmer sur original les parents des deux époux.",
    "docs": [
      {
        "idx": 16,
        "label": "Tilh 1921 (rameau cousin)"
      }
    ],
    "regs": [
      {
        "href": "registres.html#6M176-1921",
        "label": "Registre 6 M 176"
      }
    ],
    "places": [
      {
        "placeId": "Habas",
        "label": "Habas",
        "detail": "baptême prob. Marie Dutilh (1761)"
      },
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "baptême 1753, mariage 1781, Petit Lahitte (1819)"
      }
    ],
    "hasTrajectory": true
  },
  "pierre-berges-1773": {
    "id": "pierre-berges-1773",
    "gen": "G8 · 1773 · Branche Bergès (Ossages)",
    "status": "indexe",
    "lineage": "dussarps",
    "name": "Pierre Bergès × Marie Daubagna",
    "dates": "Mariés le 23 février 1773 à Ossages",
    "rows": [
      {
        "k": "Mariage",
        "v": "23 février 1773 à Ossages (xid=250898) : Pierre Bergès (fils de Pierre Bergès) et Marie Daubagna.",
        "s": "indexe"
      },
      {
        "k": "Enfants indexés à Ossages",
        "v": "Jean Baptiste (26 février 1778), Françoise (25 avril 1784, lignée directe) et Jean (14 août 1788 – † 18 septembre 1855 à Bayonne).",
        "s": "indexe"
      },
      {
        "k": "Piste G9 côté Daubagna",
        "v": "Marie Daubagna correspond à la baptisée du 14 octobre 1748 à Ossages (xid=965750), fille de François Daubagna et Catherine Bertière (mariés le 2 mars 1745 à Ossages).",
        "s": "hypothese"
      }
    ],
    "note": "Parents de Françoise Bergès, identifiés par croisement des tables de Généalogie du Bas Adour sur le mariage de 1806.",
    "missing": "L'acte de mariage du 23 février 1773 à Ossages (AD40) pour distinguer Pierre Bergès parmi quatre homonymes baptisés entre 1735 et 1749.",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "mariage 23 fév. 1773"
      }
    ],
    "hasTrajectory": false
  },
  "bertrand-sousleys-1777": {
    "id": "bertrand-sousleys-1777",
    "gen": "G8 · 1754–1824 · Branche Sousleys (Bonnut, 64)",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Bertrand Sousleys × Marthe Dandrèbe",
    "dates": "Bertrand : 1er oct. 1754 – 14 nov. 1824, Bonnut (70 ans) · mariés le 11 février 1777",
    "rows": [
      {
        "k": "Naissance & décès (actes lus)",
        "v": "Né le 1er octobre 1754 à Arnauton (AD64 <code>5Mi135/1</code>, vue 1737), fils de Pierre de Sosleis et Jeanne Ducasse ; décédé à 70 ans (70 ans et 44 jours exacts) le 14 novembre 1824 dans la maison d'Arnautou à Bonnut, cultivateur, marié à Marthe Dandrèbe (<code>5Mi135/3</code>, vue 193, acte n° 15).",
        "s": "acte"
      },
      {
        "k": "Mariage à Bonnut",
        "v": "11 février 1777 à Saint-Martin de Bonnut (<code>5Mi135/1</code>, vue 29) : signe « B Sousleys » (signature retrouvée au mariage de son fils Pascal Sousleys dit Arnautou le 17 février 1810, <code>5Mi135/2</code> vue 749). Marthe Dandrèbe ne sait signer et est originaire de Pomarez (parrain Pascal Dandrèbe, habitant de Pomarez, en 1780).",
        "s": "acte"
      },
      {
        "k": "Filiation G8 → G9 (5 actes convergents)",
        "v": "Prouvée sans lacune par la continuité de la maison Arnauton/Arnautou (1752–1824), la concordance exacte baptême 1754 / décès 1824, les grands-parents Pierre Sousleys et Jeanne Ducasse parrains en 1778 (vue 36) et 1780 (vue 49), et le demi-frère utérin Jean Dupébé, habitant de Tilh (issu du premier mariage de Jeanne Ducasse), parrain de Jean le 22 février 1782 (vue 68).",
        "s": "acte"
      },
      {
        "k": "Filiation G8 → G7 & fratrie",
        "v": "Nommés parents sur le décès de leur fils Jean Sousleys le 31 juillet 1846 à Pomarez (index Bas Adour, xid=874033) ; neuf enfants à Bonnut (1778–1797), dont trois fils prénommés Jean (22 février 1782 lu sur vue 68 ; 1789 et 1792 indexés).",
        "s": "indexe"
      }
    ],
    "note": "Cinq actes originaux convergents des AD64 établissent la filiation G8 → G9 à la maison Arnauton/Arnautou, bien que le mariage paroissial de 1777 ne nomme pas les parents.",
    "missing": "L'acte de décès de leur fils Jean Sousleys le 31 juillet 1846 à Pomarez (pour trancher lequel des trois fils Jean est G7) et les actes de naissance et décès de Marthe Dandrèbe à Pomarez (AD40).",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Bonnut",
        "label": "Bonnut",
        "detail": "1754–1824, maison Arnautou"
      },
      {
        "placeId": "Pomarez",
        "label": "Pomarez",
        "detail": "fils Jean † 1846"
      }
    ],
    "hasTrajectory": true
  },
  "jean-desarps-1782": {
    "id": "jean-desarps-1782",
    "gen": "G7 · 1782–ap. 1819 · Branche Dussarps (Ossages)",
    "status": "acte",
    "lineage": "dussarps",
    "name": "Jean Desarps / Dessarps",
    "dates": "Né le 8 février 1782 à Ossages · colon au Tolou en 1819",
    "rows": [
      {
        "k": "Filiation prouvée (G7 → G6)",
        "v": "Nommé comme père défunt (« feu Dussarps Jean ») sur l'acte de décès de son fils Jean Dussarps le 23 juillet 1895 à Tilh (4 E 316/20, vue 41, acte n° 12).",
        "s": "acte"
      },
      {
        "k": "Naissance & mariage",
        "v": "Né le 8 février 1782 à Ossages (xid=956744, fils de Jean Pierre Desarps et Marie Dutilh ; réserve sur l'année 1783 manquante aux registres) ; marié le 28 juin 1806 à Ossages avec Françoise Bergès (xid=247568).",
        "s": "indexe"
      },
      {
        "k": "Profession & domicile",
        "v": "Colon au domaine du Tolou à Ossages au recensement de 1819 (6 M 105, 36 ans déclarés).",
        "s": "indexe"
      },
      {
        "k": "Fratrie de ses 6 enfants (Ossages)",
        "v": "Pierre (15 août – 3 septembre 1807), Marie (30 juin 1809), Françoise (11 décembre 1810), Catherine (4 mars 1813), Jean (19 octobre 1815, lignée directe) et Jean Pierre (17 octobre 1818 – marié à Habas en 1864 avec Jeanne Barère, décédé à Habas le 16 mars 1904).",
        "s": "indexe"
      }
    ],
    "note": "Son décès n'apparaît pas dans les communes couvertes par Généalogie du Bas Adour après 1819 : le couple a probablement quitté Ossages pour une commune limitrophe.",
    "missing": "L'acte de mariage du 28 juin 1806 à Ossages (date de naissance exacte) et son décès (à vérifier via le mariage de son fils Jean Pierre à Habas en 1864).",
    "docs": [
      {
        "idx": 18,
        "label": "Décès Jean Dussarps 1895"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      }
    ],
    "places": [
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "naissance 1782, mariage 1806, colon au Tolou (1819)"
      }
    ],
    "hasTrajectory": false
  },
  "francoise-berges-1784": {
    "id": "francoise-berges-1784",
    "gen": "G7 · 1784–ap. 1819 · Branche Bergès (Ossages)",
    "status": "acte",
    "lineage": "dussarps",
    "name": "Françoise Bergès / Bergé",
    "dates": "Baptisée le 25 avril 1784 à Ossages · recensée au Tolou en 1819",
    "rows": [
      {
        "k": "Filiation prouvée (G7 → G6)",
        "v": "Nommée comme mère défunte (« feue Bergès Françoise ») sur l'acte de décès de son fils Jean Dussarps le 23 juillet 1895 à Tilh (4 E 316/20, vue 41, acte n° 12).",
        "s": "acte"
      },
      {
        "k": "Baptême & parents",
        "v": "Baptisée le 25 avril 1784 à Ossages (xid=956793), fille de Pierre Bergès et Marie Daubagna.",
        "s": "indexe"
      },
      {
        "k": "Union & descendance",
        "v": "Mariée le 28 juin 1806 à Ossages avec Jean Desarps (xid=247568) ; mère de six enfants nés à Ossages entre 1807 et 1818.",
        "s": "indexe"
      }
    ],
    "note": "Recensée au Tolou à Ossages en 1819 (6 M 105) ; ses deux frères relevés à Ossages sont Jean Baptiste (1778) et Jean (1788 – † 1855 à Bayonne).",
    "missing": "Son acte de mariage du 28 juin 1806 à Ossages et sa date et commune de décès après 1819.",
    "docs": [
      {
        "idx": 18,
        "label": "Décès Jean Dussarps 1895"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      }
    ],
    "places": [
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "baptême 1784, mariage 1806, Le Tolou (1819)"
      }
    ],
    "hasTrajectory": false
  },
  "pierre-victor-g7": {
    "id": "pierre-victor-g7",
    "gen": "G7 · Branche Victor (Maslacq / Baigts-de-Béarn, 64)",
    "status": "acte",
    "lineage": "victor",
    "name": "Pierre Victor × Marie Rey",
    "dates": "Père né ~1787–1788 · attestés à Maslacq (1823–1832) · décédés avant 1915",
    "rows": [
      {
        "k": "Actes de Maslacq (1823–1832)",
        "v": "Nomment le père « le Sieur Victor » (journalier, 35 ans en 1823, 38 en 1827, 45 en 1832, soit ~1787–1788, illettré) et la mère « Marie de Rey de Baigts » / « Marie Rey de Baigts » / « Marie Rey-debaigts ». Trois filles nées à Maslacq : Jeanne (12 janvier 1823), Catherine (23 juillet 1827) et Marie (14 août – 9 septembre 1832, maison « Lavignotte ») — AD64 5Mi367/1 (vues 1402, 1435, 1474) et 5Mi367/2 (vue 985).",
        "s": "acte"
      },
      {
        "k": "Filiation confirmée à Tilh (1915)",
        "v": "Nommés parents défunts (« fille de feu Pierre Victor et de feue Marie Rey ») sur l'acte de décès de Jeanne Victor le 8 novembre 1915 à Tilh (4 E 316/23, vue 36, acte n° 30).",
        "s": "acte"
      },
      {
        "k": "Piste A · Baigts-de-Béarn (mariage 1819)",
        "v": "Mariage le 29 novembre 1819 à Baigts-de-Béarn (AD64 5Mi87/1, vue 1455) entre Pierre, enfant trouvé à l'hospice d'Orthez (33 ans, ~1786, laboureur, illettré) et Marie Lavigne dite Durey (22 ans, fille de feu Bertrand Lavigne / Rey / Durey † 1803 et Jeanne Labaste dite Condesse, mariés en 1792). Concordances fortes (prénom Pierre, âge, « de Rey de Baigts », absence de patronyme) ; le nom « Victor » n'apparaît pas dans l'acte.",
        "s": "hypothese"
      },
      {
        "k": "Piste B · Baigts-de-Béarn (décès 1845 / 1857)",
        "v": "À Baigts-de-Béarn (AD64 5Mi87/2), décès de Victor Meilhet (53 ans, ~1791–1792, journalier, † 14 mars 1845, maison Maysounave, vue 265) et de sa veuve Marie Rey (63 ans, † 3 octobre 1857, maison Hourquebie, vue 328). Même duo Victor × Marie Rey et profession de journalier, mais écart d'âge de 4–5 ans et patronyme « Meilhet » absent à Maslacq comme à Tilh.",
        "s": "hypothese"
      }
    ],
    "note": "Aucun mariage Victor × Rey n'existe à Maslacq (tables décennales 1803–1833 et Gen&O 1741–1889). Les deux pistes documentées sur actes originaux à Baigts-de-Béarn restent ouvertes faute de pièce de jonction.",
    "missing": "Les actes de mariage de Jeanne Victor (avant juillet 1853) et de Catherine Victor (avant 1900) à Tilh (4 E 316/10 ou /9, non en ligne aux AD40) pour trancher entre Piste A et Piste B.",
    "docs": [
      {
        "idx": 22,
        "label": "Naissance Jeanne 1823"
      },
      {
        "idx": 21,
        "label": "Décès Jeanne 1915"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-23",
        "label": "Registre 4 E 316/23"
      }
    ],
    "places": [
      {
        "placeId": "Baigts-de-Béarn",
        "label": "Baigts-de-Béarn",
        "detail": "pistes A & B (1819–1857)"
      },
      {
        "placeId": "Maslacq",
        "label": "Maslacq",
        "detail": "attestés 1823–1832 (3 filles)"
      }
    ],
    "hasTrajectory": true
  },
  "jean-sousleys-g7": {
    "id": "jean-sousleys-g7",
    "gen": "G7 · † 1846 / † 1858 · Branche Sousleys (Pomarez)",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Jean Sousleys × Jeanne Lapeyre",
    "dates": "Jean † 31 juillet 1846 · Jeanne † 4 novembre 1858 (Pomarez)",
    "rows": [
      {
        "k": "Filiation prouvée (G7 → G6)",
        "v": "Nommés comme parents défunts (« fils de feu Sousleys Jean et de feue Lapeyre Jeanne ») sur l'acte de décès de Jean-Baptiste Sousleys le 12 janvier 1903 à Tilh (4 E 316/20, vue 92, acte n° 2).",
        "s": "acte"
      },
      {
        "k": "Décès à Pomarez",
        "v": "Jean Sousleys décède le 31 juillet 1846 à Pomarez (xid=874033, fils de Bertrand Sousleys et Marthe Dandrèbe) ; Jeanne Lapeyre décède le 4 novembre 1858 à Pomarez (xid=887758).",
        "s": "indexe"
      },
      {
        "k": "Parcours & descendance",
        "v": "Jean est l'un des trois fils prénommés Jean nés à Bonnut (1782, 1789 ou 1792). Le couple réside à Poyartin vers 1825 (naissance de Jean-Baptiste) puis s'établit à Pomarez avant 1846 (où sont aussi relevées leurs filles Marie et Jeanne).",
        "s": "indexe"
      }
    ],
    "note": "Le croisement entre l'acte de décès de 1903 à Tilh et les tables de Pomarez établit la 7e génération sur acte lu et ouvre la remontée sur actes originaux à Bonnut (maison Arnauton, 1690–1824).",
    "missing": "Les actes de décès de 1846 et 1858 à Pomarez (âge exact de Jean et parents de Jeanne Lapeyre) ainsi que leur mariage avant ~1825 (Poyartin, absent des index libres).",
    "docs": [
      {
        "idx": 20,
        "label": "Décès J.-B. Sousleys 1903"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      }
    ],
    "places": [
      {
        "placeId": "Bonnut",
        "label": "Bonnut",
        "detail": "origine familiale (1782–1792)"
      },
      {
        "placeId": "Poyartin",
        "label": "Poyartin",
        "detail": "résidence vers 1825"
      },
      {
        "placeId": "Pomarez",
        "label": "Pomarez",
        "detail": "décès 1846 et 1858"
      }
    ],
    "hasTrajectory": true
  },
  "jean-dussarps-sr": {
    "id": "jean-dussarps-sr",
    "gen": "G6 · 1815–1895 · Lignée paternelle",
    "status": "acte",
    "lineage": "dussarps",
    "name": "Jean Dussarps",
    "dates": "19 octobre 1815, Ossages — 23 juillet 1895, Tilh",
    "rows": [
      {
        "k": "Décès (acte lu)",
        "v": "Décédé le 23 juillet 1895 à 4 h à Tilh, maison « Andeluc-du-bec », 75 ans déclarés, laboureur, natif d'Ossages, époux de Jeanne Victor, fils de feu Jean Dussarps et de feue Françoise Bergès (4 E 316/20, vue 41, acte n° 12).",
        "s": "acte"
      },
      {
        "k": "Naissance identifiée",
        "v": "19 octobre 1815 à Ossages (xid=941833, recensé à 3 ans au Tolou en 1819). Son frère cadet Jean Pierre (né le 17 octobre 1818) s'est marié à Habas en 1864 et y est décédé en 1904, ce qui l'écarte.",
        "s": "indexe"
      },
      {
        "k": "Union & présence à Tilh",
        "v": "Époux de Jeanne Victor (vivante en 1895) ; laboureur présent et consentant au mariage de son fils Jean le 5 août 1892 à Tilh (4 E 316/19, vue 30).",
        "s": "acte"
      },
      {
        "k": "Enfants attestés",
        "v": "Marguerite Dessarps (née à Ossages le 22 juillet 1853, index Bas Adour ; mariée à Tilh en 1879) et Jean Dussarps (né à Tilh le 19 juin 1858).",
        "s": "indexe"
      }
    ],
    "note": "Premier des trois « Jean Dussarps » successifs (1815, 1858, 1900). L'âge de « 75 ans » déclaré en 1895 par deux voisins (Pierre Galin et Jean Lagelouze) correspond à un arrondissement courant de quatre ans par rapport à 1815 (79 ans et 9 mois).",
    "missing": "L'acte de naissance de Marguerite (22 juillet 1853, Ossages, 4 E 214/6) pour vérifier son âge exact (37 ans) et son mariage avec Jeanne Victor (antérieur à juillet 1853).",
    "docs": [
      {
        "idx": 18,
        "label": "Décès 1895 (vue 41)"
      },
      {
        "idx": 6,
        "label": "Mariage du fils 1892"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      },
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      }
    ],
    "places": [
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "naissance 1815, Le Tolou (1819)"
      },
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "décès 1895, maison Andeluc-du-bec"
      }
    ],
    "hasTrajectory": true
  },
  "jeanne-victor": {
    "id": "jeanne-victor",
    "gen": "G6 · 1823–1915 · Lignée paternelle",
    "status": "acte",
    "lineage": "victor",
    "name": "Jeanne Victor",
    "dates": "12 janvier 1823, Maslacq (64) — 8 novembre 1915, Tilh (92 ans)",
    "rows": [
      {
        "k": "Naissance (acte lu)",
        "v": "Née le 12 janvier 1823 à 10 h à Maslacq (Basses-Pyrénées), déclarée le 13 janvier 1823 (AD64 5Mi367/1, vue 1402), fille légitime de « le Sieur Victor », journalier de 35 ans (~1787–1788, ne sait signer), et de « Marie de Rey de Baigts ».",
        "s": "acte"
      },
      {
        "k": "Sœurs cadettes à Maslacq",
        "v": "Deux sœurs cadettes attestées sur originaux (dépouillement exhaustif TD 1803–1843) : Catherine Victor (née le 23 juillet 1827, 5Mi367/1 vue 1435 ; épouse de Jacques Beyrière à Tilh en 1900) et Marie Victor (14 août – 9 septembre 1832, maison « Lavignotte », 5Mi367/1 vue 1474 et 5Mi367/2 vue 985).",
        "s": "acte"
      },
      {
        "k": "Décès (acte lu)",
        "v": "Décédée le 8 novembre 1915 à 20 h à Tilh, maison « Grand-Guzé », ménagère, 92 ans (92 ans et 9 mois exacts), née à Maslacq (Basses-Pyrénées), veuve de Jean-Pierre Dussarps, fille de feu Pierre Victor et de feue Marie Rey (4 E 316/23, vue 36, acte n° 30).",
        "s": "acte"
      },
      {
        "k": "Présence à Tilh & descendance",
        "v": "Laboureuse domiciliée à Tilh, présente et consentante au mariage de son fils en 1892 (4 E 316/19, vue 30) ; attestée vivante au décès de son mari le 23 juillet 1895 (4 E 316/20, vue 41). Mère de Marguerite (Ossages, 22 juillet 1853) et Jean (Tilh, 19 juin 1858).",
        "s": "acte"
      }
    ],
    "note": "Son acte de naissance à Maslacq (12 janvier 1823, 5Mi367/1 vue 1402) confirme son âge au décès en 1915, rattache sa sœur Catherine (née en 1827) et ouvre la piste de Baigts-de-Béarn via la mention « Marie de Rey de Baigts ».",
    "missing": "Son acte de mariage avec Jean Dussarps (antérieur à juillet 1853, Ossages 4 E 214/8 ou Tilh 4 E 316/10, non numérisés aux AD40), décisif pour trancher entre les deux pistes de Baigts-de-Béarn.",
    "docs": [
      {
        "idx": 22,
        "label": "Naissance 1823 (Maslacq)"
      },
      {
        "idx": 21,
        "label": "Décès 1915 (vue 36)"
      },
      {
        "idx": 18,
        "label": "Décès du mari 1895"
      },
      {
        "idx": 6,
        "label": "Mariage du fils 1892"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-23",
        "label": "Registre 4 E 316/23"
      },
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      }
    ],
    "places": [
      {
        "placeId": "Maslacq",
        "label": "Maslacq",
        "detail": "naissance 12 janv. 1823"
      },
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "décès 1915 (92 ans), maison Grand-Guzé"
      }
    ],
    "hasTrajectory": true
  },
  "jean-sousleys": {
    "id": "jean-sousleys",
    "gen": "G6 · ~1825–1903 · Lignée maternelle",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Jean-Baptiste Sousleys",
    "dates": "~1825–1826, Poyartin — 12 janvier 1903, Tilh (77 ans)",
    "rows": [
      {
        "k": "Décès (acte lu)",
        "v": "Décédé le 12 janvier 1903 à 13 h à Tilh, maison « Grand Gaüzé », 77 ans, cultivateur, natif de Poyartin, veuf d'Anne Duboy, fils de feu Jean Sousleys et de feue Jeanne Lapeyre (4 E 316/20, vue 92, acte n° 2).",
        "s": "acte"
      },
      {
        "k": "Mariage",
        "v": "Marié le 16 janvier 1856 à Pomarez avec Anne Duboy (index Bas Adour, xid=328098, confirmant les parents).",
        "s": "indexe"
      },
      {
        "k": "Fratrie de ses 6 enfants (Pomarez)",
        "v": "Jean (1856), Marguerite (1858–1858), Jeanne (1860–1862), Pierre (1861, marié à Tilh en 1894 avec Marie Minjuzan), Marie (31 juillet / 1er août 1864, lignée directe) et Jean (1866).",
        "s": "indexe"
      },
      {
        "k": "Présence à Tilh",
        "v": "Laboureur domicilié à Tilh, présent et consentant au mariage de sa fille Marie le 5 août 1892 (4 E 316/19, vue 30, nommé « Jean Sousleys »).",
        "s": "acte"
      }
    ],
    "note": "L'acte de 1903 livre son prénom complet (Jean-Baptiste), sa commune natale (Poyartin) et les noms de ses parents, ouvrant la remontée vers Pomarez et Bonnut.",
    "missing": "Son acte de naissance à Poyartin (~1825–1826, commune absente des index libres) et l'acte original de son mariage de 1856 à Pomarez.",
    "docs": [
      {
        "idx": 20,
        "label": "Décès 1903 (vue 92)"
      },
      {
        "idx": 6,
        "label": "Mariage de Marie 1892"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      },
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      }
    ],
    "places": [
      {
        "placeId": "Poyartin",
        "label": "Poyartin",
        "detail": "naissance ~1825"
      },
      {
        "placeId": "Pomarez",
        "label": "Pomarez",
        "detail": "mariage 1856, 6 enfants"
      },
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "décès 1903, maison Grand Gaüzé"
      }
    ],
    "hasTrajectory": true
  },
  "anne-duboy": {
    "id": "anne-duboy",
    "gen": "G6 · † 1870 · Lignée maternelle",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Anne Duboy",
    "dates": "Mariée le 16 janvier 1856 à Pomarez — † 27 juin 1870, Saint-Girons",
    "rows": [
      {
        "k": "Mariage & père",
        "v": "Épouse Jean-Baptiste Sousleys le 16 janvier 1856 à Pomarez (xid=328098) ; fille de Jean Duboy.",
        "s": "indexe"
      },
      {
        "k": "Mention de décès",
        "v": "Déclarée décédée à Saint-Girons (Basses-Pyrénées) le 27 juin 1870 dans l'acte de mariage de sa fille en 1892 (4 E 316/19, vue 30) et citée comme épouse défunte en 1903 (4 E 316/20, vue 92).",
        "s": "acte"
      },
      {
        "k": "Vérification AD64",
        "v": "Absente des six actes du registre des décès de Saint-Girons pour l'année 1870 (5Mi479/1, vues 879–881).",
        "s": "acte"
      },
      {
        "k": "Descendance",
        "v": "Mère de six enfants nés à Pomarez entre 1856 et 1866, dont Marie Sousleys (1864).",
        "s": "indexe"
      }
    ],
    "note": "Premier point d'attache documenté de la lignée avec Saint-Girons-en-Béarn, vingt-deux ans avant le mariage de 1892.",
    "missing": "Son acte de mariage original de 1856 à Pomarez (nom complet de sa mère et lieu de naissance) et l'acte de décès effectif autour de 1870.",
    "docs": [
      {
        "idx": 6,
        "label": "Mariage de Marie 1892"
      },
      {
        "idx": 20,
        "label": "Décès du mari 1903"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      },
      {
        "href": "registres.html#4E316-20",
        "label": "Registre 4 E 316/20"
      }
    ],
    "places": [
      {
        "placeId": "Pomarez",
        "label": "Pomarez",
        "detail": "mariage 1856, 6 enfants"
      },
      {
        "placeId": "Saint-Girons-en-Béarn",
        "label": "Saint-Girons-en-Béarn",
        "detail": "décès déclaré 27 juin 1870"
      }
    ],
    "hasTrajectory": true
  },
  "jean-gaits-g6": {
    "id": "jean-gaits-g6",
    "gen": "G6 · Branche Gaïts × Destizons (Mouscardès / Ossages / Estibeaux)",
    "status": "acte",
    "lineage": "gaits",
    "name": "Jean Gaïts × Marie Destizons",
    "dates": "Jean ° Mouscardès, † 3 août 1905 Ossages · Marie ° Estibeaux, † 18 août 1935 Ossages",
    "rows": [
      {
        "k": "Filiation prouvée (G6 → G5)",
        "v": "Cultivateurs domiciliés à Ossages, présents et consentants au mariage de leur fils Alexis le 18 février 1897 à Tilh (<code>4 E 316/19</code>, vues 81–82) et de leur fille Elizabeth (née à Mouscardès le 18 avril 1881) le 17 avril 1904 (<code>4 E 316/19</code>, vues 165–166 ; témoin leur fils François né v. 1868) ; ne savent signer.",
        "s": "acte"
      },
      {
        "k": "Décès à Ossages & fratrie",
        "v": "Jean Gaïts, natif de Mouscardès, décède le 3 août 1905 à Ossages ; Marie Destizons, native d'Estibeaux, décède le 18 août 1935 à Ossages (index Bas Adour). Autres enfants relevés : Georges (m. 1898, † 1948 Ossages) et Jean († 1907 Ossages).",
        "s": "indexe"
      },
      {
        "k": "Remontée indexée G7–G8 (Bas Adour)",
        "v": "Côté Gaïts : G7 Pierre Gaïts × Jeanne Suberchicot (native de Mouscardès, † 5 novembre 1848 à Dax, fille en G8 de Bertrand Suberchicot × Marthe Parcabe). Côté Destizons : G7 Georges Destizons × Jeanne Sintas (native d'Estibeaux, † 7 août 1910 à Ossages, fille en G8 de Jean Sintas × Marie Guichemerre).",
        "s": "indexe"
      },
      {
        "k": "Piste homonyme écartée",
        "v": "La piste de Baigts-de-Béarn (Jean Gaïts, 1844–1921, garde champêtre à Tilh × Sophie Pigaille) est réfutée par l'acte de mariage du 18 février 1897 : toute la branche Gaïts × Destizons reste ancrée en Chalosse.",
        "s": "acte"
      }
    ],
    "note": "Quatre générations (G5 à G8) s'ancrent dans un rayon de 8 km autour de Mouscardès, Ossages, Estibeaux et Habas, sans bascule dans les Pyrénées-Atlantiques.",
    "missing": "Les registres de Mouscardès et d'Estibeaux (communes non indexées au Bas Adour) et les actes d'Ossages/Dax (1848, 1905, 1910, 1935) pour vérifier sur originaux et trancher les parents de Pierre Gaïts (G8).",
    "docs": [
      {
        "idx": 25,
        "label": "Mariage Alexis 1897 (vue 81)"
      },
      {
        "idx": 26,
        "label": "Mariage Alexis 1897 (vue 82)"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      }
    ],
    "places": [
      {
        "placeId": "Mouscardès",
        "label": "Mouscardès",
        "detail": "naissance Jean Gaïts"
      },
      {
        "placeId": "Estibeaux",
        "label": "Estibeaux",
        "detail": "naissance Marie Destizons"
      },
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "cultivateurs, † 1905 / † 1935"
      }
    ],
    "hasTrajectory": true
  },
  "pierre-dubroca-g6": {
    "id": "pierre-dubroca-g6",
    "gen": "G6 · Branche Dubroca × Siberchicot (Tilh / Ossages)",
    "status": "acte",
    "lineage": "gaits",
    "name": "Pierre Dubroca × Jeanne Siberchicot",
    "dates": "Pierre ° v. 1847–1848 Tilh (vivant 1921) · Jeanne ° 1853 Ossages – † 4 fév. 1910 Tilh",
    "rows": [
      {
        "k": "Filiation prouvée (G6 → G5)",
        "v": "Domiciliés à Tilh, présents et consentants aux mariages de leur fille Jeanne le 18 février 1897 (<code>4 E 316/19</code>, vues 81–82) et de leur fils Jean le 3 janvier 1908 (vues 194–195), parents de Pierre né le 2 décembre 1891 (<code>4 E 316/17</code>, vue 16). Pierre Dubroca, né à Tilh v. 1847–1848, est recensé patron cultivateur à 74 ans maison « Petit-Galin » en 1921 (<code>6 M 176</code>, vue 8) et vivant le 28 mai 1921 (<code>4 E 316/23</code>, vue 71).",
        "s": "acte"
      },
      {
        "k": "Décès de Jeanne Siberchicot (acte lu)",
        "v": "Décédée le 4 février 1910 à Tilh, maison « Petit-Galin », âgée de 56 ans (née le 2 octobre 1853 à Ossages [index]), cultivatrice, native d'Ossages, épouse de Pierre Dubroca, fille de feu Jean Siberchicot et feue Élisabeth Guichemerre (<code>4 E 316/23</code>, vue 2, acte n° 5).",
        "s": "acte"
      },
      {
        "k": "Parents G7 prouvés sur f002",
        "v": "Jean Siberchicot (né le 16 juin 1816 à Ossages [index]) × Élisabeth Guichemerre (née le 4 février 1825 à Ossages [index]), mariés le 25 avril 1845 à Ossages [index] — six enfants nés à Ossages (1846–1858).",
        "s": "acte"
      },
      {
        "k": "Remontée indexée G8 → G10 (Bas Adour)",
        "v": "G8 : Jean Siberchicot (1782 Ossages) × Jeanne [Isabelle] Peyrucaing (1784 Habas, m. 27 juin 1806 Ossages, fille de Jean Peyrucan × Jeanne Cazaux m. 1778 Habas) et Jean Guichemerre × Élisabeth Bedouret (1779 Ossages, m. 18 décembre 1803 Ossages, issus de Jean Guichemerre × Catherinne Dubrasquet et François Bedouret × Jeanne Bienabe). G9 : Jean Siberchicot × Margueritte Lesbordes (m. 19 février 1773 Ossages). G10 : Barthélemi Siberchicot.",
        "s": "indexe"
      }
    ],
    "note": "L'acte de décès de 1910 (f002) ouvre quatre générations supplémentaires côté Siberchicot × Guichemerre à Ossages et Habas, où reparaissent les mêmes patronymes alliés que côté Dussarps.",
    "missing": "La naissance (~1847–1848) et le mariage (~1871–1874) de Pierre Dubroca à Tilh (hors index Bas Adour, non numérisés aux AD40), son décès après 1927 et la vérification visuelle des actes d'Ossages et Habas (1773–1853).",
    "docs": [
      {
        "idx": 28,
        "label": "Décès Jeanne Siberchicot 1910 (vue 2)"
      },
      {
        "idx": 25,
        "label": "Mariage Jeanne Dubroca 1897 (vue 81)"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-23",
        "label": "Registre 4 E 316/23"
      },
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      }
    ],
    "places": [
      {
        "placeId": "Ossages",
        "label": "Ossages",
        "detail": "naissance Jeanne Siberchicot (1853)"
      },
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "Pierre ~1847 · † 1910 maison Petit-Galin"
      }
    ],
    "hasTrajectory": true
  },
  "jean-1858": {
    "id": "jean-1858",
    "gen": "G5 · Arrière-arrière-grand-père",
    "status": "acte",
    "lineage": "dussarps",
    "name": "Jean Dussarps",
    "dates": "Né à Tilh le 19 juin 1858 · attesté vivant le 12 février 1925",
    "rows": [
      {
        "k": "Naissance",
        "v": "Tilh, 19 juin 1858 (date donnée par l'acte de mariage de 1892 et confirmée par l'index FamilySearch).",
        "s": "acte"
      },
      {
        "k": "Profession & présence",
        "v": "Laboureur, domicilié à Tilh. Recensé en 1921 à 62 ans (6 M 176, ménage n° 31), présent et consentant aux mariages de sa fille Irma (9 février 1920) et de son fils Jean (12 février 1925, 4 E 316/24 vues 153–154), signe « Dussarps » ; aucun décès relevé à Tilh sur 1922–1927.",
        "s": "acte"
      },
      {
        "k": "Mariage & enfants",
        "v": "Épouse Marie Sousleys à Tilh le 5 août 1892 (acte n° 9). Père d'Irma (1893–1975), Louise (1895), Louis (24 août 1897 – † 6 septembre 1898, maison Andelucq-du-haut, 4 E 316/20 vue 61) et Jean (1er décembre 1900).",
        "s": "acte"
      },
      {
        "k": "Mariage de la fille aînée Irma (1920)",
        "v": "Irma Dussarps épouse Laurent Darracq (cultivateur, né à Amou en 1885) le 9 février 1920 à Tilh (4 E 316/24, vues 103–104, acte n° 7 ; contrat devant Me Gaston Lolom, Amou). Trois enfants nés à Tilh (maison « Jeanblanc ») sur 1922–1926 : André (23 octobre 1922), Élise (27 avril 1925) et Joseph (26 novembre 1926).",
        "s": "acte"
      },
      {
        "k": "Sœur attestée",
        "v": "Marguerite Dessarps, née le 22 juillet 1853 à Ossages (index Bas Adour), mariée à Jean Dupiot à Tilh le 24 janvier 1879 (index FamilySearch).",
        "s": "indexe"
      }
    ],
    "note": "Présent et signataire au mariage de son fils Jean le 12 février 1925, et absent des décès de Tilh 1922–1927 (4 E 316/24) : décédé après 1927 ou hors Tilh.",
    "missing": "L'acte de naissance original du 19 juin 1858 (cote 4 E 316/6, non numérisée) et sa date de décès après 1927.",
    "docs": [
      {
        "idx": 6,
        "label": "Mariage 1892"
      },
      {
        "idx": 23,
        "label": "Mariage de Jean 1925"
      },
      {
        "idx": 19,
        "label": "Décès Louis 1898"
      },
      {
        "idx": 15,
        "label": "Recensement 1921"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      },
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      },
      {
        "href": "registres.html#6M176-1921",
        "label": "Registre 6 M 176"
      }
    ],
    "places": [
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "naissance 1858, mariage 1892, recensé 1921 (ménage 31)"
      }
    ],
    "hasTrajectory": false
  },
  "marie-sousleys": {
    "id": "marie-sousleys",
    "gen": "G5 · Arrière-arrière-grand-mère",
    "status": "acte",
    "lineage": "sousleys",
    "name": "Marie Sousleys",
    "dates": "Née à Pomarez le 31 juillet 1864 · attestée vivante le 12 février 1925",
    "rows": [
      {
        "k": "Naissance",
        "v": "Pomarez, 31 juillet 1864 (acte de mariage de 1892 ; 1er août dans la table du Bas Adour ; 29 ans en 1893).",
        "s": "acte"
      },
      {
        "k": "Profession & présence",
        "v": "Cultivatrice, domiciliée à Tilh. Recensée en 1921 à 57 ans (« Sousluys », ménage n° 31), présente et consentante aux mariages d'Irma (9 février 1920) et de Jean (12 février 1925, 4 E 316/24 vues 153–154 ; déclare ne savoir signer). Absente des décès de Tilh jusqu'en fin 1927.",
        "s": "acte"
      },
      {
        "k": "Union & enfants",
        "v": "Mariée à Jean Dussarps le 5 août 1892 à Tilh ; mère d'Irma (1893–1975, mariée à Laurent Darracq le 9 février 1920 à Tilh, 4 E 316/24 vues 103–104 ; trois enfants nés à Tilh 1922–1926 : André, Élise, Joseph), Louise (1895), Louis (1897 – † 6 septembre 1898, 4 E 316/20 vue 61) et Jean (1900).",
        "s": "acte"
      },
      {
        "k": "Parents",
        "v": "Fille de Jean-Baptiste Sousleys (~1825–1903) et d'Anne Duboy († 1870) ; fratrie de six enfants à Pomarez.",
        "s": "acte"
      }
    ],
    "note": "Attestée vivante au mariage de son fils le 12 février 1925 et absente des décès de Tilh 1922–1927 (4 E 316/24) : décédée après 1927 ou hors Tilh.",
    "missing": "Son acte de naissance original à Pomarez (1864, antérieur à 1870) et sa date de décès après 1927.",
    "docs": [
      {
        "idx": 6,
        "label": "Mariage 1892"
      },
      {
        "idx": 23,
        "label": "Mariage de Jean 1925"
      },
      {
        "idx": 19,
        "label": "Décès Louis 1898"
      },
      {
        "idx": 15,
        "label": "Recensement 1921"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      },
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      },
      {
        "href": "registres.html#6M176-1921",
        "label": "Registre 6 M 176"
      }
    ],
    "places": [
      {
        "placeId": "Pomarez",
        "label": "Pomarez",
        "detail": "naissance 31 juil. 1864"
      },
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "mariage 1892, recensée 1921 (ménage 31)"
      }
    ],
    "hasTrajectory": true
  },
  "alexis-gaits-g5": {
    "id": "alexis-gaits-g5",
    "gen": "G5 · Branche Gaïts × Dubroca (Tilh / Mouscardès / Arsague)",
    "status": "acte",
    "lineage": "gaits",
    "name": "Alexis Gaïts × Jeanne Dubroca",
    "dates": "Alexis ° 17 juil. 1870, Mouscardès · Jeanne ° 24 août 1874, Tilh · m. 18 fév. 1897, Tilh",
    "rows": [
      {
        "k": "Mariage à Tilh (acte lu)",
        "v": "Mariés le 18 février 1897 à 18 h à Tilh, maison « Marchand » (<code>4 E 316/19</code>, vues 81–82, acte n° 3, devant l'adjoint Théodore Dessarps). Contrat de mariage le 10 janvier 1897 devant Me Paul Borie, notaire à Dax. Alexis signe « Gaigts Alexis » (puis « Gaits » en 1905 et « Gaïts » en 1925) ; Jeanne signe « Dubroca jeanne ».",
        "s": "acte"
      },
      {
        "k": "Origines & parents (G6)",
        "v": "Alexis Gaïts, cultivateur, né à Mouscardès le 17 juillet 1870, fils de Jean Gaïts et Marie Destizons (cultivateurs à Ossages) ; Jeanne Dubroca, cultivatrice, née à Tilh le 24 août 1874, fille de Pierre Dubroca et Jeanne Siberchicot (domiciliés à Tilh). Les quatre parents sont présents et consentants, et déclarent ne savoir signer.",
        "s": "acte"
      },
      {
        "k": "Sept enfants à Tilh (1897–1909)",
        "v": "Résident maison « Marchand / Marchant » de 1897 à 1909 : Madeleine (1898), Marie (1899), Louis (1901), Paul (1903, apprenti charpentier à Tilh maison « Pouqué » en 1921), Jeanne (27 septembre 1905, <code>4 E 316/17</code> vue 144, lignée directe), Henri (1907) et Irène (1er août 1909, <code>4 E 316/17</code> vue 177).",
        "s": "acte"
      },
      {
        "k": "Départ pour Arsague",
        "v": "Absents du recensement de Tilh 1921 (<code>6 M 176</code>) ; cultivateurs domiciliés à Arsague, présents et consentants au mariage de leur fille Jeanne le 12 février 1925 à Tilh (<code>4 E 316/24</code>, vues 153–154).",
        "s": "acte"
      }
    ],
    "note": "L'acte de mariage de 1897 établit la continuité des graphies Gaigts / Gaits / Gaïts, réfute la piste homonyme de Baigts-de-Béarn et identifie les quatre grands-parents maternels de Jeanne Gaïts.",
    "missing": "L'acte de naissance d'Alexis Gaïts (17 juillet 1870, Mouscardès), celui de Jeanne Dubroca (24 août 1874, Tilh) et leurs recensements et décès à Arsague après 1925.",
    "docs": [
      {
        "idx": 25,
        "label": "Mariage 1897 (vue 81)"
      },
      {
        "idx": 26,
        "label": "Mariage 1897 (vue 82)"
      },
      {
        "idx": 27,
        "label": "Naissance Jeanne 1905 (vue 144)"
      },
      {
        "idx": 23,
        "label": "Mariage Jeanne 1925 (vue 153)"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      },
      {
        "href": "registres.html#4E316-17",
        "label": "Registre 4 E 316/17"
      },
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      }
    ],
    "places": [
      {
        "placeId": "Mouscardès",
        "label": "Mouscardès",
        "detail": "naissance Alexis (1870)"
      },
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "mariage 1897, maison Marchand, 7 enfants"
      },
      {
        "placeId": "Arsague",
        "label": "Arsague",
        "detail": "cultivateurs domiciliés en 1925"
      }
    ],
    "hasTrajectory": true
  },
  "jean-1900": {
    "id": "jean-1900",
    "gen": "G4 · Arrière-grand-père",
    "status": "acte",
    "lineage": "dussarps",
    "name": "Jean Dussarps",
    "dates": "Né à Tilh le 1er décembre 1900 · marié le 12 février 1925",
    "rows": [
      {
        "k": "Naissance",
        "v": "Tilh, 1er décembre 1900 (date confirmée sur son acte de mariage du 12 février 1925 ; index Bas Adour : 2 décembre 1900).",
        "s": "acte"
      },
      {
        "k": "Mariage & contrat",
        "v": "Épouse Jeanne Gaïts le 12 février 1925 à 18 h à Tilh (4 E 316/24, vues 153–154, acte n° 1), en présence et avec le consentement de ses parents Jean Dussarps (1858) et Marie Sousleys, tous deux vivants. Contrat de mariage passé le 10 février 1925 devant Me Gascouin, notaire à Orthez.",
        "s": "acte"
      },
      {
        "k": "Profession & écriture",
        "v": "Cultivateur, domicilié à Tilh. Recensé à 20 ans au foyer parental en 1921 (6 M 176, ménage n° 31) ; signe « Jean Dussarps » à son mariage et comme déclarant voisin le 13 mai 1925 (vue 196), puis « Dussarps » sur l'acte de Georges en juin 1926.",
        "s": "acte"
      },
      {
        "k": "Descendance (1922–1927)",
        "v": "Le balayage exhaustif des naissances de Tilh 1922–1927 (4 E 316/24, vues 1–40) établit qu'aucun autre enfant du couple n'est né à Tilh sur cette période : Georges (26 juin 1926) est l'aîné.",
        "s": "acte"
      },
      {
        "k": "Fratrie attestée à Tilh",
        "v": "Irma (14 octobre 1893 – † 16 juin 1975 à Baigts-de-Béarn, mariée à Laurent Darracq le 9 février 1920 à Tilh), Louise (12 mai 1895, 25 ans au foyer en 1921), Louis (24 août 1897 – † 6 septembre 1898 à Tilh, 4 E 316/20 vue 61).",
        "s": "acte"
      }
    ],
    "note": "L'acte de mariage du 12 février 1925 lève l'ambiguïté de l'acte de 1926 (où le chiffre final de 1900 manquait en bord de page), confirme la présence de ses deux parents vivants et mentionne un contrat de mariage à Orthez.",
    "missing": "La minute du contrat de mariage du 10 février 1925 (Me Gascouin, Orthez, AD64), les naissances éventuelles après 1927 et sa date de décès.",
    "docs": [
      {
        "idx": 23,
        "label": "Mariage 1925 (vue 153)"
      },
      {
        "idx": 24,
        "label": "Mariage 1925 (vue 154)"
      },
      {
        "idx": 15,
        "label": "Recensement 1921"
      },
      {
        "idx": 11,
        "label": "Acte Georges 1926"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      },
      {
        "href": "registres.html#4E316-17",
        "label": "Registre 4 E 316/17"
      },
      {
        "href": "registres.html#6M176-1921",
        "label": "Registre 6 M 176"
      }
    ],
    "places": [
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "naissance 1900, mariage 1925, maison Guye (1926)"
      }
    ],
    "hasTrajectory": false
  },
  "jeanne-gaits": {
    "id": "jeanne-gaits",
    "gen": "G4 · Arrière-grand-mère",
    "status": "acte",
    "lineage": "gaits",
    "name": "Jeanne Gaïts",
    "dates": "Née à Tilh le 27 septembre 1905 · mariée le 12 février 1925",
    "rows": [
      {
        "k": "Naissance (acte lu)",
        "v": "Née le 27 septembre 1905 à 2 h à Tilh, maison « Marchand » (<code>4 E 316/17</code>, vue 144, acte n° 20), déclarée par son père Alexis Gaïts (laboureur, 35 ans, signe « Gaits »), mère Jeanne Dubroca (cultivatrice, 31 ans). Mention marginale du mariage avec Jean Dussarps à Tilh le 12 février 1925.",
        "s": "acte"
      },
      {
        "k": "Parents (G5) & fratrie",
        "v": "Cinquième des sept enfants d'Alexis Gaïts et Jeanne Dubroca nés à Tilh (1898–1909), mariés à Tilh le 18 février 1897 (<code>4 E 316/19</code>, vues 81–82) puis établis cultivateurs à Arsague avant 1921.",
        "s": "acte"
      },
      {
        "k": "Mariage & contrat",
        "v": "Épouse Jean Dussarps à Tilh le 12 février 1925 à 18 h (<code>4 E 316/24</code>, vues 153–154, acte n° 1), signe « Gaïts Jeanne ». Contrat de mariage du 10 février 1925 devant Me Gascouin, notaire à Orthez.",
        "s": "acte"
      },
      {
        "k": "Profession & domicile",
        "v": "Ménagère ; domiciliée à Arsague lors de son mariage en février 1925, puis à Tilh (maison « Guye ») à la naissance de Georges le 26 juin 1926 (aucun autre enfant né à Tilh sur 1922–1927).",
        "s": "acte"
      }
    ],
    "note": "Son acte de naissance de 1905 (vue 144) et le mariage de ses parents en 1897 (vues 81–82) rattachent toute sa lignée maternelle à Tilh, Ossages, Mouscardès et Estibeaux.",
    "missing": "La date et le lieu de son décès (aucune mention marginale de décès sur son acte de naissance de 1905) et la minute du contrat de mariage de 1925.",
    "docs": [
      {
        "idx": 27,
        "label": "Naissance 1905 (vue 144)"
      },
      {
        "idx": 23,
        "label": "Mariage 1925 (vue 153)"
      },
      {
        "idx": 24,
        "label": "Mariage 1925 (vue 154)"
      },
      {
        "idx": 25,
        "label": "Mariage des parents 1897"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-17",
        "label": "Registre 4 E 316/17"
      },
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      },
      {
        "href": "registres.html#4E316-19",
        "label": "Registre 4 E 316/19"
      }
    ],
    "places": [
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "naissance 1905 (Marchand), foyer maison Guye (1926)"
      },
      {
        "placeId": "Arsague",
        "label": "Arsague",
        "detail": "domicile au mariage (fév. 1925)"
      }
    ],
    "hasTrajectory": true
  },
  "georges-1926": {
    "id": "georges-1926",
    "gen": "G3 · Point de départ de l'enquête",
    "status": "acte",
    "lineage": "dussarps",
    "name": "Georges Dussarps",
    "dates": "26 juin 1926, Tilh — 12 juillet 2014, Sauveterre-de-Béarn (88 ans)",
    "rows": [
      {
        "k": "Naissance",
        "v": "Tilh, 26 juin 1926 à 3 h, maison « Guye » (registre 4 E 316/24, vue 30, acte n° 10), fils aîné de Jean Dussarps et Jeanne Gaïts (mariés à Tilh le 12 février 1925 ; aucun autre enfant du couple né à Tilh entre 1922 et 1927).",
        "s": "acte"
      },
      {
        "k": "Mariage",
        "v": "Saint-Girons-en-Béarn, 1er mai 1950, avec Yvonne Bernadicou (1927–2022) — mention marginale lue sur l'acte de naissance <code>4 E 316/24</code> vue 30, transcrite au tribunal de Dax le 4 mai 1950.",
        "s": "acte"
      },
      {
        "k": "Décès",
        "v": "Sauveterre-de-Béarn, 12 juillet 2014, à 88 ans (acte n° 19, fichier INSEE).",
        "s": "officiel"
      },
      {
        "k": "Parcours militaire",
        "v": "Maquis à 17 ans ; 15 ans d'armée : brigadier rengagé et intendant à <b>Spire (Allemagne, FFA) dès 1946–1947</b>, Corée-du-Sud, Indochine où il fut blessé, puis Algérie dans la même unité que le lieutenant Jacques Chirac (qu'il aurait pris sous son aile, <i>« car, disait-il, il n'avait pas l'expérience du terrain »</i>). Maréchal des logis-major (<code>MAL LOGIS MAJOR</code>), chef comptable au 3<sup>e</sup> escadron du 11<sup>e</sup> RCA puis du 6<sup>e</sup> Régiment de Chasseurs d'Afrique (Münsingen, hiver 1955–1956 ; La Sénia, Tipasa, Tlemcen, Souk el Arba, Picard). Sources : <a href=\"https://www.unabcc.org/app/download/20866633/BULLETIN+n%C2%B0+7.pdf\" target=\"_blank\" rel=\"noopener\"><i>Bulletin</i> n° 7</a> (janvier 2014, p. 21 — Spire 1946–1947), <a href=\"https://www.unabcc.org/app/download/20873446/BULLETIN+n%C2%B0+4.pdf\" target=\"_blank\" rel=\"noopener\"><i>Bulletin</i> n° 4</a> (juin 2012, p. 4), <a href=\"https://www.unabcc.org/app/download/20866705/BULLETIN+n%C2%B0+5.pdf\" target=\"_blank\" rel=\"noopener\"><i>Bulletin</i> n° 5</a> (janvier 2013, p. 4), <a href=\"https://www.unabcc.org/app/download/19762011/BULLETIN+n%C2%B0+9.pdf\" target=\"_blank\" rel=\"noopener\"><i>Bulletin</i> n° 9</a> (janvier 2015, p. 4 — nécrologie et photographie à Münsingen, et p. 7), <a href=\"https://www.sudouest.fr/pyrenees-atlantiques/sauveterre-de-bearn/le-deces-du-truculent-georges-dussarps-8505762.php\" target=\"_blank\" rel=\"noopener\"><i>Sud-Ouest</i></a> (14 juillet 2014) et <a href=\"https://www.larepubliquedespyrenees.fr/pyrenees-atlantiques/saint-girons/figure-du-canton-d-orthez-georges-dussarps-n-est-plus-4839135.php\" target=\"_blank\" rel=\"noopener\"><i>La République des Pyrénées</i></a> (15 juillet 2014, Pierre-Olivier Julien).",
        "s": "presse"
      },
      {
        "k": "Décorations",
        "v": "Médaille militaire (décret du 16 décembre 1960, JO du 4 janvier 1961) ; chevalier de l'ordre national du Mérite (décret du 14 mai 2013, JO du 15 mai 2013, <code>JORFTEXT000027408485</code>). Sources : <a href=\"https://archives.legiondhonneur.fr/rechercher/liste-unique-des-decores-publique?detail=710295\" target=\"_blank\" rel=\"noopener\">Grande Chancellerie n° 710295</a>, <a href=\"https://jorfsearch.steinertriples.ch/name/Georges%20Dussarps\" target=\"_blank\" rel=\"noopener\"><i>Journal officiel</i> (JORFSearch)</a> et <a href=\"https://www.paysdesgaves.com/article-saint-girons-georges-dussarps-chevalier-de-l-ordre-national-du-merite-118950575.html\" target=\"_blank\" rel=\"noopener\"><i>Le Pays des Gaves</i></a> (7 juillet 2013).",
        "s": "presse"
      },
      {
        "k": "Vie locale & engagements",
        "v": "Salarié et syndicaliste au complexe de Lacq (retrouvailles à Pau face à Jacques Chirac alors ministre de l'Agriculture, suivies d'un échange annuel de vœux) ; fondateur et président durant 43 ans de l'AAPPMA de <b>La Gaule puyolaise</b>, à l'origine de la <b>création de la pisciculture de Saint-Girons</b> (<a href=\"https://www.larepubliquedespyrenees.fr/pyrenees-atlantiques/saint-girons/figure-du-canton-d-orthez-georges-dussarps-n-est-plus-4839135.php\" target=\"_blank\" rel=\"noopener\"><i>La République des Pyrénées</i></a>, 15 juillet 2014) ; trois mandats de conseiller municipal de Saint-Girons-en-Béarn (attesté sur la <a href=\"https://politique.pappers.fr/commune/document/3bd0a036f4e695487655d5d5f646db8048e3fae0\" target=\"_blank\" rel=\"noopener\">délibération municipale du 25 janvier 2008</a>).",
        "s": "presse"
      }
    ],
    "note": "Pivot de l'enquête : sa naissance à Tilh rattache la branche de Saint-Girons-en-Béarn au foyer landais.",
    "missing": "L'acte de mariage du 1er mai 1950 à la mairie de Saint-Girons-en-Béarn (librement communicable depuis mai 2025), qui précise la filiation exacte d'Yvonne Bernadicou.",
    "docs": [
      {
        "idx": 11,
        "label": "Acte de naissance 1926"
      },
      {
        "idx": 23,
        "label": "Mariage des parents 1925"
      },
      {
        "idx": 13,
        "label": "Mention marginale 1950"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      }
    ],
    "places": [
      {
        "placeId": "Tilh",
        "label": "Tilh",
        "detail": "naissance 26 juin 1926, maison Guye"
      },
      {
        "placeId": "Saint-Girons-en-Béarn",
        "label": "Saint-Girons-en-Béarn",
        "detail": "mariage 1er mai 1950, conseiller municipal"
      },
      {
        "placeId": "Sauveterre-de-Béarn",
        "label": "Sauveterre-de-Béarn",
        "detail": "décès 12 juillet 2014"
      }
    ],
    "hasTrajectory": true
  },
  "yvonne-bernadicou": {
    "id": "yvonne-bernadicou",
    "gen": "G3 · Épouse de Georges Dussarps",
    "status": "acte",
    "lineage": "bernadicou",
    "name": "Yvonne Bernadicou",
    "dates": "18 décembre 1927, Maslacq (64) — 31 août 2022, Saint-Girons-en-Béarn (94 ans)",
    "rows": [
      {
        "k": "Mariage (acte lu)",
        "v": "Saint-Girons-en-Béarn, 1er mai 1950, avec Georges Dussarps — nommée « Bernadicou Yvonne » dans la mention marginale de l'acte de naissance de Georges (AD40 <code>4 E 316/24</code>, vue 30, transcrite au tribunal de Dax le 4 mai 1950).",
        "s": "acte"
      },
      {
        "k": "Naissance",
        "v": "18 décembre 1927 à Maslacq (Pyrénées-Atlantiques, code INSEE 64367) — même village béarnais que Jeanne Victor un siècle plus tôt (fichier officiel INSEE des décès 2022, ligne 484161).",
        "s": "officiel"
      },
      {
        "k": "Décès",
        "v": "31 août 2022 à Saint-Girons-en-Béarn (Pyrénées-Atlantiques), acte de décès n° 2, à l'âge de 94 ans (fichier officiel INSEE 2022, ligne 484161 ; unique occurrence Yvonne Bernadicou sur 1970–2026).",
        "s": "officiel"
      },
      {
        "k": "Piste parentale (non prouvée)",
        "v": "D'après le dépouillement complet des 37 fiches matricules <code>BERNADICOU</code> des AD64 (classes 1880–1921), un seul résident est attesté à Maslacq en 1927 : Jean-Baptiste Bernadicou (né le 10 octobre 1901 à Bérenx, décédé le 19 décembre 1980 à Orthez ; fiche matricule classe 1921 n° 472) × Marie-Louise Gambade (née le 21 mars 1904 à Maslacq, décédée le 3 juillet 1992 à Orthez, mariés le 19 janvier 1924 à Argagnon). Cette souche est remontée sur actes originaux AD64 jusqu'au XVIII<sup>e</sup> siècle à Lanneplaà (Jean Bernadicou × Marie Baylechade).",
        "s": "hypothese"
      },
      {
        "k": "Réserve méthodologique",
        "v": "Un Fernand Bernadicou naît également à Maslacq 49 jours plus tard (5 février 1928 – décédé en 1995 à Pau, INSEE) ; Yvonne et Fernand ne pouvant être de la même mère, la filiation exacte d'Yvonne reste à prouver sur l'acte de mariage du 1er mai 1950 (mairie de Saint-Girons-en-Béarn, librement communicable depuis mai 2025).",
        "s": "hypothese"
      }
    ],
    "note": "Identité et mariage attestés sur la mention marginale de 1950 (4 E 316/24 vue 30) ; naissance à Maslacq et décès à Saint-Girons-en-Béarn établis par le fichier officiel INSEE 2022. La piste parentale Bernadicou (G4 à G8) est portée en pointillés avec un point d'interrogation tant que l'acte de 1950 n'est pas lu.",
    "missing": "L'acte de mariage du 1er mai 1950 à la mairie de Saint-Girons-en-Béarn (librement communicable depuis mai 2025) ou l'acte de décès n° 2 du 31 août 2022, pour trancher la filiation parentale.",
    "docs": [
      {
        "idx": 13,
        "label": "Mention marginale 1950 (vue 30)"
      },
      {
        "idx": 11,
        "label": "Acte Georges 1926"
      }
    ],
    "regs": [
      {
        "href": "registres.html#4E316-24",
        "label": "Registre 4 E 316/24"
      }
    ],
    "places": [
      {
        "placeId": "Maslacq",
        "label": "Maslacq",
        "detail": "naissance 18 déc. 1927"
      },
      {
        "placeId": "Saint-Girons-en-Béarn",
        "label": "Saint-Girons-en-Béarn",
        "detail": "mariage 1er mai 1950, décès 31 août 2022"
      }
    ],
    "hasTrajectory": true
  },
  "jb-bernadicou-g4": {
    "id": "jb-bernadicou-g4",
    "gen": "G4 · Hypothèse parentale — Souche Bernadicou (Bérenx / Maslacq, 64)",
    "status": "hypothese",
    "lineage": "bernadicou",
    "name": "? Jean-Baptiste Bernadicou × Marie-Louise Gambade",
    "dates": "Jean-Baptiste : 10 oct. 1901, Bérenx – 19 déc. 1980, Orthez · Marie-Louise : 21 mars 1904, Maslacq – 3 juil. 1992, Orthez · m. 19 janv. 1924, Argagnon",
    "rows": [
      {
        "k": "Professions",
        "v": "Jean-Baptiste Bernadicou : cultivateur (fiche matricule classe 1921, bureau de Pau, mat. 472, AD64 <code>ark:/81221/r355641zpxz5mk/f1</code>). Marie-Louise Gambade : profession non indiquée dans les sources consultées (mention marginale de 1901 et fichier INSEE).",
        "s": "acte"
      },
      {
        "k": "Naissance, mariage & décès",
        "v": "Jean-Baptiste Bernadicou, né le 10 octobre 1901 à Bérenx, maison Balié (AD64 Bérenx N 1893–1902, <code>ark:/81221/r18364z2cjprtk/f38</code>, acte n° 12), décédé le 19 décembre 1980 à Orthez (acte n° 1, INSEE et mention marginale). Marié le 19 janvier 1924 à Argagnon (mention marginale sur l'acte de naissance de 1901) avec Marie-Louise Gambade, née le 21 mars 1904 à Maslacq et décédée le 3 juillet 1992 à Orthez (acte n° 151, INSEE).",
        "s": "acte"
      },
      {
        "k": "Signalement physique & service militaire (AD64)",
        "v": "Portrait écrit lu sur sa fiche matricule (classe 1921, bureau de Pau, mat. 472, <code>ark:/81221/r355641zpxz5mk/f1</code>) : <b>1,70 m</b>, cheveux <b>châtain clair</b>, yeux <b>marrons</b>, front <b>moyen</b>, nez <b>rectiligne</b>, visage <b>allongé</b>, degré d'instruction <b>1</b> (sait lire et écrire). Incorporé au 49<sup>e</sup> RI (Bayonne) de mai 1922 à novembre 1923 (certificat de bonne conduite accordé). Mentions en bas de fiche : <i>« Frère tué à l'ennemi ou disparu »</i> et <i>« Famille de six Enfants »</i>.",
        "s": "acte"
      },
      {
        "k": "Domiciles successifs (fiche matricule)",
        "v": "Dépouillement des 37 fiches matricules <code>BERNADICOU</code> / <code>BERNARDICOU</code> des AD64 (classes 1880–1921) : Jean-Baptiste (indexé <i>Bernardicou Jean</i>, <code>ark:/81221/r355641zpxz5mk/f1</code>) est le seul à avoir résidé à Maslacq. Domiciles successifs : Argagnon, maison Bouyrie (12 février 1924 — René, né le 30 avril 1924 à Argagnon, † 1er avril 2004 à Serres-Sainte-Marie, INSEE), Maslacq chez M. Chardier (24 décembre 1924, puis 13 octobre 1928) et Mesplède (28 mars 1931 — André, né le 2 août 1935 à Mesplède, † 8 mai 2022 à Orthez, INSEE). Passé à la classe 1915 le 15 février 1937 comme « père de 3 enfants ».",
        "s": "acte"
      },
      {
        "k": "Réserve : le paradoxe des 49 jours (Fernand Bernadicou)",
        "v": "Hypothèse à confirmer sur l'acte de mariage du 1er mai 1950 : un Fernand Bernadicou naît également à Maslacq le 5 février 1928 († 26 mai 1995 à Pau, acte n° 627, INSEE), soit 49 jours après Yvonne (18 décembre 1927 à Maslacq). Yvonne et Fernand ne pouvant être issus de la même mère et Jean-Baptiste ayant 3 enfants en février 1937, un seul des deux peut être l'enfant de ce couple. Un Raymond Bernadicou naît par ailleurs le 21 avril 1936 à Saint-Girons-en-Béarn († 23 février 2000 à Pau, acte n° 256, INSEE), laissant ouverte la piste d'un frère cadet ou d'un proche parent de la même souche.",
        "s": "hypothese"
      }
    ],
    "note": "Filiation de Jean-Baptiste Bernadicou envers Pierre Bernadicou × Eugénie Cazenave (G5) prouvée sur acte de naissance de 1901 ; seul le raccordement G3 → G4 vers Yvonne Bernadicou (1927–2022) demeure hypothétique jusqu'à lecture de l'acte de 1950 ou de 1927.",
    "missing": "La copie intégrale de l'acte de mariage du 1er mai 1950 à la mairie de Saint-Girons-en-Béarn (librement communicable depuis mai 2025) ou de l'acte de décès n° 2 du 31 août 2022, ainsi que l'acte de naissance d'Yvonne (18 décembre 1927, mairie de Maslacq).",
    "docs": [
      {
        "idx": 13,
        "label": "Mention marginale 1950 (vue 30)"
      }
    ],
    "regs": [],
    "places": [
      {
        "placeId": "Bérenx",
        "label": "Bérenx",
        "detail": "naissance J.-B. (1901, maison Balié)"
      },
      {
        "placeId": "Argagnon",
        "label": "Argagnon",
        "detail": "mariage 19 janv. 1924"
      },
      {
        "placeId": "Maslacq",
        "label": "Maslacq",
        "detail": "naissance M.-L. (1904), foyer (1927)"
      },
      {
        "placeId": "Orthez",
        "label": "Orthez",
        "detail": "décès 1980 et 1992"
      }
    ],
    "hasTrajectory": true
  },
  "pierre-bernadicou-g5": {
    "id": "pierre-bernadicou-g5",
    "gen": "G5 · Souche Bernadicou (actes AD64 · raccordement G3→G4 hypothétique)",
    "status": "acte",
    "lineage": "bernadicou",
    "name": "Pierre Bernadicou × Eugénie Cazenave",
    "dates": "Pierre : 1er août 1851, Bérenx – † entre juil. 1916 et 1921 · Eugénie : 19 mai 1864, Castetbon (vivante 1921) · m. 18 mars 1897, Salies-de-Béarn",
    "rows": [
      {
        "k": "Professions",
        "v": "Pierre Bernadicou : laboureur. Eugénie Cazenave : ménagère (acte de mariage du 18 mars 1897 à Salies-de-Béarn, AD64 <code>ark:/81221/r27850ztxdqpdk/f173</code>, acte n° 6).",
        "s": "acte"
      },
      {
        "k": "Secondes noces & parents d'Eugénie",
        "v": "Mariés le 18 mars 1897 à Salies-de-Béarn (AD64 Salies M 1890–1898, <code>ark:/81221/r27850ztxdqpdk/f173</code>, acte n° 6). Pierre, né le 1er août 1851 à Bérenx, domicilié à Lucq (1875), Salies-de-Béarn (1878–1898), Bérenx (1900–1903) puis Ramous (1916), est dit « feu Pierre » en 1921 (<code>ark:/81221/r355641zpxz5mk/f1</code>). Eugénie Cazenave, née le 19 mai 1864 à Castetbon, veuve en 1res noces de Jean Gambade († 13 novembre 1893 à Orthez), réside à Ramous en 1921 ; fille de François Cazenave-Lacaboué (65 ans en 1897, né ~1832) et Marianne Gambade (53 ans en 1897, née ~1844), domiciliés à Saint-Boès, présents et consentants en 1897.",
        "s": "acte"
      },
      {
        "k": "Enfants du second mariage",
        "v": "Rose (5 mai 1898 à Salies-de-Béarn, maison Roquehort, <code>ark:/81221/r27838z595cswk/f190</code>, acte n° 45, mariée en 1929 à Bordeaux), François (9 mai 1900 à Bérenx, maison Pédarrieigt, <code>ark:/81221/r18364z2cjprtk/f32</code>, acte n° 7 ; fiche matricule <code>ark:/81221/r352459z5fzb1k/f1</code>, † 9 avril 1982 à Orthez), Jean-Baptiste (10 octobre 1901 à Bérenx, maison Balié, <code>ark:/81221/r18364z2cjprtk/f38</code>, acte n° 12) et Rose (27 novembre 1903 à Bérenx, † 9 février 1980 à Orthez, INSEE). La fiche matricule de Jean-Baptiste mentionne « Famille de six enfants ».",
        "s": "acte"
      },
      {
        "k": "Premières noces (1875)",
        "v": "Marié le 3 novembre 1875 à Salies-de-Béarn (AD64 Salies M 1873–1882, <code>ark:/81221/r27848zwtls3kk/f131</code>, acte n° 33) avec Marie Tilhet (27 juillet 1849 – † 11 décembre 1894 à Salies, fille de David Tilhet et Marie Beigbeder), dont David (1878, <code>ark:/81221/r27837znw5ttbk/f219</code>, † 1951 Bérenx), Joseph (1879, <code>ark:/81221/r27837znw5ttbk/f203</code>, souche de Bonnut), Josèphe (1881, indexé), Auguste Pierre (1883–1916, <code>ark:/81221/r82235zqc7dptk/f1</code>), Jeanne (1885, indexé) et Maria (1888, indexé).",
        "s": "acte"
      }
    ],
    "note": "Chaînon vérifié sur actes originaux AD64 pour la souche de Jean-Baptiste Bernadicou (1901–1980) ; le raccordement G3 → G4 vers Yvonne Bernadicou (1927–2022) reste à confirmer sur l'acte de mariage de 1950.",
    "missing": "La date exacte de décès de Pierre Bernadicou à Ramous (entre juillet 1916 et 1921), celle d'Eugénie Cazenave après 1921 et les naissances de Bérenx/Ramous après 1902 (non numérisées aux AD64).",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Bérenx",
        "label": "Bérenx",
        "detail": "naissance Pierre (1851), enfants 1900–1901"
      },
      {
        "placeId": "Castetbon",
        "label": "Castetbon",
        "detail": "naissance Eugénie Cazenave (1864)"
      },
      {
        "placeId": "Salies-de-Béarn",
        "label": "Salies-de-Béarn",
        "detail": "mariage 1897, maison Roquehort"
      }
    ],
    "hasTrajectory": true
  },
  "jean-bernadicou-g6": {
    "id": "jean-bernadicou-g6",
    "gen": "G6 · Souche Bernadicou (actes AD64 · raccordement G3→G4 hypothétique)",
    "status": "acte",
    "lineage": "bernadicou",
    "name": "Jean Bernadicou × Suzette (Marie) Chibas",
    "dates": "Jean : 19 fév. 1820, Castetarbe (vivant 1897 à Lescar) · Suzette : 12 sept. 1826, Salies – † 15 fév. 1890, Pau · m. 16 nov. 1848, Salies-de-Béarn",
    "rows": [
      {
        "k": "Professions",
        "v": "Jean Bernadicou : laboureur. Suzette (dite Marie) Chibas : profession non indiquée dans le relevé d'acte. Ses parents Jean Chibas et Marie Labastie sont laboureurs à Salies-de-Béarn en 1848.",
        "s": "acte"
      },
      {
        "k": "Mariage à Salies-de-Béarn",
        "v": "Mariés le 16 novembre 1848 à Salies-de-Béarn (AD64 Salies M 1843–1852, <code>ark:/81221/r27845zhnj50ck/f137</code>, acte n° 56). Jean Bernadicou, né le 19 février 1820 à Castetarbe (act. commune d'Orthez), réside à Bérenx (1848), à Lucq (1875) puis à Lescar (1897, présent et consentant au remariage de son fils Pierre).",
        "s": "acte"
      },
      {
        "k": "Épouse & parents Chibas",
        "v": "Suzette (dite Marie) Chibas, née le 12 septembre 1826 à Salies-de-Béarn, décédée le 15 février 1890 à Pau (décès mentionné dans l'acte de mariage de 1897, <code>ark:/81221/r27850ztxdqpdk/f173</code>). Fille de Jean Chibas et Marie Labastie, laboureurs domiciliés à Salies-de-Béarn, présents et consentants en 1848.",
        "s": "acte"
      }
    ],
    "note": "Chaînon prouvé sur actes originaux AD64 (mariages de 1848, 1875 et 1897 à Salies-de-Béarn). Le rattachement de cette souche à Yvonne Bernadicou (G3) reste conditionné à l'acte de 1950.",
    "missing": "La date de décès de Jean Bernadicou après mars 1897 (Lescar ou alentours) et l'acte original de décès de Suzette Chibas à Pau (15 février 1890).",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Castetarbe",
        "label": "Castetarbe",
        "detail": "naissance Jean (1820)"
      },
      {
        "placeId": "Salies-de-Béarn",
        "label": "Salies-de-Béarn",
        "detail": "naissance Suzette (1826), mariage 1848"
      },
      {
        "placeId": "Bérenx",
        "label": "Bérenx",
        "detail": "naissance du fils Pierre (1851)"
      }
    ],
    "hasTrajectory": true
  },
  "jean-bernadicou-g7": {
    "id": "jean-bernadicou-g7",
    "gen": "G7 · Souche Bernadicou (actes AD64 · raccordement G3→G4 hypothétique)",
    "status": "acte",
    "lineage": "bernadicou",
    "name": "Jean Bernadicou × Jeanne Poeydomenge",
    "dates": "Jean : 21 mars 1773, Lanneplaà (vivant 1848) · Jeanne : 28 mai 1780, Salies (vivante 1848) · m. 24 nov. 1803, Salies-de-Béarn",
    "rows": [
      {
        "k": "Professions",
        "v": "Jean Bernadicou : laboureur. Jeanne Poeydomenge : profession non indiquée dans le relevé d'acte. Son père Philippe Poeydomenge est laboureur à Salies-de-Béarn en 1803.",
        "s": "acte"
      },
      {
        "k": "Mariage à Salies-de-Béarn (an XII)",
        "v": "Mariés le 2 frimaire an XII (24 novembre 1803) à Salies-de-Béarn (AD64 Salies M 1793–1807, <code>ark:/81221/r27870z05tlmhk/f578</code>). Jean Bernadicou, né le 21 mars 1773 à Lanneplaà, domicilié à Salies-de-Béarn (1803) puis à Bérenx (vivant et consentant au mariage de son fils Jean en 1848).",
        "s": "acte"
      },
      {
        "k": "Épouse & parents Poeydomenge",
        "v": "Jeanne Poeydomenge, née le 28 mai 1780 à Salies-de-Béarn, vivante et domiciliée à Bérenx en 1848 (<code>ark:/81221/r27845zhnj50ck/f137</code>). Fille de Philippe Poeydomenge, laboureur à Salies (vivant en 1803), et de feue Jeanne Hourdebaig (décédée avant novembre 1803).",
        "s": "acte"
      }
    ],
    "note": "Filiation G7 → G6 et G8 → G7 vérifiée sur les actes originaux de Salies-de-Béarn (1803 et 1848). Le rattachement de cette souche à Yvonne Bernadicou (G3) reste conditionné à l'acte de 1950.",
    "missing": "Les actes de décès de Jean Bernadicou et Jeanne Poeydomenge à Bérenx après novembre 1848 et l'acte de baptême du 21 mars 1773 à Lanneplaà.",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Lanneplaà",
        "label": "Lanneplaà",
        "detail": "naissance Jean (1773)"
      },
      {
        "placeId": "Salies-de-Béarn",
        "label": "Salies-de-Béarn",
        "detail": "naissance Jeanne (1780), mariage 1803"
      },
      {
        "placeId": "Castetarbe",
        "label": "Castetarbe",
        "detail": "naissance du fils Jean (1820)"
      },
      {
        "placeId": "Bérenx",
        "label": "Bérenx",
        "detail": "domicile attesté en 1848"
      }
    ],
    "hasTrajectory": true
  },
  "jean-bernadicou-g8": {
    "id": "jean-bernadicou-g8",
    "gen": "G8 · Souche Bernadicou · XVIIIe siècle (actes AD64 · raccordement G3→G4 hypothétique)",
    "status": "acte",
    "lineage": "bernadicou",
    "name": "Jean Bernadicou × Marie Baylechade",
    "dates": "Lanneplaà (64), XVIIIe siècle · Jean vivant en nov. 1803 · Marie † av. nov. 1803",
    "rows": [
      {
        "k": "Professions",
        "v": "Jean Bernadicou : laboureur à Lanneplaà. Marie Baylechade : profession non indiquée dans l'acte de 1803.",
        "s": "acte"
      },
      {
        "k": "Attestation sur acte (1803)",
        "v": "Cités comme parents de l'époux sur l'acte de mariage de leur fils Jean Bernadicou (né le 21 mars 1773 à Lanneplaà) le 2 frimaire an XII (24 novembre 1803) à Salies-de-Béarn (AD64 Salies M 1793–1807, <code>ark:/81221/r27870z05tlmhk/f578</code>).",
        "s": "acte"
      },
      {
        "k": "Statut en novembre 1803",
        "v": "Jean Bernadicou est vivant à Lanneplaà et consent au mariage par acte du 1er frimaire an XII ; Marie Baylechade, de la commune de Lanneplaà, est décédée avant novembre 1803.",
        "s": "acte"
      }
    ],
    "note": "Plus ancienne génération relevée sur acte original AD64 pour la souche Bernadicou (Lanneplaà – Salies-de-Béarn – Bérenx). Le rattachement de cette souche à Yvonne Bernadicou (G3) reste conditionné à l'acte de mariage du 1er mai 1950.",
    "missing": "Les registres paroissiaux de Lanneplaà (mariage Bernadicou × Baylechade avant 1773, baptême de Jean le 21 mars 1773 et sépultures à Lanneplaà).",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Lanneplaà",
        "label": "Lanneplaà",
        "detail": "laboureur au XVIIIe s., vivant en 1803"
      }
    ],
    "hasTrajectory": false
  },
  "gen-suivante": {
    "id": "gen-suivante",
    "gen": "G2 · Règle de confidentialité",
    "status": "inconnu",
    "lineage": "dussarps",
    "name": "Génération suivante",
    "dates": "Non publiée",
    "rows": [
      {
        "k": "Règle de publication",
        "v": "Aucune personne vivante n'est nommée sur ce site.",
        "s": "acte"
      },
      {
        "k": "Critère d'inclusion",
        "v": "Seules figurent les personnes nées depuis plus de cent ans ou décédées et déjà publiques.",
        "s": "acte"
      }
    ],
    "note": "Conformément aux délais de communicabilité de l'état civil (code du patrimoine, art. L. 213-1 et L. 213-2).",
    "missing": "Aucune pièce publique à publier pour cette génération.",
    "docs": [],
    "regs": [],
    "places": [
      {
        "placeId": "Saint-Girons-en-Béarn",
        "label": "Saint-Girons-en-Béarn",
        "detail": "foyer familial"
      }
    ],
    "hasTrajectory": false
  }
}

export const PERSON_LIST: ReadonlyArray<PersonData> = Object.values(PERSONS)

export const TREE_NODES: ReadonlyArray<TreeNodeGeom> = [
  {
    "id": "pierre-sousleins-1690",
    "ariaLabel": "Pierre de Sousleins dit d'Arnauton et Jeanne Ducasse dite du Loup, mariés le 31 janvier 1690 à Bonnut, acte lu",
    "boxClass": "box",
    "x": 610,
    "y": 14,
    "width": 226,
    "height": 82,
    "dotClass": "dot-acte",
    "dotCx": 825,
    "dotCy": 25,
    "texts": [
      {
        "cls": "name",
        "x": 723,
        "y": 34,
        "text": "Pierre de Sousleins"
      },
      {
        "cls": "name-sub",
        "x": 723,
        "y": 51,
        "text": "× Jeanne Ducasse (du Loup)"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 69,
        "text": "m. 31 janv. 1690 · Bonnut (64)"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 83,
        "text": "maison Arnauton · Lacadée"
      }
    ]
  },
  {
    "id": "pierre-sousleis-1725",
    "ariaLabel": "Pierre de Sousleis et Jeanne de Guixenuy, mariés le 22 octobre 1725 à Bonnut, acte lu",
    "boxClass": "box",
    "x": 610,
    "y": 122,
    "width": 226,
    "height": 82,
    "dotClass": "dot-acte",
    "dotCx": 825,
    "dotCy": 133,
    "texts": [
      {
        "cls": "name",
        "x": 723,
        "y": 142,
        "text": "Pierre de Sousleis"
      },
      {
        "cls": "name-sub",
        "x": 723,
        "y": 159,
        "text": "× Jeanne de Guixenuy"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 177,
        "text": "n. 9 août 1692 · m. 22 oct. 1725"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 191,
        "text": "Bonnut (64) · maison Arnauton"
      }
    ]
  },
  {
    "id": "bernard-1752",
    "ariaLabel": "Bernard Dessarps et Françoise Guichemerre, mariés le 12 février 1752 à Ossages, indexé",
    "boxClass": "box-idx",
    "x": 42,
    "y": 230,
    "width": 214,
    "height": 82,
    "dotClass": "dot-indexe",
    "dotCx": 245,
    "dotCy": 241,
    "texts": [
      {
        "cls": "name",
        "x": 149,
        "y": 252,
        "text": "Bernard Dessarps"
      },
      {
        "cls": "name-sub",
        "x": 149,
        "y": 270,
        "text": "× Françoise Guichemerre"
      },
      {
        "cls": "meta",
        "x": 149,
        "y": 290,
        "text": "m. 12 fév. 1752 · Ossages"
      }
    ]
  },
  {
    "id": "pierre-sousleis-1752",
    "ariaLabel": "Pierre de Sousleis dit Arnauton et Jeanne Ducasse, mariés le 23 juin 1752 à Bonnut, acte lu",
    "boxClass": "box",
    "x": 610,
    "y": 230,
    "width": 226,
    "height": 82,
    "dotClass": "dot-acte",
    "dotCx": 825,
    "dotCy": 241,
    "texts": [
      {
        "cls": "name",
        "x": 723,
        "y": 250,
        "text": "Pierre de Sousleis"
      },
      {
        "cls": "name-sub",
        "x": 723,
        "y": 267,
        "text": "× Jeanne Ducasse (Tilh)"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 285,
        "text": "n. 30 sept. 1728 · m. 23 juin 1752"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 299,
        "text": "Bonnut (Arnauton) · signe de Sousleis"
      }
    ]
  },
  {
    "id": "jean-pierre-1753",
    "ariaLabel": "Jean Pierre Desarps et Marie Dutilh, mariés en février 1781 à Ossages, indexé",
    "boxClass": "box-idx",
    "x": 42,
    "y": 338,
    "width": 166,
    "height": 84,
    "dotClass": "dot-indexe",
    "dotCx": 197,
    "dotCy": 349,
    "texts": [
      {
        "cls": "name",
        "x": 125,
        "y": 359,
        "text": "J. Pierre Desarps"
      },
      {
        "cls": "name-sub",
        "x": 125,
        "y": 376,
        "text": "× Marie Dutilh"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 394,
        "text": "b. 1753 · m. fév. 1781"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 408,
        "text": "Ossages · Petit Lahitte"
      }
    ]
  },
  {
    "id": "pierre-berges-1773",
    "ariaLabel": "Pierre Bergès et Marie Daubagna, mariés le 23 février 1773 à Ossages, indexé",
    "boxClass": "box-idx",
    "x": 226,
    "y": 338,
    "width": 166,
    "height": 84,
    "dotClass": "dot-indexe",
    "dotCx": 381,
    "dotCy": 349,
    "texts": [
      {
        "cls": "name",
        "x": 309,
        "y": 359,
        "text": "Pierre Bergès"
      },
      {
        "cls": "name-sub",
        "x": 309,
        "y": 376,
        "text": "× Marie Daubagna"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 394,
        "text": "m. 23 fév. 1773"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 408,
        "text": "Ossages"
      }
    ]
  },
  {
    "id": "bertrand-sousleys-1777",
    "ariaLabel": "Bertrand Sousleys et Marthe Dandrèbe, mariés le 11 février 1777 à Bonnut, acte lu",
    "boxClass": "box",
    "x": 610,
    "y": 338,
    "width": 226,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 825,
    "dotCy": 349,
    "texts": [
      {
        "cls": "name",
        "x": 723,
        "y": 359,
        "text": "Bertrand Sousleys"
      },
      {
        "cls": "name-sub",
        "x": 723,
        "y": 376,
        "text": "× Marthe Dandrèbe"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 394,
        "text": "1754–1824 · m. 11 fév. 1777"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 408,
        "text": "Bonnut (Arnautou) · Pomarez"
      }
    ]
  },
  {
    "id": "jean-bernadicou-g8",
    "ariaLabel": "Jean Bernadicou, laboureur, et Marie Baylechade, Lanneplaà au XVIIIe siècle, souche Bernadicou vérifiée sur actes AD64",
    "boxClass": "box",
    "x": 1168,
    "y": 338,
    "width": 236,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 1393,
    "dotCy": 349,
    "texts": [
      {
        "cls": "name",
        "x": 1286,
        "y": 359,
        "text": "Jean Bernadicou"
      },
      {
        "cls": "name-sub",
        "x": 1286,
        "y": 376,
        "text": "× Marie Baylechade"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 394,
        "text": "laboureur · Lanneplaà (XVIIIᵉ s.)"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 408,
        "text": "vivant 1803 / † av. nov. 1803"
      }
    ]
  },
  {
    "id": "jean-desarps-1782",
    "ariaLabel": "Jean Desarps, né le 8 février 1782 à Ossages, colon au Tolou, père cité sur acte de 1895",
    "boxClass": "box",
    "x": 42,
    "y": 450,
    "width": 166,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 197,
    "dotCy": 461,
    "texts": [
      {
        "cls": "name",
        "x": 125,
        "y": 471,
        "text": "Jean Desarps"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 490,
        "text": "n. 8 fév. 1782 · Ossages"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 505,
        "text": "colon au Tolou (1819)"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 520,
        "text": "m. 28 juin 1806 · Ossages"
      }
    ]
  },
  {
    "id": "francoise-berges-1784",
    "ariaLabel": "Françoise Bergès, baptisée le 25 avril 1784 à Ossages, mère citée sur acte de 1895",
    "boxClass": "box",
    "x": 226,
    "y": 450,
    "width": 166,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 381,
    "dotCy": 461,
    "texts": [
      {
        "cls": "name",
        "x": 309,
        "y": 471,
        "text": "Françoise Bergès"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 490,
        "text": "b. 25 avr. 1784 · Ossages"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 505,
        "text": "m. 28 juin 1806 · Ossages"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 520,
        "text": "mère citée en 1895"
      }
    ]
  },
  {
    "id": "pierre-victor-g7",
    "ariaLabel": "Pierre Victor et Marie Rey, parents de Jeanne Victor, Maslacq et pistes à Baigts-de-Béarn",
    "boxClass": "box",
    "x": 412,
    "y": 450,
    "width": 166,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 567,
    "dotCy": 461,
    "texts": [
      {
        "cls": "name",
        "x": 495,
        "y": 470,
        "text": "Pierre Victor"
      },
      {
        "cls": "name-sub",
        "x": 495,
        "y": 487,
        "text": "× Marie Rey"
      },
      {
        "cls": "meta",
        "x": 495,
        "y": 505,
        "text": "Maslacq / Baigts (64)"
      },
      {
        "cls": "meta",
        "x": 495,
        "y": 520,
        "text": "actes 1823–1832 et 1915"
      }
    ]
  },
  {
    "id": "jean-sousleys-g7",
    "ariaLabel": "Jean Sousleys et Jeanne Lapeyre, décédés à Pomarez en 1846 et 1858, parents cités sur acte de 1903",
    "boxClass": "box",
    "x": 610,
    "y": 450,
    "width": 226,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 825,
    "dotCy": 461,
    "texts": [
      {
        "cls": "name",
        "x": 723,
        "y": 470,
        "text": "Jean Sousleys"
      },
      {
        "cls": "name-sub",
        "x": 723,
        "y": 487,
        "text": "× Jeanne Lapeyre"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 505,
        "text": "† 1846 / † 1858 · Pomarez"
      },
      {
        "cls": "meta",
        "x": 723,
        "y": 520,
        "text": "parents cités en 1903 · Bonnut"
      }
    ]
  },
  {
    "id": "jean-bernadicou-g7",
    "ariaLabel": "Jean Bernadicou, laboureur né en 1773 à Lanneplaà, et Jeanne Poeydomenge, née en 1780 à Salies-de-Béarn, mariés en 1803",
    "boxClass": "box",
    "x": 1168,
    "y": 450,
    "width": 236,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 1393,
    "dotCy": 461,
    "texts": [
      {
        "cls": "name",
        "x": 1286,
        "y": 470,
        "text": "Jean Bernadicou"
      },
      {
        "cls": "name-sub",
        "x": 1286,
        "y": 487,
        "text": "× Jeanne Poeydomenge"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 505,
        "text": "° 1773 Lanneplaà / ° 1780 Salies"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 520,
        "text": "laboureur · m. 1803 Salies"
      }
    ]
  },
  {
    "id": "jean-dussarps-sr",
    "ariaLabel": "Jean Dussarps, né le 19 octobre 1815 à Ossages, décédé le 23 juillet 1895 à Tilh",
    "boxClass": "box",
    "x": 42,
    "y": 574,
    "width": 166,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 197,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 125,
        "y": 597,
        "text": "Jean Dussarps"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 616,
        "text": "n. 19 oct. 1815 · Ossages"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 631,
        "text": "† 23 juil. 1895 · Tilh"
      },
      {
        "cls": "meta",
        "x": 125,
        "y": 646,
        "text": "laboureur · Andeluc"
      }
    ]
  },
  {
    "id": "jeanne-victor",
    "ariaLabel": "Jeanne Victor, née le 12 janvier 1823 à Maslacq, décédée le 8 novembre 1915 à Tilh",
    "boxClass": "box",
    "x": 226,
    "y": 574,
    "width": 166,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 381,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 309,
        "y": 597,
        "text": "Jeanne Victor"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 616,
        "text": "n. 12 janv. 1823 · Maslacq"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 631,
        "text": "† 8 nov. 1915 · Tilh (92 a.)"
      },
      {
        "cls": "meta",
        "x": 309,
        "y": 646,
        "text": "ménagère · Grand-Guzé"
      }
    ]
  },
  {
    "id": "jean-sousleys",
    "ariaLabel": "Jean-Baptiste Sousleys, né vers 1825 à Poyartin, décédé le 12 janvier 1903 à Tilh",
    "boxClass": "box",
    "x": 412,
    "y": 574,
    "width": 166,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 567,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 495,
        "y": 597,
        "text": "J.-B. Sousleys"
      },
      {
        "cls": "meta",
        "x": 495,
        "y": 616,
        "text": "~1825 Poyartin · m. 1856"
      },
      {
        "cls": "meta",
        "x": 495,
        "y": 631,
        "text": "† 12 janv. 1903 · Tilh"
      },
      {
        "cls": "meta",
        "x": 495,
        "y": 646,
        "text": "cultivateur · Grand Gaüzé"
      }
    ]
  },
  {
    "id": "anne-duboy",
    "ariaLabel": "Anne Duboy, mariée en 1856 à Pomarez, décédée le 27 juin 1870 à Saint-Girons",
    "boxClass": "box",
    "x": 596,
    "y": 574,
    "width": 166,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 751,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 679,
        "y": 597,
        "text": "Anne Duboy"
      },
      {
        "cls": "meta",
        "x": 679,
        "y": 616,
        "text": "fille de Jean Duboy"
      },
      {
        "cls": "meta",
        "x": 679,
        "y": 631,
        "text": "m. 16 janv. 1856 · Pomarez"
      },
      {
        "cls": "meta",
        "x": 679,
        "y": 646,
        "text": "† 27 juin 1870 · St-Girons"
      }
    ]
  },
  {
    "id": "jean-gaits-g6",
    "ariaLabel": "Jean Gaïts et Marie Destizons, cultivateurs à Ossages, parents d'Alexis Gaïts cités au mariage de 1897",
    "boxClass": "box",
    "x": 788,
    "y": 574,
    "width": 166,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 943,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 871,
        "y": 596,
        "text": "Jean Gaïts"
      },
      {
        "cls": "name-sub",
        "x": 871,
        "y": 613,
        "text": "× Marie Destizons"
      },
      {
        "cls": "meta",
        "x": 871,
        "y": 632,
        "text": "Mouscardès / Estibeaux"
      },
      {
        "cls": "meta",
        "x": 871,
        "y": 647,
        "text": "Ossages · † 1905 / † 1935"
      }
    ]
  },
  {
    "id": "pierre-dubroca-g6",
    "ariaLabel": "Pierre Dubroca et Jeanne Siberchicot, cultivateurs à Tilh, parents de Jeanne Dubroca cités en 1897 et 1910",
    "boxClass": "box",
    "x": 970,
    "y": 574,
    "width": 166,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 1125,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 1053,
        "y": 596,
        "text": "Pierre Dubroca"
      },
      {
        "cls": "name-sub",
        "x": 1053,
        "y": 613,
        "text": "× J. Siberchicot"
      },
      {
        "cls": "meta",
        "x": 1053,
        "y": 632,
        "text": "Tilh (~1847) · Ossages"
      },
      {
        "cls": "meta",
        "x": 1053,
        "y": 647,
        "text": "† 4 fév. 1910 · Petit-Galin"
      }
    ]
  },
  {
    "id": "jean-bernadicou-g6",
    "ariaLabel": "Jean Bernadicou, laboureur né en 1820 à Castetarbe, et Suzette dite Marie Chibas, née en 1826 à Salies-de-Béarn, mariés en 1848",
    "boxClass": "box",
    "x": 1168,
    "y": 574,
    "width": 236,
    "height": 90,
    "dotClass": "dot-acte",
    "dotCx": 1393,
    "dotCy": 585,
    "texts": [
      {
        "cls": "name",
        "x": 1286,
        "y": 596,
        "text": "Jean Bernadicou"
      },
      {
        "cls": "name-sub",
        "x": 1286,
        "y": 613,
        "text": "× Suzette (Marie) Chibas"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 632,
        "text": "° 1820 Castetarbe / ° 1826 Salies"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 647,
        "text": "laboureur · m. 1848 Salies"
      }
    ]
  },
  {
    "id": "jean-1858",
    "ariaLabel": "Jean Dussarps, né à Tilh le 19 juin 1858, marié le 5 août 1892, vivant en 1925",
    "boxClass": "box",
    "x": 120,
    "y": 704,
    "width": 226,
    "height": 94,
    "dotClass": "dot-acte",
    "dotCx": 335,
    "dotCy": 715,
    "texts": [
      {
        "cls": "name",
        "x": 233,
        "y": 729,
        "text": "Jean Dussarps"
      },
      {
        "cls": "meta",
        "x": 233,
        "y": 748,
        "text": "laboureur · vivant en 1925"
      },
      {
        "cls": "meta",
        "x": 233,
        "y": 763,
        "text": "né à Tilh le 19 juin 1858"
      },
      {
        "cls": "meta",
        "x": 233,
        "y": 778,
        "text": "marié à Tilh le 5 août 1892"
      }
    ]
  },
  {
    "id": "marie-sousleys",
    "ariaLabel": "Marie Sousleys, née à Pomarez le 31 juillet 1864, vivante en 1925",
    "boxClass": "box",
    "x": 380,
    "y": 704,
    "width": 226,
    "height": 94,
    "dotClass": "dot-acte",
    "dotCx": 595,
    "dotCy": 715,
    "texts": [
      {
        "cls": "name",
        "x": 493,
        "y": 729,
        "text": "Marie Sousleys"
      },
      {
        "cls": "meta",
        "x": 493,
        "y": 748,
        "text": "cultivatrice · vivante en 1925"
      },
      {
        "cls": "meta",
        "x": 493,
        "y": 763,
        "text": "née à Pomarez le 31 juil. 1864"
      },
      {
        "cls": "meta",
        "x": 493,
        "y": 778,
        "text": "mariée à Tilh le 5 août 1892"
      }
    ]
  },
  {
    "id": "alexis-gaits-g5",
    "ariaLabel": "Alexis Gaïts et Jeanne Dubroca, mariés le 18 février 1897 à Tilh, puis cultivateurs à Arsague",
    "boxClass": "box",
    "x": 812,
    "y": 704,
    "width": 300,
    "height": 94,
    "dotClass": "dot-acte",
    "dotCx": 1101,
    "dotCy": 715,
    "texts": [
      {
        "cls": "name",
        "x": 962,
        "y": 727,
        "text": "Alexis Gaïts × Jeanne Dubroca"
      },
      {
        "cls": "meta",
        "x": 962,
        "y": 746,
        "text": "° 1870 Mouscardès / ° 1874 Tilh"
      },
      {
        "cls": "meta",
        "x": 962,
        "y": 762,
        "text": "m. 18 fév. 1897 · Tilh (Marchand)"
      },
      {
        "cls": "meta",
        "x": 962,
        "y": 778,
        "text": "7 enfants à Tilh · puis Arsague"
      }
    ]
  },
  {
    "id": "pierre-bernadicou-g5",
    "ariaLabel": "Pierre Bernadicou, laboureur né en 1851 à Bérenx, et Eugénie Cazenave, ménagère née en 1864 à Castetbon, mariés en 1897 à Salies-de-Béarn",
    "boxClass": "box",
    "x": 1168,
    "y": 704,
    "width": 236,
    "height": 94,
    "dotClass": "dot-acte",
    "dotCx": 1393,
    "dotCy": 715,
    "texts": [
      {
        "cls": "name",
        "x": 1286,
        "y": 727,
        "text": "Pierre Bernadicou"
      },
      {
        "cls": "name-sub",
        "x": 1286,
        "y": 744,
        "text": "× Eugénie Cazenave"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 763,
        "text": "° 1851 Bérenx / ° 1864 Castetbon"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 779,
        "text": "laboureur · ménagère · m. 1897 Salies"
      }
    ]
  },
  {
    "id": "jean-1900",
    "ariaLabel": "Jean Dussarps, cultivateur, né à Tilh le 1er décembre 1900, marié le 12 février 1925",
    "boxClass": "box",
    "x": 240,
    "y": 838,
    "width": 246,
    "height": 92,
    "dotClass": "dot-acte",
    "dotCx": 475,
    "dotCy": 849,
    "texts": [
      {
        "cls": "name",
        "x": 363,
        "y": 863,
        "text": "Jean Dussarps"
      },
      {
        "cls": "meta",
        "x": 363,
        "y": 882,
        "text": "né à Tilh le 1ᵉʳ décembre 1900"
      },
      {
        "cls": "meta",
        "x": 363,
        "y": 897,
        "text": "marié à Tilh le 12 février 1925"
      },
      {
        "cls": "meta",
        "x": 363,
        "y": 912,
        "text": "fratrie : Irma, Louise, Louis († 1898)"
      }
    ]
  },
  {
    "id": "jeanne-gaits",
    "ariaLabel": "Jeanne Gaïts, ménagère, née à Tilh le 27 septembre 1905, domiciliée à Arsague, mariée le 12 février 1925",
    "boxClass": "box",
    "x": 534,
    "y": 838,
    "width": 246,
    "height": 92,
    "dotClass": "dot-acte",
    "dotCx": 769,
    "dotCy": 849,
    "texts": [
      {
        "cls": "name",
        "x": 657,
        "y": 863,
        "text": "Jeanne Gaïts"
      },
      {
        "cls": "meta",
        "x": 657,
        "y": 882,
        "text": "née à Tilh le 27 septembre 1905"
      },
      {
        "cls": "meta",
        "x": 657,
        "y": 897,
        "text": "mariée à Tilh le 12 février 1925"
      },
      {
        "cls": "meta",
        "x": 657,
        "y": 912,
        "text": "ménagère · Marchand → Arsague"
      }
    ]
  },
  {
    "id": "jb-bernadicou-g4",
    "ariaLabel": "Hypothèse : Jean-Baptiste Bernadicou, cultivateur né en 1901 à Bérenx, et Marie-Louise Gambade, née en 1904 à Maslacq, mariés en 1924 à Argagnon, à confirmer sur l'acte de mariage du 1er mai 1950",
    "boxClass": "box-hyp",
    "x": 1168,
    "y": 838,
    "width": 236,
    "height": 92,
    "dotClass": "dot-hyp",
    "dotCx": 1393,
    "dotCy": 849,
    "texts": [
      {
        "cls": "name",
        "x": 1286,
        "y": 860,
        "text": "? J.-B. Bernadicou"
      },
      {
        "cls": "name-sub",
        "x": 1286,
        "y": 877,
        "text": "× Marie-Louise Gambade"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 896,
        "text": "1901–1980 / 1904–1992 · m. 1924"
      },
      {
        "cls": "meta",
        "x": 1286,
        "y": 911,
        "text": "cultivateur · hypothèse (acte 1950)"
      }
    ]
  },
  {
    "id": "georges-1926",
    "ariaLabel": "Georges Dussarps, 1926-2014, né à Tilh, marié à Saint-Girons le 1er mai 1950 avec Yvonne Bernadicou",
    "boxClass": "box",
    "x": 212,
    "y": 966,
    "width": 274,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 475,
    "dotCy": 977,
    "texts": [
      {
        "cls": "name",
        "x": 349,
        "y": 993,
        "text": "Georges Dussarps"
      },
      {
        "cls": "meta",
        "x": 349,
        "y": 1012,
        "text": "1926–2014 · Tilh → Saint-Girons"
      },
      {
        "cls": "meta",
        "x": 349,
        "y": 1029,
        "text": "m. 1ᵉʳ mai 1950 · Saint-Girons"
      }
    ]
  },
  {
    "id": "yvonne-bernadicou",
    "ariaLabel": "Yvonne Bernadicou, 1927-2022, née à Maslacq, mariée à Saint-Girons le 1er mai 1950, décédée à Saint-Girons-en-Béarn",
    "boxClass": "box",
    "x": 534,
    "y": 966,
    "width": 274,
    "height": 84,
    "dotClass": "dot-acte",
    "dotCx": 797,
    "dotCy": 977,
    "texts": [
      {
        "cls": "name",
        "x": 671,
        "y": 993,
        "text": "Yvonne Bernadicou"
      },
      {
        "cls": "meta",
        "x": 671,
        "y": 1012,
        "text": "1927–2022 · Maslacq → Saint-Girons"
      },
      {
        "cls": "meta",
        "x": 671,
        "y": 1029,
        "text": "m. 1ᵉʳ mai 1950 · † 31 août 2022"
      }
    ]
  },
  {
    "id": "gen-suivante",
    "ariaLabel": "Génération suivante, non publiée",
    "boxClass": "box-unk",
    "x": 375,
    "y": 1080,
    "width": 270,
    "height": 50,
    "dotClass": "dot-inconnu",
    "dotCx": 634,
    "dotCy": 1091,
    "texts": [
      {
        "cls": "meta",
        "x": 510,
        "y": 1102,
        "text": "génération suivante"
      },
      {
        "cls": "meta",
        "x": 510,
        "y": 1117,
        "text": "non publiée (personnes vivantes)"
      }
    ]
  }
]

export const getPersonsByPlace = (placeId: string): ReadonlyArray<PersonData> =>
  PERSON_LIST.filter((p) => p.places.some((pl) => pl.placeId === placeId))
