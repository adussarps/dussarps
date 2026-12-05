import type {
  GeoCoord,
  MapLayer,
  MapLayerId,
  MapPlace,
  MapViewPreset,
  VillagePhoto
} from "./types.ts"

export const IGN_ATTRIBUTION = "© IGN Géoplateforme / BnF (Licence Ouverte)"

export const ignWmtsUrl = (layer: MapLayer): string =>
  `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${layer.wmtsLayer}&STYLE=normal&FORMAT=${layer.format}&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}`

export const MAP_LAYERS: Readonly<Record<MapLayerId, MapLayer>> = {
  etatmajor: {
    id: "etatmajor",
    label: "État-Major (1820–1866)",
    shortLabel: "État-Major",
    wmtsLayer: "GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40",
    format: "image/jpeg",
    maxNativeZoom: 15,
    caption:
      "Carte d'État-Major au 1:40 000 (1820–1866) — époque du recensement de 1819 et des actes d'Ossages, Tilh et Maslacq. Zoomable jusqu'aux métairies.",
    ariaLabel:
      "Carte interactive d'État-Major du bassin de l'Adour (1820–1866), Landes et Béarn"
  },
  cassini: {
    id: "cassini",
    label: "Cassini (XVIIIᵉ s.)",
    shortLabel: "Cassini",
    wmtsLayer: "BNF-IGNF_GEOGRAPHICALGRIDSYSTEMS.CASSINI",
    format: "image/png",
    maxNativeZoom: 14,
    caption:
      "Carte de Cassini (XVIIIᵉ siècle) — époque de Bernard Dessarps (1752), de la maison Arnauton à Bonnut (1690–1777) et de la caverie d'Arracq (1720–1784).",
    ariaLabel:
      "Carte interactive de Cassini du bassin de l'Adour (XVIIIe siècle), Landes et Béarn"
  },
  ign1950: {
    id: "ign1950",
    label: "IGN (1950)",
    shortLabel: "1950",
    wmtsLayer: "GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950",
    format: "image/jpeg",
    maxNativeZoom: 15,
    caption:
      "Carte IGN des années 1950 (SCAN 50) — époque du mariage de Georges Dussarps à Saint-Girons-en-Béarn (1er mai 1950).",
    ariaLabel:
      "Carte interactive IGN 1950 du bassin de l'Adour, Landes et Béarn"
  },
  planign: {
    id: "planign",
    label: "Plan IGN",
    shortLabel: "Plan",
    wmtsLayer: "GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2",
    format: "image/png",
    maxNativeZoom: 16,
    caption:
      "Plan IGN moderne — réseau routier, lieux-dits et parcelles sur la même emprise.",
    ariaLabel: "Plan IGN interactif du bassin de l'Adour, Landes et Béarn"
  },
  satellite: {
    id: "satellite",
    label: "Vue aérienne",
    shortLabel: "Satellite",
    wmtsLayer: "ORTHOIMAGERY.ORTHOPHOTOS",
    format: "image/jpeg",
    maxNativeZoom: 18,
    caption:
      "Orthophotographie IGN actuelle — zoom jusqu'aux toits de Tilh, d'Ossages et du Moulin d'Arracq.",
    ariaLabel:
      "Vue aérienne interactive IGN du bassin de l'Adour, Landes et Béarn"
  }
}

export const MAP_LAYER_ORDER: ReadonlyArray<MapLayer> = [
  MAP_LAYERS.etatmajor,
  MAP_LAYERS.cassini,
  MAP_LAYERS.ign1950,
  MAP_LAYERS.planign,
  MAP_LAYERS.satellite
]

export const MAP_PRESETS: ReadonlyArray<MapViewPreset> = [
  {
    id: "bassin",
    label: "Tout le bassin",
    kind: "bounds",
    bounds: [
      [43.39, -1.2],
      [43.73, -0.68]
    ],
    maxZoom: 11
  },
  {
    id: "tilh-ossages",
    label: "Tilh · Ossages · Arracq",
    kind: "center",
    lat: 43.5685,
    lon: -0.858,
    zoom: 14
  },
  {
    id: "maisons",
    label: "Maisons ancestrales (10)",
    kind: "bounds",
    bounds: [
      [43.556, -0.884],
      [43.591, -0.771]
    ],
    maxZoom: 13
  },
  {
    id: "bearn",
    label: "Bonnut · Saint-Girons · Maslacq",
    kind: "center",
    lat: 43.505,
    lon: -0.768,
    zoom: 13
  },
  {
    id: "dax-riviere",
    label: "Dax · Rivière",
    kind: "center",
    lat: 43.694,
    lon: -1.102,
    zoom: 13
  }
]

export const MAP_PLACES: ReadonlyArray<MapPlace> = [
  {
    id: "Saubusse",
    label: "Saubusse",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6576,
    lon: -1.1873
  },
  {
    id: "Rivière-Saas-et-Gourby",
    label: "Rivière-Saas-et-Gourby",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6792,
    lon: -1.152
  },
  {
    id: "Saint-Geours-de-Maremne",
    label: "Saint-Geours-de-Maremne",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6878,
    lon: -1.2286
  },
  {
    id: "Saint-Vincent-de-Tyrosse",
    label: "Saint-Vincent-de-Tyrosse",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.661,
    lon: -1.3044
  },
  {
    id: "Dax",
    label: "Dax",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.7086,
    lon: -1.0518
  },
  {
    id: "Saint-Paul-lès-Dax",
    label: "Saint-Paul-lès-Dax",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.725,
    lon: -1.0512
  },
  {
    id: "Saint-Pandelon",
    label: "Saint-Pandelon",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6709,
    lon: -1.0387
  },
  {
    id: "Bénesse-lès-Dax",
    label: "Bénesse-lès-Dax",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6419,
    lon: -1.0384
  },
  {
    id: "Gaas",
    label: "Gaas",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6129,
    lon: -1.0362
  },
  {
    id: "Cagnotte",
    label: "Cagnotte",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.5953,
    lon: -1.0686
  },
  {
    id: "Bélus",
    label: "Bélus",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.5917,
    lon: -1.1103
  },
  {
    id: "Labatut",
    label: "Labatut",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.5509,
    lon: -0.9838
  },
  {
    id: "Hinx",
    label: "Hinx",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.7027,
    lon: -0.9273
  },
  {
    id: "Gamarde-les-Bains",
    label: "Gamarde-les-Bains",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.7312,
    lon: -0.8702
  },
  {
    id: "Mugron",
    label: "Mugron",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.7509,
    lon: -0.7487
  },
  {
    id: "Saint-Sever",
    label: "Saint-Sever",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.7591,
    lon: -0.5741
  },
  {
    id: "Castelsarrazin",
    label: "Castel-Sarrazin",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.62,
    lon: -0.7802
  },
  {
    id: "Gastes",
    label: "Gastes",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 44.326,
    lon: -1.1473
  },
  {
    id: "Poyartin",
    label: "Poyartin",
    dept: "Landes (40)",
    kind: "enquete",
    lat: 43.6869,
    lon: -0.8655,
    specialNote:
      "0 entrée dans l'index des recensements AD40. Commune natale de Jean-Baptiste Sousleys (né vers 1825, G6), fils de Jean Sousleys et Catherine Lasserre, établi ensuite à Pomarez puis à Tilh."
  },
  {
    id: "Pouillon",
    label: "Pouillon",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6052,
    lon: -0.9974
  },
  {
    id: "Pomarez",
    label: "Pomarez",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.6287,
    lon: -0.8301
  },
  {
    id: "Estibeaux",
    label: "Estibeaux",
    dept: "Landes (40)",
    kind: "enquete",
    lat: 43.6002,
    lon: -0.907,
    specialNote:
      "0 entrée dans l'index des recensements AD40. Commune de la branche maternelle Gaïts × Destizons en Chalosse (G6–G7), limitrophe de Mouscardès."
  },
  {
    id: "Mouscardès",
    label: "Mouscardès",
    dept: "Landes (40)",
    kind: "enquete",
    lat: 43.5848,
    lon: -0.881,
    specialNote:
      "0 entrée dans l'index des recensements AD40. Commune de naissance d'Alexis Gaïts (1870, G5) et foyer de la branche Gaïts × Destizons avant son établissement à Tilh (1897) puis Arsague."
  },
  {
    id: "Habas",
    label: "Habas",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.5711,
    lon: -0.9309
  },
  {
    id: "Ossages",
    label: "Ossages",
    dept: "Landes (40)",
    kind: "ad40",
    lat: 43.5593,
    lon: -0.8815
  },
  {
    id: "Tilh",
    label: "Tilh",
    dept: "Landes (40)",
    kind: "tilh",
    lat: 43.5753,
    lon: -0.836,
    specialNote:
      "0 entrée dans l'index collaboratif AD40, mais 10 mentions lues directement dans le registre 6 M 105 (1819) et deux foyers lus en 1921 (6 M 176). Une seule personne née à Tilh figure dans le CSV : Claverie née Dessarps, Jeanne dite Ninette (39 ans, recensée à Saint-Paul-lès-Dax en 1819). Berceau de la lignée directe 1858–1926."
  },
  {
    id: "Arsague",
    label: "Arsague",
    dept: "Landes (40)",
    kind: "enquete",
    lat: 43.5813,
    lon: -0.7962,
    specialNote:
      "0 entrée dans l'index des recensements AD40. Commune où s'établissent Alexis Gaïts et Jeanne Dubroca après 1910, et domicile de Jeanne Gaïts lors de son mariage avec Jean Dussarps le 12 février 1925."
  },
  {
    id: "Saint-Girons-en-Béarn",
    label: "Saint-Girons-en-Béarn",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.5526,
    lon: -0.8311,
    specialNote:
      "Hors index des recensements AD40. Foyer Desarps/Dessarps attesté de 1729 à 1891 (registre paroissial GG 1, naissance de 1816 et 27 mentions en tables décennales, sans lien prouvé avec la lignée directe). Mention de décès d'Anne Duboy (1870) et mariage de Georges Dussarps le 1er mai 1950 ; trois mandats de conseiller municipal."
  },
  {
    id: "Bonnut",
    label: "Bonnut",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.5484,
    lon: -0.7643,
    specialNote:
      "Hors index AD40. Berceau prouvé sur actes originaux (5Mi135/1, 5Mi135/3) de la lignée Sousleys à la maison Arnauton/Arnautou de 1690 à 1824 (G11 à G8). Souche béarnaise autonome de Sarps/Dussarps attestée dès 1690–1698 (alliance Sousleis × Catherine de Sarps dite du Peiré en 1698) jusqu'en 1990."
  },
  {
    id: "Puyoô",
    label: "Puyoô",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.5271,
    lon: -0.9152,
    specialNote:
      "Hors index AD40. Zone d'essaimage du foyer béarnais issu de Bonnut ; siège de la Gaule puyolaise, présidée par Georges Dussarps durant 43 ans."
  },
  {
    id: "Baigts-de-Béarn",
    label: "Baigts-de-Béarn",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.5124,
    lon: -0.8392,
    specialNote:
      "Hors index AD40. Commune d'origine de Marie Rey (« Marie de Rey de Baigts » en 1823), où coexistent les deux pistes documentées (5Mi87/1 et 5Mi87/2) pour l'ascendance Victor × Rey (mariage 1819 ; décès 1845 et 1857)."
  },
  {
    id: "Bérenx",
    label: "Bérenx",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.5041,
    lon: -0.8563,
    specialNote:
      "Hors index AD40. Commune d'établissement de la souche Bernadicou à la fin du XIXᵉ siècle : naissances de François (1900) et Jean-Baptiste Bernadicou (1901, acte n° 12, AD64)."
  },
  {
    id: "Castetarbe",
    label: "Castetarbe (Orthez)",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.50085,
    lon: -0.80235,
    specialNote:
      "Hors index AD40. Ancienne commune rattachée à Orthez ; étape documentée de la souche Bernadicou entre Salies-de-Béarn et Bérenx (mariage 1848, AD64)."
  },
  {
    id: "Orthez",
    label: "Orthez",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.4876,
    lon: -0.7741,
    specialNote:
      "Hors index AD40. Foyer béarnais documenté dès 1752 (DESSARPS) et 1790 (DISSARPS), zone d'essaimage des natifs de Tilh au XXe siècle ; étude notariale de Me Gascouin (contrat de mariage du 10 février 1925)."
  },
  {
    id: "Salies-de-Béarn",
    label: "Salies-de-Béarn",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.4706,
    lon: -0.9249,
    specialNote:
      "Hors index AD40. Ville où sont enregistrés les mariages Bernadicou de 1803, 1848, 1875 et 1897 ainsi que les naissances de 1878–1879 et 1898 (AD64)."
  },
  {
    id: "Lanneplaà",
    label: "Lanneplaà",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.4614,
    lon: -0.821,
    specialNote:
      "Hors index AD40. Berceau documenté au XVIIIᵉ siècle de la souche Bernadicou (actes AD64 antérieurs au mariage de 1803 à Salies-de-Béarn)."
  },
  {
    id: "Argagnon",
    label: "Argagnon",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.4584,
    lon: -0.6841,
    specialNote:
      "Hors index AD40. Mention marginale de mariage en 1924 portée sur l'acte de naissance de Jean-Baptiste Bernadicou (Bérenx 1901, AD64)."
  },
  {
    id: "Maslacq",
    label: "Maslacq",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.4402,
    lon: -0.6948,
    specialNote:
      "Hors index AD40. Commune de naissance de Jeanne Victor le 12 janvier 1823 (5Mi367/1, vue 1402), fille de Pierre Victor et Marie de Rey de Baigts, ainsi que de ses sœurs Catherine (1827) et Marie (1832)."
  },
  {
    id: "Sauveterre-de-Béarn",
    label: "Sauveterre-de-Béarn",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.3991,
    lon: -0.9383,
    specialNote:
      "Hors index AD40. Lieu de décès de Georges Dussarps le 12 juillet 2014 (à 88 ans, acte n° 19)."
  },
  {
    id: "Castetbon",
    label: "Castetbon",
    dept: "Pyrénées-Atlantiques (64)",
    kind: "bearn",
    lat: 43.3854,
    lon: -0.79,
    specialNote:
      "Hors index AD40. Commune citée dans l'ascendance de la souche Bernadicou aux côtés de Salies-de-Béarn et Bérenx (AD64)."
  }
]

const geoportailOrthoUrl = (lat: number, lon: number): string =>
  `https://www.geoportail.gouv.fr/carte?c=${lon},${lat}&z=18&l0=ORTHOIMAGERY.ORTHOPHOTOS::GEOPORTAIL:OGC:WMTS(1)&l1=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2::GEOPORTAIL:OGC:WMTS(0.35)&permalink=yes`

const remonterLeTempsUrl = (lat: number, lon: number): string =>
  `https://remonterletemps.ign.fr/comparer/?lon=${lon}&lat=${lat}&z=16&layer1=GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40&layer2=ORTHOIMAGERY.ORTHOPHOTOS&mode=split-h`

export const ANCESTRAL_HOUSES: ReadonlyArray<MapPlace> = [
  {
    id: "guze",
    label: "Grand-Guzé (« Guye »)",
    shortLabel: "Grand-Guzé",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · Chemin du Troun, quartier Bîelé-de-Dessus",
    kind: "house",
    lat: 43.572574,
    lon: -0.805593,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Corps de ferme agricole toujours actif sur le chemin du Troun (vérifié sur orthophoto IGN Z=18, cadastre et État-Major). Lieu de naissance de <b>Georges Dussarps</b> (26 juin 1926, maison « Guye »), foyer de <b>Jean Dussarps</b> (1858) × <b>Marie Sousleys</b> au recensement de 1921 (<code>6 M 176</code>, p. 34, ménage n° 31), et lieu de décès de <b>Jean-Baptiste Sousleys</b> (12 janvier 1903, <i>Grand Gaüzé</i>) et de <b>Jeanne Victor</b> (8 novembre 1915, <i>Grand-Guzé</i>).",
    ancestorIds: [
      "georges-1926",
      "jean-1900",
      "jeanne-gaits",
      "jean-1858",
      "marie-sousleys",
      "jeanne-victor",
      "jean-sousleys"
    ],
    geoportailUrl: geoportailOrthoUrl(43.572574, -0.805593),
    remonterLeTempsUrl: remonterLeTempsUrl(43.572574, -0.805593)
  },
  {
    id: "tolou",
    label: "Le Tolou",
    shortLabel: "Le Tolou",
    commune: "Ossages",
    dept: "Ossages · Landes (40) · 80 Chemin du Taule",
    kind: "house",
    lat: 43.56847,
    lon: -0.871454,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Maison de métairie isolée au bout du chemin du Taule (cadastre <code>TAULE</code>, État-Major <i>Taule</i>), à <b>390 mètres au sud du Moulin d'Arracq</b> de l'autre côté du Grand Arrigan. Foyer de <b>Jean Desarps</b> (né en 1782) × <b>Françoise Bergès</b>, <i>colon au Tolou</i> au recensement de 1819 (<code>6 M 105</code>), avec leur fils <b>Jean Dussarps</b> (1815–1895).",
    ancestorIds: [
      "jean-desarps-1782",
      "francoise-berges-1784",
      "jean-dussarps-sr"
    ],
    geoportailUrl: geoportailOrthoUrl(43.56847, -0.871454),
    remonterLeTempsUrl: remonterLeTempsUrl(43.56847, -0.871454)
  },
  {
    id: "petit-lahitte",
    label: "Petit Lahitte",
    shortLabel: "Petit Lahitte",
    commune: "Ossages",
    dept: "Ossages · Landes (40) · 140–200 Chemin de Lahitte (Lahitte Nord)",
    kind: "house",
    lat: 43.569499,
    lon: -0.877054,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Ensemble bâti de deux corps d'habitation à 460 mètres à l'ouest du Tolou (juste au sud du Moulin de Lahitte). Au recensement de 1819 (<code>6 M 105</code>), <b>Jean Pierre Desarps</b> (né en 1753) × <b>Marie Dutilh</b> y sont recensés comme <i>colons au Petit Lahitte</i> immédiatement après le foyer de leur fils au Tolou, suivis par leur fils cadet Jean (1786), souche de la branche cousine germaine.",
    ancestorIds: ["jean-pierre-1753"],
    geoportailUrl: geoportailOrthoUrl(43.569499, -0.877054),
    remonterLeTempsUrl: remonterLeTempsUrl(43.569499, -0.877054)
  },
  {
    id: "arracq",
    label: "Arracq (caverie)",
    shortLabel: "Arracq (caverie)",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · 660–685 Route d'Ossages",
    kind: "house",
    lat: 43.57673,
    lon: -0.860423,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Domaine de la caverie d'Arracq (branche parallèle <i>Desarps d'Arracq</i>, sans jonction filiative prouvée avec la lignée directe) : terre noble achetée en <b>1720</b> par <b>Jean de Sarps</b> (~1685–1742), occupée par <b>Jean-François Desarps d'Arracq</b> (mort à Tilh en 1784) et revendue en <b>1803</b> par son fils <b>Jean-Louis de Sarps</b> (« M. Desarps ») pour 55 000 F.",
    geoportailUrl: geoportailOrthoUrl(43.57673, -0.860423),
    remonterLeTempsUrl: remonterLeTempsUrl(43.57673, -0.860423)
  },
  {
    id: "moulin-arracq",
    label: "Moulin d'Arracq",
    shortLabel: "Moulin d'Arracq",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · 1775 Route d'Ossages (Grand Arrigan)",
    kind: "house",
    lat: 43.57194,
    lon: -0.870578,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Dépendance historique de la caverie d'Arracq (1720–1803) au bord du ruisseau du Grand Arrigan, gravée <i>M<sup>n</sup> d'Arracq</i> sur la carte d'État-Major. Situé à exactement <b>390 mètres à vol d'oiseau</b> de la métairie du <i>Tolou</i> à Ossages (branche parallèle sans jonction filiative prouvée).",
    geoportailUrl: geoportailOrthoUrl(43.57194, -0.870578),
    remonterLeTempsUrl: remonterLeTempsUrl(43.57194, -0.870578)
  },
  {
    id: "andelucq",
    label: "Andelucq",
    shortLabel: "Andelucq",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · 2570–2574 Route de Dax",
    kind: "house",
    lat: 43.587173,
    lon: -0.859572,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Ferme chalossaise sur la crête dominant la route de Dax (cadastre <code>LES ANDELUCQS</code>, État-Major <i>Andelucs</i> au pluriel, regroupant plusieurs métairies : <i>Andeluc-de-bas</i>, <i>Andeluc-du-bec</i> et <i>Andelucq-du-haut</i>). Lieu de décès de <b>Jean Dussarps</b> (1815–1895, le 23 juillet 1895 à <i>Andeluc-du-bec</i>) et de son petit-fils <b>Louis Dussarps</b> (6 septembre 1898 à <i>Andelucq-du-haut</i>).",
    ancestorIds: ["jean-dussarps-sr", "jean-1858"],
    geoportailUrl: geoportailOrthoUrl(43.587173, -0.859572),
    remonterLeTempsUrl: remonterLeTempsUrl(43.587173, -0.859572)
  },
  {
    id: "marthiant",
    label: "Marthiant (ancien Marchand)",
    shortLabel: "Marthiant",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · 1755 Route de Saint-Girons, quartier Saint-Girons",
    kind: "house",
    lat: 43.560848,
    lon: -0.835783,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Grande ferme agricole sur la route de Saint-Girons, identifiée par la tournée du recensement de 1921 (<code>6 M 176</code>, p. 27–28, n° 18 entre <i>Lahaout</i> et <i>Habarrons</i>), à <b>300 mètres au sud-ouest de Petit-Galin</b>. Maison « Marchand / Marchant » du mariage d'<b>Alexis Gaïts × Jeanne Dubroca</b> (18 février 1897), de leur foyer (1897–1909) et de la naissance de <b>Jeanne Gaïts</b> (27 septembre 1905).",
    ancestorIds: ["alexis-gaits-g5", "jeanne-gaits"],
    geoportailUrl: geoportailOrthoUrl(43.560848, -0.835783),
    remonterLeTempsUrl: remonterLeTempsUrl(43.560848, -0.835783)
  },
  {
    id: "petit-galin",
    label: "Petit-Galin",
    shortLabel: "Petit-Galin",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · 422–440 Chemin de Galin, quartier Saint-Girons",
    kind: "house",
    lat: 43.562284,
    lon: -0.832351,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Deux fermes traditionnelles contiguës au bout du chemin de Galin (<i>Petit-Galin</i> et <i>Grand-Galin</i>, à 300 m au nord-est de Marthiant). Lieu de décès de <b>Jeanne Siberchicot</b> le 4 février 1910 (<code>4 E 316/23</code>, vue 2) et foyer de <b>Pierre Dubroca</b> au recensement de 1921 (<code>6 M 176</code>, p. 29, n° 28).",
    ancestorIds: ["pierre-dubroca-g6"],
    geoportailUrl: geoportailOrthoUrl(43.562284, -0.832351),
    remonterLeTempsUrl: remonterLeTempsUrl(43.562284, -0.832351)
  },
  {
    id: "bidaucoste",
    label: "Bidaucoste / Vidaucoste",
    shortLabel: "Bidaucoste",
    commune: "Tilh",
    dept: "Tilh · Landes (40) · 440–460 Chemin de Pédoucasse, quartier Bîelé-de-Dessus",
    kind: "house",
    lat: 43.560776,
    lon: -0.800862,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Deux anciens corps d'habitation restaurés au coude du chemin de Pédoucasse (toponyme disparu de la carte moderne mais gravé <i>Vidaucoste</i> sur la carte d'État-Major). Foyer de la branche cousine germaine issue d'Ossages : <b>Pierre Dessarps</b> (71 ans) × <b>Madeleine Lafitte</b> et leur fils <b>Jean-Léon Dessarps</b> (mariage de 1913 <i>Vidaucoste</i> ; recensement 1921 <code>6 M 176</code>, p. 37, ménage n° 50 lu <i>Bidaucoste</i>).",
    ancestorIds: ["jean-pierre-1753"],
    geoportailUrl: geoportailOrthoUrl(43.560776, -0.800862),
    remonterLeTempsUrl: remonterLeTempsUrl(43.560776, -0.800862)
  },
  {
    id: "arnautou",
    label: "Arnautou (maison Arnauton)",
    shortLabel: "Arnautou",
    commune: "Bonnut",
    dept: "Bonnut · Pyrénées-Atlantiques (64) · Chemin de Bouhude",
    kind: "house",
    lat: 43.570929,
    lon: -0.777568,
    houseStatus: "Bâti encore visible aujourd'hui",
    specialNote:
      "Ferme béarnaise traditionnelle et sa grange toujours debout au nord-ouest de Bonnut, près du ruisseau de l'Ourseau et de la limite landaise (gravée <i>Arnautou</i> sur l'État-Major et le Plan IGN). Berceau continu de <b>quatre générations de Sousleys</b> prouvées sur actes originaux AD64 de <b>1690 à 1824</b> (Pierre 1690, Pierre 1692, Pierre 1728 et Bertrand 1754–1824).",
    ancestorIds: [
      "pierre-sousleins-1690",
      "pierre-sousleis-1725",
      "pierre-sousleis-1752",
      "bertrand-sousleys-1777"
    ],
    geoportailUrl: geoportailOrthoUrl(43.570929, -0.777568),
    remonterLeTempsUrl: remonterLeTempsUrl(43.570929, -0.777568)
  }
]

export const ALL_MAP_PLACES: ReadonlyArray<MapPlace> = [
  ...MAP_PLACES,
  ...ANCESTRAL_HOUSES
]

export const MAP_PLACE_BY_ID: ReadonlyMap<string, MapPlace> = new Map(
  ALL_MAP_PLACES.map((p) => [p.id, p])
)

export const GEO_COORDS: ReadonlyArray<GeoCoord> = ALL_MAP_PLACES.map((p) => ({
  id: p.id,
  label: p.label,
  dept: p.dept,
  lat: p.lat,
  lon: p.lon
}))

export const GEO_COORD_BY_ID: ReadonlyMap<string, GeoCoord> = new Map(
  GEO_COORDS.map((c) => [c.id, c])
)

export interface PersonHouseLink {
  readonly houseId: string
  readonly label: string
}

export const PERSON_ANCESTRAL_HOUSES: Readonly<
  Record<string, ReadonlyArray<PersonHouseLink>>
> = {
  "georges-1926": [{ houseId: "guze", label: "Grand-Guzé (« Guye »), Tilh" }],
  "jean-1900": [{ houseId: "guze", label: "Grand-Guzé (« Guye »), Tilh" }],
  "jeanne-gaits": [
    { houseId: "marthiant", label: "Marthiant (ancien Marchand), Tilh" },
    { houseId: "guze", label: "Grand-Guzé (« Guye »), Tilh" }
  ],
  "jean-1858": [
    { houseId: "guze", label: "Grand-Guzé, Tilh (1921)" },
    { houseId: "andelucq", label: "Andelucq, Tilh (1898)" }
  ],
  "marie-sousleys": [{ houseId: "guze", label: "Grand-Guzé, Tilh (1921)" }],
  "alexis-gaits-g5": [
    { houseId: "marthiant", label: "Marthiant (ancien Marchand), Tilh" }
  ],
  "pierre-dubroca-g6": [{ houseId: "petit-galin", label: "Petit-Galin, Tilh" }],
  "jean-dussarps-sr": [
    { houseId: "andelucq", label: "Andelucq, Tilh († 1895)" },
    { houseId: "tolou", label: "Le Tolou, Ossages (1819)" }
  ],
  "jeanne-victor": [{ houseId: "guze", label: "Grand-Guzé, Tilh († 1915)" }],
  "jean-sousleys": [{ houseId: "guze", label: "Grand-Guzé, Tilh († 1903)" }],
  "jean-desarps-1782": [{ houseId: "tolou", label: "Le Tolou, Ossages (1819)" }],
  "francoise-berges-1784": [
    { houseId: "tolou", label: "Le Tolou, Ossages (1819)" }
  ],
  "jean-pierre-1753": [
    { houseId: "petit-lahitte", label: "Petit Lahitte, Ossages (1819)" }
  ],
  "bertrand-sousleys-1777": [
    { houseId: "arnautou", label: "Arnautou (maison Arnauton), Bonnut" }
  ],
  "pierre-sousleis-1752": [
    { houseId: "arnautou", label: "Arnautou (maison Arnauton), Bonnut" }
  ],
  "pierre-sousleis-1725": [
    { houseId: "arnautou", label: "Arnautou (maison Arnauton), Bonnut" }
  ],
  "pierre-sousleins-1690": [
    { houseId: "arnautou", label: "Arnautou (maison Arnauton), Bonnut" }
  ]
}

export const VILLAGE_PHOTOS: ReadonlyArray<VillagePhoto> = [
  {
    idx: 0,
    id: "tilh-eglise-brutails",
    src: "assets/lieux/tilh-eglise-brutails.jpg",
    title: "Église Saint-Pierre-ès-Liens (plaque de verre historique)",
    commune: "Tilh (Landes)",
    alt: "Plaque de verre historique de l'église paroissiale Saint-Pierre-ès-Liens de Tilh par Jean-Auguste Brutails",
    caption:
      "<b>Tilh — Église paroissiale Saint-Pierre-ès-Liens</b> (détail du retable à colonnes torses, plaque de verre du début du XX<sup>e</sup> siècle, contemporaine de la génération de Jean Dussarps 1858). L'église conserve aussi une cloche de 1742 (notice Palissy <code>PM40000909</code>).",
    author: "Jean-Auguste Brutails (Univ. Bordeaux Montaigne, n° 1575)",
    license: "Domaine public",
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Eglise_paroissiale_Saint-Pierre-%C3%A8s-Liens_de_Tilh_-_J-A_Brutails_-_Universit%C3%A9_Bordeaux_Montaigne_-_1575.jpg"
  },
  {
    idx: 1,
    id: "ossages-eglise",
    src: "assets/lieux/ossages-eglise.jpg",
    title: "Église Sainte-Madeleine",
    commune: "Ossages (Landes)",
    alt: "Église paroissiale Sainte-Madeleine d'Ossages dans les Landes",
    caption:
      "<b>Ossages — Église paroissiale Sainte-Madeleine</b> (vocable confirmé par la notice Palissy <code>IM40001440</code>). Paroisse de la lignée paternelle de 1752 à 1853 (métairies du Petit Lahitte et du Tolou).",
    author: "Pdbdt",
    license: "CC BY-SA 4.0",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Gleisa_Ossadjas.JPG"
  },
  {
    idx: 2,
    id: "bonnut-eglise",
    src: "assets/lieux/bonnut-eglise.jpg",
    title: "Église Saint-Martin",
    commune: "Bonnut (Pyrénées-Atlantiques)",
    alt: "Église Saint-Martin de Bonnut en Béarn",
    caption:
      "<b>Bonnut — Église Saint-Martin</b> (quartier Casteth). Paroisse où sont enregistrés les actes originaux de quatre générations de Sousleys de la maison Arnauton/Arnautou (1690–1824) ainsi que les mentions <i>de Sarps</i> dès 1690.",
    author: "Christian Lam / Crestian",
    license: "CC BY-SA 1.0",
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Eglise_Bonnut_Casteth.jpg"
  },
  {
    idx: 3,
    id: "maslacq",
    src: "assets/lieux/maslacq.jpg",
    title: "Vue du bourg de Maslacq",
    commune: "Maslacq (Pyrénées-Atlantiques)",
    alt: "Vue générale du bourg et de la mairie de Maslacq en Béarn",
    caption:
      "<b>Maslacq — Vue du bourg</b>. Village béarnais où naissent <b>Jeanne Victor</b> (12 janvier 1823) et ses sœurs Catherine (1827) et Marie (1832, maison de Lavignotte), puis un siècle plus tard <b>Yvonne Bernadicou</b> (18 décembre 1927).",
    author: "Touriste",
    license: "Domaine public",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Maslacq.jpg"
  },
  {
    idx: 4,
    id: "saint-girons-bearn",
    src: "assets/lieux/saint-girons-bearn.jpg",
    title: "Bourg de Saint-Girons-en-Béarn",
    commune: "Saint-Girons-en-Béarn (Pyrénées-Atlantiques)",
    alt: "Vue du bourg et du clocher de Saint-Girons-en-Béarn",
    caption:
      "<b>Saint-Girons-en-Béarn — Vue du bourg</b>. Village frontalier du Béarn où se marient <b>Georges Dussarps</b> et <b>Yvonne Bernadicou</b> le 1<sup>er</sup> mai 1950, et où Georges exerce trois mandats de conseiller municipal.",
    author: "Collin64300",
    license: "CC BY-SA 4.0",
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Bourg_St-Girons_en_B%C3%A9arn.jpg"
  },
  {
    idx: 5,
    id: "musee-chalosse",
    src: "assets/lieux/musee-chalosse.jpg",
    title: "Domaine de Carcher — Musée de la Chalosse",
    commune: "Montfort-en-Chalosse (Landes)",
    alt: "Domaine de Carcher au Musée de la Chalosse à Montfort-en-Chalosse",
    caption:
      "<b>Musée de la Chalosse — Domaine de Carcher</b> (Montfort-en-Chalosse, à 20 km de Tilh ; notice Muséofile <code>M0082</code>). Domaine agricole du XIX<sup>e</sup> siècle conservant maison de maître et maison de métayer chalossaise en torchis et adobe.",
    author: "Ghislain118",
    license: "CC BY-SA 3.0",
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Domaine_de_Carcher_-_Mus%C3%A9e_de_la_Chalosse_-_Montfort-en-Chalosse.jpg"
  }
]
