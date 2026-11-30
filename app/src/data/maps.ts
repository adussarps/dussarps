import type {
  GeoCoord,
  MapLayer,
  MapLayerId,
  MapPlace,
  MapViewPreset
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
    id: "Moulin d'Arracq",
    label: "Moulin d'Arracq",
    dept: "Tilh · Landes (40)",
    kind: "landmark",
    lat: 43.57192,
    lon: -0.87061,
    specialNote:
      "Caverie d'Arracq (1720–1803), lieu-dit de Tilh sur la route d'Ossages. Terre noble achetée en 1720 par Jean de Sarps (~1685–1742), occupée par Jean-François Desarps d'Arracq (mort à Tilh en 1784) et revendue en 1803 par son fils Jean-Louis Desarps (le poète « M. Desarps ») pour 55 000 F. Située sur l'axe direct entre Ossages et Tilh, sans jonction filiative prouvée avec la lignée directe."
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

export const MAP_PLACE_BY_ID: ReadonlyMap<string, MapPlace> = new Map(
  MAP_PLACES.map((p) => [p.id, p])
)

export const GEO_COORDS: ReadonlyArray<GeoCoord> = MAP_PLACES.map((p) => ({
  id: p.id,
  label: p.label,
  dept: p.dept,
  lat: p.lat,
  lon: p.lon
}))

export const GEO_COORD_BY_ID: ReadonlyMap<string, GeoCoord> = new Map(
  GEO_COORDS.map((c) => [c.id, c])
)
