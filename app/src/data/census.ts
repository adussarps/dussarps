import type { ChronoStep, CommuneStats, YearStats } from "./types.ts"

export const COMMUNES: ReadonlyArray<CommuneStats> = [
  {
    "name": "Dax",
    "total": 52,
    "Dessarps": 20,
    "Dussarps": 27,
    "Desarps": 5,
    "years": [
      "1807",
      "1819",
      "1872",
      "1926",
      "1931",
      "1936"
    ],
    "profs": [
      "négociant patron",
      "employé",
      "commerçant",
      "rentière",
      "directeur des contributions indirectes"
    ],
    "cotes": [
      "6 M 84",
      "6 M 102",
      "6 M 123",
      "6 M 203",
      "6 M 232",
      "6 M 263"
    ],
    "note": "Foyer urbain mêlant les trois graphies. En 1819 (6 M 102) figure la famille de Jean Louis Desarps, 50 ans, directeur des contributions indirectes ; en 1931–1936, des négociants et employés."
  },
  {
    "name": "Ossages",
    "total": 52,
    "Dessarps": 52,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1819",
      "1921",
      "1926",
      "1931",
      "1936"
    ],
    "profs": [
      "colon (6 domaines en 1819)",
      "cultivateur",
      "cultivatrice",
      "ménagère"
    ],
    "cotes": [
      "6 M 105",
      "6 M 176",
      "6 M 208",
      "6 M 237",
      "6 M 269"
    ],
    "note": "42 individus en 1819 (6 M 105), puis 10 entre 1921 et 1936 (52 au total, 100 % Dessarps). Six chefs de ménage colons en 1819 : le Guinlé, le Tolou, le Petit Lahitte, Lescloupé, Saint-Alaudy, le Cammas."
  },
  {
    "name": "Rivière-Saas-et-Gourby",
    "total": 25,
    "Dessarps": 0,
    "Dussarps": 25,
    "Desarps": 0,
    "years": [
      "1807",
      "1819",
      "1911",
      "1936"
    ],
    "profs": [
      "boulanger",
      "boulangère",
      "laboureur",
      "meunier"
    ],
    "cotes": [
      "6 M 86",
      "6 M 102",
      "E DEPOT 244/1F2",
      "6 M 264"
    ],
    "note": "100 % Dussarps. Bernard Dussarps y arrive vers 1805 comme vigneron métayer (6 M 86), suivi d'une lignée de meuniers et boulangers."
  },
  {
    "name": "Hinx",
    "total": 19,
    "Dessarps": 19,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1901",
      "1926",
      "1936"
    ],
    "profs": [
      "cultivatrice",
      "cultivateur",
      "laboureur métayer",
      "propriétaire"
    ],
    "cotes": [
      "E DEPOT 126/1F2",
      "6 M 206",
      "6 M 266"
    ],
    "note": "Noyau agricole de Chalosse, exclusivement orthographié Dessarps dans les recensements indexés."
  },
  {
    "name": "Pomarez",
    "total": 12,
    "Dessarps": 8,
    "Dussarps": 4,
    "Desarps": 0,
    "years": [
      "1819"
    ],
    "profs": [],
    "cotes": [
      "6 M 95"
    ],
    "note": "Douze individus en 1819, répartis entre Dessarps (8) et Dussarps (4). Commune de naissance de Marie Sousleys le 31 juillet 1864."
  },
  {
    "name": "Saint-Pandelon",
    "total": 7,
    "Dessarps": 6,
    "Dussarps": 1,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [
      "cultivateur",
      "carrier"
    ],
    "cotes": [
      "6 M 265"
    ],
    "note": "Sept mentions en 1936, à proximité immédiate de Dax."
  },
  {
    "name": "Gaas",
    "total": 6,
    "Dessarps": 6,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1931",
      "1936"
    ],
    "profs": [
      "cultivateur"
    ],
    "cotes": [
      "6 M 237",
      "6 M 269"
    ]
  },
  {
    "name": "Saint-Geours-de-Maremne",
    "total": 6,
    "Dessarps": 0,
    "Dussarps": 6,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [
      "ménagère",
      "coiffeur",
      "tailleur",
      "coiffeuse"
    ],
    "cotes": [
      "6 M 272"
    ]
  },
  {
    "name": "Saubusse",
    "total": 6,
    "Dessarps": 0,
    "Dussarps": 6,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [
      "cuisinière",
      "aubergiste patronne"
    ],
    "cotes": [
      "6 M 265"
    ],
    "note": "Bas-Adour : six individus en 1936, tous orthographiés Dussarps."
  },
  {
    "name": "Bélus",
    "total": 3,
    "Dessarps": 3,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [
      "prêtre"
    ],
    "cotes": [
      "6 M 268"
    ]
  },
  {
    "name": "Bénesse-lès-Dax",
    "total": 3,
    "Dessarps": 3,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [
      "cultivateur"
    ],
    "cotes": [
      "6 M 264"
    ]
  },
  {
    "name": "Gamarde-les-Bains",
    "total": 3,
    "Dessarps": 3,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [
      "cultivatrice",
      "cultivateur"
    ],
    "cotes": [
      "6 M 266"
    ]
  },
  {
    "name": "Saint-Sever",
    "total": 2,
    "Dessarps": 2,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1906"
    ],
    "profs": [],
    "cotes": [
      "6 M 141"
    ]
  },
  {
    "name": "Saint-Vincent-de-Tyrosse",
    "total": 2,
    "Dessarps": 1,
    "Dussarps": 1,
    "Desarps": 0,
    "years": [
      "1921",
      "1936"
    ],
    "profs": [
      "comptable"
    ],
    "cotes": [
      "6 M 178",
      "6 M 271"
    ]
  },
  {
    "name": "Cagnotte",
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [],
    "cotes": [
      "6 M 269"
    ]
  },
  {
    "name": "Castelsarrazin",
    "total": 1,
    "Dessarps": 0,
    "Dussarps": 1,
    "Desarps": 0,
    "years": [
      "1841"
    ],
    "profs": [
      "ménagère"
    ],
    "cotes": [
      "6 M 113"
    ]
  },
  {
    "name": "Gastes",
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1836"
    ],
    "profs": [
      "domestique"
    ],
    "cotes": [
      "E DEPOT 108/1F2"
    ]
  },
  {
    "name": "Habas",
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1819"
    ],
    "profs": [],
    "cotes": [
      "6 M 105"
    ],
    "note": "Une mention Dessarps en 1819 (6 M 105), commune limitrophe d'Ossages."
  },
  {
    "name": "Labatut",
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [],
    "cotes": [
      "6 M 269"
    ]
  },
  {
    "name": "Mugron",
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1846"
    ],
    "profs": [],
    "cotes": [
      "E DEPOT 201/1F44"
    ]
  },
  {
    "name": "Pouillon",
    "total": 1,
    "Dessarps": 0,
    "Dussarps": 1,
    "Desarps": 0,
    "years": [
      "1936"
    ],
    "profs": [],
    "cotes": [
      "6 M 268"
    ],
    "note": "Une mention Dussarps en 1936 (6 M 268), en lisière ouest de la Chalosse."
  },
  {
    "name": "Saint-Paul-lès-Dax",
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0,
    "years": [
      "1819"
    ],
    "profs": [],
    "cotes": [
      "6 M 102"
    ]
  }
]

export const COMMUNE_BY_NAME: ReadonlyMap<string, CommuneStats> = new Map(
  COMMUNES.map((c) => [c.name, c])
)

export const YEARS_DATA: ReadonlyArray<YearStats> = [
  {
    "year": 1807,
    "total": 8,
    "Dessarps": 4,
    "Dussarps": 4,
    "Desarps": 0
  },
  {
    "year": 1819,
    "total": 69,
    "Dessarps": 54,
    "Dussarps": 10,
    "Desarps": 5
  },
  {
    "year": 1836,
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0
  },
  {
    "year": 1841,
    "total": 1,
    "Dessarps": 0,
    "Dussarps": 1,
    "Desarps": 0
  },
  {
    "year": 1846,
    "total": 1,
    "Dessarps": 1,
    "Dussarps": 0,
    "Desarps": 0
  },
  {
    "year": 1872,
    "total": 11,
    "Dessarps": 7,
    "Dussarps": 4,
    "Desarps": 0
  },
  {
    "year": 1901,
    "total": 6,
    "Dessarps": 6,
    "Dussarps": 0,
    "Desarps": 0
  },
  {
    "year": 1906,
    "total": 2,
    "Dessarps": 2,
    "Dussarps": 0,
    "Desarps": 0
  },
  {
    "year": 1911,
    "total": 9,
    "Dessarps": 0,
    "Dussarps": 9,
    "Desarps": 0
  },
  {
    "year": 1921,
    "total": 3,
    "Dessarps": 3,
    "Dussarps": 0,
    "Desarps": 0
  },
  {
    "year": 1926,
    "total": 12,
    "Dessarps": 8,
    "Dussarps": 4,
    "Desarps": 0
  },
  {
    "year": 1931,
    "total": 23,
    "Dessarps": 10,
    "Dussarps": 13,
    "Desarps": 0
  },
  {
    "year": 1936,
    "total": 60,
    "Dessarps": 33,
    "Dussarps": 27,
    "Desarps": 0
  }
]

export const TOP6_NAMES: ReadonlyArray<string> = [
  "Ossages",
  "Dax",
  "Rivière-Saas-et-Gourby",
  "Hinx",
  "Pomarez",
  "Saint-Pandelon"
]

export const CHRONO: ReadonlyArray<ChronoStep> = [
  {
    "yr": "1633",
    "shortPlace": "Castelnau-Chalosse",
    "shortDesc": "premières attestations",
    "place": "Castelnau-Chalosse et Tilh (Landes)",
    "status": "indexe",
    "text": "Première attestation datée du patronyme dans les relevés du Bas Adour le 21 décembre 1633 à Castelnau-Chalosse ; forme en « u » dès le 6 décembre 1636 à Dax (« DUSARP Martin »), et présence continue à Tilh dès le 25 février 1681 (« Desarps Bernard », puis double indexation « SARPS (de) » / « DESARPS » en 1690).",
    "src": "Index Généalogie du Bas Adour (1 826 lignes analysées)."
  },
  {
    "yr": "1690",
    "shortPlace": "Bonnut",
    "shortDesc": "maison Arnauton (G11)",
    "place": "Saint-Martin de Bonnut (Pyrénées-Atlantiques)",
    "status": "acte",
    "text": "Le 31 janvier 1690, double mariage à la maison Arnauton de Pierre de Sousleins dit d'Arnauton avec Jeanne Ducasse dite du Loup (de Lacadée) — 11e génération prouvée sur actes originaux (suivie en continu en 1692, 1725, 1728, 1752, 1754, 1777 et 1824). Le 5 février 1698, dans la même paroisse, Pierre de Sousleis dit Duthen (parrain en 1692) épouse Catherine de Sarps dite du Peiré (de Saint-Boès).",
    "src": "AD64, Bonnut 5Mi135/1 (vues 1508, 1530, 1568, 1585, 1597, 1726, 1737, 29) et 5Mi135/3 (vue 193)."
  },
  {
    "yr": "1729",
    "shortPlace": "Saint-Girons-en-Béarn",
    "shortDesc": "registre paroissial",
    "place": "Saint-Girons-en-Béarn (Pyrénées-Atlantiques)",
    "status": "acte",
    "text": "Baptême en avril puis sépulture le 9 mai 1729 d'Estienne Desarps, fils de Daniel Desarps « du plas » et de Marie de Rotter. Pièce de départ initiale de l'enquête, sur un microfilm de 1991 ; cette lignée béarnaise n'est pas reliée à la lignée directe.",
    "src": "AD64, registre paroissial GG 1, microfilm 5Mi479/1, vue 7.",
    "docIdx": 0
  },
  {
    "yr": "1752",
    "shortPlace": "Ossages",
    "shortDesc": "Dessarps (1752 & 1806)",
    "place": "Ossages (Landes)",
    "status": "indexe",
    "text": "Le 12 février 1752, mariage à Ossages de Bernard Dessarps et Françoise Guichemerre (G9 paternelle), parents de Jean Pierre Desarps (baptisé en 1753, marié à Marie Dutilh en 1781). Leur fils Jean Desarps (né le 8 février 1782) épouse Françoise Bergès le 28 juin 1806 à Ossages : six enfants entre 1807 et 1818, dont Jean (né le 19 octobre 1815).",
    "src": "Index Généalogie du Bas Adour (Ossages, xid=252517 et 247568) ; parents G7 prouvés par AD40 4 E 316/20, vue 41."
  },
  {
    "yr": "1807",
    "shortPlace": "Rivière-Saas-et-Gourby",
    "shortDesc": "Bernard Dussarps",
    "place": "Rivière-Saas-et-Gourby (Landes)",
    "status": "acte",
    "text": "Recensement de Bernard Dussarps, 44 ans, laboureur et « vigneron métayer de Jean Darricau », entré dans la commune vers 1805. Point de départ documenté du foyer meunier et boulanger du Bas-Adour (25 individus recensés, tous en Dussarps).",
    "src": "AD40, recensement 1807, cote 6 M 86, ménage n° 205.",
    "docIdx": 17,
    "regHref": "registres.html#6M86-1807"
  },
  {
    "yr": "1819",
    "shortPlace": "Ossages & Tilh",
    "shortDesc": "42 colons ; 10 mentions",
    "place": "Ossages et Tilh (Landes)",
    "status": "acte",
    "text": "L'index AD40 relève 42 Dessarps à Ossages en 1819 sur six domaines, dont Jean Pierre Desarps (G8) au Petit Lahitte et son fils Jean Desarps (G7) au Tolou avec son fils Jean (3 ans). Pour Tilh, absent de l'index, la lecture directe du registre 6 M 105 révèle dix mentions du nom dans huit ménages.",
    "src": "AD40, recensement 1819, cote 6 M 105.",
    "docIdx": 4,
    "regHref": "registres.html#6M105-1819"
  },
  {
    "yr": "1892",
    "shortPlace": "Tilh",
    "shortDesc": "mariage Dussarps × Sousleys",
    "place": "Tilh (Landes)",
    "status": "acte",
    "text": "Le 5 août 1892 (acte n° 9), Jean Dussarps (né à Tilh le 19 juin 1858) épouse Marie Sousleys (née à Pomarez le 31 juillet 1864). Le couple a quatre enfants à Tilh : Irma (1893–1975), Louise (1895), Louis (1897 – † 6 septembre 1898, maison Andelucq-du-haut) et Jean (1er décembre 1900).",
    "src": "AD40, mariages de Tilh 4 E 316/19, vue 30 ; décès 4 E 316/20, vue 61.",
    "docIdx": 6,
    "regHref": "registres.html#4E316-19"
  },
  {
    "yr": "1895",
    "shortPlace": "Tilh",
    "shortDesc": "décès de Jean Dussarps",
    "place": "Tilh (Landes)",
    "status": "acte",
    "text": "Le 23 juillet 1895 (acte n° 12, maison Andeluc-du-bec), décès de Jean Dussarps, 75 ans déclarés, laboureur, natif d'Ossages, époux de Jeanne Victor, fils de feu Jean Dussarps et de feue Françoise Bergès. Cet acte établit sur original la 7e génération paternelle et ouvre la remontée à Ossages jusqu'en 1752.",
    "src": "AD40, décès de Tilh 4 E 316/20, vue 41, acte n° 12.",
    "docIdx": 18,
    "regHref": "registres.html#4E316-20"
  },
  {
    "yr": "1903",
    "shortPlace": "Tilh",
    "shortDesc": "décès de J.-B. Sousleys",
    "place": "Tilh (Landes)",
    "status": "acte",
    "text": "Le 12 janvier 1903 (acte n° 2, maison Grand Gaüzé), décès de Jean-Baptiste Sousleys, 77 ans, cultivateur, natif de Poyartin, veuf d'Anne Duboy, fils de feu Jean Sousleys et de feue Jeanne Lapeyre. Établit la 7e génération maternelle à Pomarez († 1846 / † 1858) et ouvre la remontée sur actes lus à Bonnut jusqu'en 1690 (G11, maison Arnauton).",
    "src": "AD40, décès de Tilh 4 E 316/20, vue 92, acte n° 2 ; AD64 Bonnut 5Mi135/1 et 5Mi135/3.",
    "docIdx": 20,
    "regHref": "registres.html#4E316-20"
  },
  {
    "yr": "1915",
    "shortPlace": "Tilh / Maslacq",
    "shortDesc": "Jeanne Victor (1823–1915)",
    "place": "Tilh (Landes) et Maslacq (Pyrénées-Atlantiques)",
    "status": "acte",
    "text": "Le 8 novembre 1915 (acte n° 30, maison Grand-Guzé), décès à 92 ans de Jeanne Victor, née le 12 janvier 1823 à Maslacq (acte original 5Mi367/1, vue 1402), veuve de Jean-Pierre Dussarps, fille de feu Pierre Victor (« le Sieur Victor », journalier) et de feue Marie Rey (« Marie de Rey de Baigts »). Deux sœurs cadettes nées à Maslacq (Catherine 1827, Marie 1832) et deux pistes ouvertes à Baigts-de-Béarn.",
    "src": "AD40, décès de Tilh 4 E 316/23, vue 36 ; AD64, état civil de Maslacq 5Mi367/1, vue 1402.",
    "docIdx": 22,
    "regHref": "registres.html#4E316-23"
  },
  {
    "yr": "1926",
    "shortPlace": "Tilh",
    "shortDesc": "Gaïts (1897–1925) & Georges",
    "place": "Tilh (Landes)",
    "status": "acte",
    "text": "Côté maternel, Alexis Gaïts (né à Mouscardès en 1870) et Jeanne Dubroca (née à Tilh en 1874) se marient à Tilh le 18 février 1897 (4 E 316/19, vues 81–82) et y ont sept enfants maison Marchand, dont Jeanne Gaïts (27 septembre 1905, 4 E 316/17 vue 144). Le 12 février 1925 à Tilh (4 E 316/24, vues 153–154), Jean Dussarps épouse Jeanne Gaïts ; seize mois plus tard, le 26 juin 1926 à 3 h, naît leur fils aîné Georges Dussarps maison « Guye » (marié à Saint-Girons le 1er mai 1950).",
    "src": "AD40, Tilh 4 E 316/19 (vues 81–82), 4 E 316/17 (vue 144), 4 E 316/23 (vue 2) et 4 E 316/24 (vues 153–154, 30).",
    "docIdx": 23,
    "regHref": "registres.html#4E316-24"
  },
  {
    "yr": "2014",
    "shortPlace": "Sauveterre-de-Béarn",
    "shortDesc": "décès de Georges",
    "place": "Sauveterre-de-Béarn (Pyrénées-Atlantiques)",
    "status": "indexe",
    "text": "Décès de Georges Dussarps le 12 juillet 2014 à 88 ans (acte n° 19). Ancien résistant et militaire (maréchal des logis-major au 6e RCA, Médaille militaire 1960, ordre national du Mérite 2013), trois fois conseiller municipal de Saint-Girons-en-Béarn et président de la Gaule puyolaise durant 43 ans.",
    "src": "Fichier INSEE des décès (acte n° 19), fiche Grande Chancellerie 710295, bulletins du 6e RCA (n° 5 et n° 9), Sud-Ouest (14 juillet 2014)."
  }
]
