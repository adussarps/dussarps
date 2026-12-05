import type {
  BadgeStatus,
  DocEntry,
  MapViewPreset,
  PersonPlaceRef,
  PersonRow,
  TreeNodeGeom
} from "./types.ts"

export type AlisseLineageKey = "all" | "alisse" | "maerten"

export type AlissePlaceCategory = "torcy" | "hesdin" | "flandre" | "metropole"

export interface AlissePlace {
  readonly id: string
  readonly label: string
  readonly shortLabel: string
  readonly dept: string
  readonly category: AlissePlaceCategory
  readonly lat: number
  readonly lon: number
  readonly zoom: number
  readonly address?: string
  readonly period: string
  readonly status: BadgeStatus
  readonly summary: string
  readonly cotes?: string
}

export interface AlissePerson {
  readonly id: string
  readonly gen: string
  readonly status: BadgeStatus
  readonly lineage: Exclude<AlisseLineageKey, "all">
  readonly name: string
  readonly dates: string
  readonly rows: ReadonlyArray<PersonRow>
  readonly note?: string
  readonly missing: string
  readonly places: ReadonlyArray<PersonPlaceRef>
  readonly hasTrajectory: boolean
}

export interface AlisseDossierCard {
  readonly id: string
  readonly title: string
  readonly period: string
  readonly badgeStatus: BadgeStatus
  readonly badgeLabel: string
  readonly accent: "green" | "gold" | "teal"
  readonly paragraphs: ReadonlyArray<string>
  readonly bullets?: ReadonlyArray<string>
  readonly caution?: string
}

export interface AlisseOnlineSource {
  readonly label: string
  readonly cote: string
  readonly desc: string
  readonly href: string
}

export interface AlisseOpenQuestion {
  readonly title: string
  readonly badgeStatus: BadgeStatus
  readonly badgeLabel: string
  readonly bodyHtml: string
}

export const ALISSE_ACCENT = "#3f6b4a"
export const MAERTEN_ACCENT = "#8a5a2b"

export const ALISSE_LINEAGE_FILTERS: ReadonlyArray<{
  readonly key: AlisseLineageKey
  readonly label: string
}> = [
  { key: "all", label: "Tout l'arbre (15)" },
  { key: "alisse", label: "Alisse · Torcy (11)" },
  { key: "maerten", label: "Maerten · Flandre (4)" }
]

export const ALISSE_PRESETS: ReadonlyArray<MapViewPreset> = [
  {
    id: "nord",
    label: "Les deux branches (7 Vallées + Flandre)",
    kind: "bounds",
    bounds: [
      [50.3, 1.9],
      [50.9, 3.1]
    ],
    maxZoom: 9
  },
  {
    id: "sept-vallees",
    label: "Torcy · Créquy · Hesdin",
    kind: "bounds",
    bounds: [
      [50.35, 1.95],
      [50.56, 2.2]
    ],
    maxZoom: 11
  },
  {
    id: "flandre",
    label: "Steenvoorde · Terdeghem · La Bassée",
    kind: "bounds",
    bounds: [
      [50.48, 2.45],
      [50.86, 2.9]
    ],
    maxZoom: 10
  },
  {
    id: "la-bassee",
    label: "La Bassée · la ferme Maerten",
    kind: "center",
    lat: 50.53163,
    lon: 2.80466,
    zoom: 13
  },
  {
    id: "torcy",
    label: "Torcy · la ferme Alisse",
    kind: "center",
    lat: 50.48306,
    lon: 2.02302,
    zoom: 14
  },
  {
    id: "france",
    label: "France entière",
    kind: "bounds",
    bounds: [
      [42.3, -0.8],
      [50.9, 5.2]
    ],
    maxZoom: 6
  }
]

export const ALISSE_PLACES: ReadonlyArray<AlissePlace> = [
  {
    id: "torcy",
    label: "Torcy (Pas-de-Calais)",
    shortLabel: "Torcy",
    dept: "Pas-de-Calais (62) · Vallée de la Créquoise",
    category: "torcy",
    lat: 50.48306,
    lon: 2.02302,
    zoom: 14,
    period: "1788–2001",
    status: "indexe",
    summary:
      "Berceau documenté des Alisse : Grégoire François (1788–1853), Pierre Joseph Grégoire (1830–1895), Augustin Joseph Grégoire (1861–1936), Augustin Joseph Robert (1902–1983) et Gérard (né en 1934) y furent cultivateurs, et quatre d'entre eux maires. La ferme familiale, au cœur de la vallée de la Créquoise, est aujourd'hui portée par le GFA du Bois de la Chapelle.",
    cotes:
      "AD62 5 MIR / 3 E Torcy (visualiseur fermé depuis oct. 2026) · Geneanet cimetière de Torcy #3804354 · Wikipasdecalais, liste des maires"
  },
  {
    id: "crequy",
    label: "Créquy",
    shortLabel: "Créquy",
    dept: "Pas-de-Calais (62) · Vallée de la Créquoise",
    category: "torcy",
    lat: 50.49472,
    lon: 2.04692,
    zoom: 14,
    period: "XIXe–XXe siècle",
    status: "indexe",
    summary:
      "Commune voisine de Torcy, au cœur de la vallée de la Créquoise. Le paysage de prairies et de cultures qui environne la ferme Alisse est celui des 7 Vallées ; la rivière donne son nom au « Bois de la Chapelle », parcelle cadastrale de la famille.",
    cotes: "AD62, état civil de Créquy (non consulté)"
  },
  {
    id: "fruges",
    label: "Fruges",
    shortLabel: "Fruges",
    dept: "Pas-de-Calais (62) · Chef-lieu de canton",
    category: "torcy",
    lat: 50.51504,
    lon: 2.13493,
    zoom: 13,
    period: "XIXe–XXe siècle",
    status: "indexe",
    summary:
      "Chef-lieu de canton de Torcy, marché agricole et bureau des successions. Les actes notariés et les tables de succession de la famille y sont rattachés avant leur transfert au bureau d'Hesdin en 1942.",
    cotes: "AD62, tables de succession de Fruges (citées par la fiche communale)"
  },
  {
    id: "hesdin",
    label: "Hesdin",
    shortLabel: "Hesdin",
    dept: "Pas-de-Calais (62) · 7 Vallées",
    category: "hesdin",
    lat: 50.37381,
    lon: 2.03898,
    zoom: 13,
    period: "XIXe–XXe siècle",
    status: "officiel",
    summary:
      "Sous-préfecture et centre administratif des 7 Vallées. Les actes d'état civil de Torcy sont aujourd'hui conservés aux Archives départementales à Dainville, mais Hesdin reste le bureau d'enregistrement de référence pour la famille.",
    cotes: "AD62, bureau de l'enregistrement d'Hesdin"
  },
  {
    id: "marconne",
    label: "Marconne",
    shortLabel: "Marconne",
    dept: "Pas-de-Calais (62) · 7 Vallées",
    category: "hesdin",
    lat: 50.36634,
    lon: 2.03026,
    zoom: 14,
    period: "1983",
    status: "officiel",
    summary:
      "Lieu du décès d'Augustin Joseph Robert Alisse, le 28 février 1983, à l'âge de 80 ans (INSEE, fichier des décès). Il était alors maire honoraire de Torcy, après avoir cédé la mairie à son fils Gérard en 1971.",
    cotes: "INSEE, fichier des personnes décédées (matchID) · Geneanet cimetière de Torcy"
  },
  {
    id: "rollancourt",
    label: "Rollancourt",
    shortLabel: "Rollancourt",
    dept: "Pas-de-Calais (62) · 7 Vallées",
    category: "hesdin",
    lat: 50.40765,
    lon: 2.12202,
    zoom: 14,
    period: "XXe–XXIe siècle",
    status: "officiel",
    summary:
      "Siège de la SCEA Alisse (3 rue d'Incourt) et de l'ETA Alisse, exploitations agricoles dirigées par Philippe Alisse (né en 1965) et Charles Alisse (né en 1998). La proximité de Torcy et le patronyme suggèrent une branche collatérale, mais aucun acte ne la rattache encore à la ligne de Norbert.",
    cotes: "RNE / Infogreffe, SCEA Alisse (SIREN 418673059) et ETA Alisse (SIREN 915096341)"
  },
  {
    id: "auchy-les-hesdin",
    label: "Auchy-lès-Hesdin",
    shortLabel: "Auchy-lès-Hesdin",
    dept: "Pas-de-Calais (62) · 7 Vallées",
    category: "hesdin",
    lat: 50.39882,
    lon: 2.10196,
    zoom: 14,
    period: "XXe–XXIe siècle",
    status: "indexe",
    summary:
      "La ferme de Donwetz, à Auchy-lès-Hesdin, figure comme second établissement de la SCEA Alisse. Avec Rollancourt, elle dessine une présence agricole Alisse durable dans les 7 Vallées, en marge de la ligne de Torcy.",
    cotes: "RNE / Infogreffe, SCEA Alisse"
  },
  {
    id: "steenvoorde",
    label: "Steenvoorde",
    shortLabel: "Steenvoorde",
    dept: "Nord (59) · Flandre intérieure",
    category: "flandre",
    lat: 50.81013,
    lon: 2.58164,
    zoom: 14,
    period: "1896–1934",
    status: "acte",
    summary:
      "Berceau de Pierre-Jean Maerten, né le 24 janvier 1934. Les tables décennales 1923-1932 et 1933-1942, lisibles aux AD59, y enregistrent les mariages Maerten de 1928–1929 et plusieurs naissances de la fratrie 1923–1946 marquées du prénom Cornil ou Cornélie. Les recensements de 1936 décrivent les hameaux du Ryveld, du Waten et du Zuid-beke, cadre agricole de la commune.",
    cotes:
      "AD59 3E TD 004131 (tables 1913-1922 et 1923-1932) · AD59 3E 019231 (table 1933-1942) · recensement de 1936 (M474 6/33)"
  },
  {
    id: "terdeghem",
    label: "Terdeghem",
    shortLabel: "Terdeghem",
    dept: "Nord (59) · Flandre intérieure",
    category: "flandre",
    lat: 50.79875,
    lon: 2.54018,
    zoom: 14,
    period: "XIXe–XXe siècle",
    status: "indexe",
    summary:
      "Commune voisine de Steenvoorde où plusieurs Maerten portent le prénom Cornil : Eugène Paul Cornil (1882–1915), Alfred Henri Cornil (1913–1981), André Paul Cornil (1912–1986). Ces occurrences confirment que « Cornil » est un prénom de famille transmis dans la région, sans établir à elles seules la filiation de Pierre-Jean.",
    cotes: "INSEE / Mémoire des hommes (relevés GénéaFrance et Geneachtimi)"
  },
  {
    id: "godewaersvelde",
    label: "Godewaersvelde",
    shortLabel: "Godewaersvelde",
    dept: "Nord (59) · Flandre intérieure",
    category: "flandre",
    lat: 50.79426,
    lon: 2.64291,
    zoom: 14,
    period: "XVIIIe–XXe siècle",
    status: "indexe",
    summary:
      "Haut lieu des Maerten de Flandre : les registres paroissiaux et l'état civil y documentent la famille depuis le XVIIe siècle (Jean Maerten, laboureur, etc.). La branche de Steenvoorde en est probablement issue, mais le chaînon reste à établir sur acte.",
    cotes: "AD59, registres paroissiaux et état civil de Godewaersvelde · fichier Christian Vantours"
  },
  {
    id: "la-bassee",
    label: "La Bassée",
    shortLabel: "La Bassée",
    dept: "Nord (59) · Weppes / Flandre",
    category: "flandre",
    lat: 50.53163,
    lon: 2.80466,
    zoom: 14,
    period: "1934–2017",
    status: "acte",
    summary:
      "Ferme où Pierre-Jean Maerten et Marie-Paule Desmont se sont installés et où Pierre-Jean est décédé le 6 décembre 2017. Leur fille Laurence y a grandi ; Norbert Alisse et Laurence Maerten y sont associés de la SCI Le Wuit (173 chemin Vert), immatriculée en 2021. La presse décrit la ferme reprise par les parents de Victorine Alisse et la maison de Marie-Paule juste à côté.",
    cotes:
      "INSEE (décès 2017) · BODACC / RNE, SCI Le Wuit (SIREN 901984534) · France Culture (2022), Terres et Territoires (2020)"
  },
  {
    id: "nieppe",
    label: "Nieppe",
    shortLabel: "Nieppe",
    dept: "Nord (59) · Métropole lilloise",
    category: "metropole",
    lat: 50.70361,
    lon: 2.84031,
    zoom: 13,
    period: "XXIe siècle",
    status: "presse",
    summary:
      "Commune où Marie-Paule Maerten préside le club de marche « Nieppe je marche ». Les articles de La Voix du Nord la citent comme présidente de TRAAM et bénévole locale, sans publier de données personnelles.",
    cotes: "La Voix du Nord, 2022–2026"
  },
  {
    id: "armentieres",
    label: "Armentières",
    shortLabel: "Armentières",
    dept: "Nord (59) · Métropole lilloise",
    category: "metropole",
    lat: 50.68673,
    lon: 2.88217,
    zoom: 13,
    period: "XXIe siècle",
    status: "presse",
    summary:
      "Siège de TRAAM (Tissage Réseau Armentiérois Accueil Migrants), association présidée par Marie-Paule Maerten, qui aide les demandeurs d'asile et les réfugiés. Le Vivat accueille ses expositions-ventes annuelles.",
    cotes: "La Voix du Nord, 2023–2026"
  },
  {
    id: "lille",
    label: "Lille",
    shortLabel: "Lille",
    dept: "Nord (59) · Métropole",
    category: "metropole",
    lat: 50.63657,
    lon: 3.06353,
    zoom: 12,
    period: "XXe–XXIe siècle",
    status: "officiel",
    summary:
      "Métropole où Norbert Alisse a fait carrière au Crédit Mutuel Nord Europe (Hazebrouck, Armentières, Béthune, Lens) et où la SCI Le Wuit est immatriculée au RCS Lille Métropole. Un annuaire d'anciens élèves de La Malassise (Longuenesse) mentionne un Norbert Alisse, sans date permettant de l'identifier avec certitude.",
    cotes: "RNE / BODACC, SCI Le Wuit · profil public LinkedIn"
  }
]

export const ALISSE_PLACE_BY_ID: ReadonlyMap<string, AlissePlace> = new Map(
  ALISSE_PLACES.map((p) => [p.id, p])
)

export const ALISSE_PERSONS: Readonly<Record<string, AlissePerson>> = {
  "norbert-1968": {
    id: "norbert-1968",
    gen: "Génération 1 · souche Alisse",
    status: "officiel",
    lineage: "alisse",
    name: "Norbert Augustin Joseph Alisse",
    dates: "Janvier 1968",
    rows: [
      {
        k: "Identité publique",
        v: "Né en janvier 1968 ; son état civil complet figure au Registre national des entreprises (fiche de la SCI Le Wuit : <i>Alisse Norbert Augustin Joseph</i>, 1968-01).",
        s: "officiel"
      },
      {
        k: "Parcours professionnel",
        v: "Chargé d'affaires professionnels et entreprises au <b>Crédit Mutuel Nord Europe</b> (2000–2024), après des postes à Hazebrouck, Armentières, Béthune et Lens ; adhérent de <b>CADRAN HDF</b> depuis 2024 (profil public LinkedIn).",
        s: "presse"
      },
      {
        k: "Alliance",
        v: "Époux de <b>Laurence Maerten</b> (nom d'usage Alisse), née en octobre 1968. Tous deux sont associés de la <b>SCI Le Wuit</b>, 173 chemin Vert à La Bassée, immatriculée en 2021 (BODACC n° 20210156).",
        s: "officiel"
      },
      {
        k: "Filiation",
        v: "Fils de <b>Gérard Augustin Joseph Alisse</b> (né en juillet 1934) et de <b>Jacqueline Marie Renée Debomy</b> (née en octobre 1937), cultivateurs et maires de Torcy. La filiation est <b>confirmée par la famille</b> ; l'acte de naissance de 1968 n'a pas encore été consulté.",
        s: "famille"
      }
    ],
    note:
      "Souche privée : seuls le nom et l'année de naissance, déjà publics au BODACC/RNE, sont publiés. Aucune date exacte, adresse personnelle ni descendance vivante n'est exposée.",
    missing:
      "Acte de naissance (1968, mairie de Torcy ou d'Hesdin) pour fixer le lieu et la filiation sur acte ; acte de mariage avec Laurence Maerten.",
    places: [
      {
        placeId: "la-bassee",
        label: "La Bassée",
        detail: "foyer et SCI Le Wuit (2021)"
      },
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "famille paternelle (Gérard & Jacqueline)"
      },
      {
        placeId: "lille",
        label: "Lille",
        detail: "RCS Lille Métropole · CADRAN HDF (Wasquehal)"
      }
    ],
    hasTrajectory: true
  },
  "laurence-1968": {
    id: "laurence-1968",
    gen: "Génération 1 · souche Maerten",
    status: "officiel",
    lineage: "maerten",
    name: "Laurence Maerten (nom d'usage Alisse)",
    dates: "Octobre 1968",
    rows: [
      {
        k: "Identité publique",
        v: "Née en octobre 1968 ; le RNE la mentionne comme <i>Maerten Laurence</i>, nom d'usage Alisse, associée de la SCI Le Wuit (1968-10).",
        s: "officiel"
      },
      {
        k: "Alliance",
        v: "Épouse de <b>Norbert Alisse</b> ; le couple est installé à La Bassée et associé de la SCI Le Wuit (BODACC, 2021).",
        s: "officiel"
      },
      {
        k: "Filiation",
        v: "Fille de <b>Pierre-Jean Maerten</b> (1934–2017), agriculteur à La Bassée, et de <b>Marie-Paule Desmont</b>, agricultrice retraitée. La presse décrit Pierre-Jean et Marie-Paule comme les grands-parents de la photographe Victorine Alisse, et Laurence comme sa mère (France Culture, 2022 ; Terres et Territoires, 2020).",
        s: "famille"
      }
    ],
    note:
      "Le lien Laurence → Pierre-Jean & Marie-Paule est confirmé par la famille et appuyé par les portraits de presse de la ferme de La Bassée ; l'acte de naissance de Laurence n'est pas public.",
    missing:
      "Acte de naissance (1968) et acte de mariage pour confirmer sur acte ; acte de mariage de Pierre-Jean et Marie-Paule.",
    places: [
      {
        placeId: "la-bassee",
        label: "La Bassée",
        detail: "ferme familiale, enfance et foyer"
      },
      {
        placeId: "steenvoorde",
        label: "Steenvoorde",
        detail: "branche paternelle Maerten"
      },
      {
        placeId: "nieppe",
        label: "Nieppe",
        detail: "club de marche de Marie-Paule Desmont"
      }
    ],
    hasTrajectory: true
  },
  "gerard-1934": {
    id: "gerard-1934",
    gen: "Génération 2 · maire de Torcy (1971–2001)",
    status: "officiel",
    lineage: "alisse",
    name: "Gérard Augustin Joseph Alisse",
    dates: "Juillet 1934, Torcy (62)",
    rows: [
      {
        k: "Naissance",
        v: "Né en juillet 1934 à Torcy (Registre national des entreprises, fiche du GFA du Bois de la Chapelle : <i>Gérard Augustin Joseph Alisse</i>, 1934-07).",
        s: "officiel"
      },
      {
        k: "Mairie & ferme",
        v: "Cultivateur à Torcy, <b>maire de Torcy de 1971 à 2001</b> (Wikipasdecalais ; Wikipédia). Il exploite avec son épouse Jacqueline la ferme familiale de la vallée de la Créquoise, comme son père Robert avant lui.",
        s: "officiel"
      },
      {
        k: "Alliance & enfants",
        v: "Marié en 1962 avec <b>Jacqueline Marie Renée Debomy</b> (née en octobre 1937), avec qui il a <b>quatre enfants</b> (Terres et Territoires, 2020 ; Reporterre, 2020). Norbert, né en 1968, est l'un d'eux.",
        s: "presse"
      },
      {
        k: "Transmission",
        v: "Le <b>GFA du Bois de la Chapelle</b> (8 rue Principale, Torcy) est géré par Gérard Alisse et Jacqueline Debomy (Infogreffe / RNE). Leur petit-fils Aymeric Hubo a repris une partie des bâtiments en 2016 pour y installer la microbrasserie du Bois de la Chapelle.",
        s: "officiel"
      }
    ],
    note:
      "Norbert Augustin Joseph Alisse porte les deux prénoms de Gérard (Augustin Joseph) ; la famille confirme qu'il est son fils. L'acte de naissance de Norbert reste à obtenir.",
    missing:
      "Acte de naissance de Norbert (1968) et acte de naissance de Gérard (1934, non communicable en ligne) ; acte de mariage de 1962.",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme, mairie (1971–2001)"
      },
      {
        placeId: "crequy",
        label: "Créquy",
        detail: "vallée de la Créquoise"
      },
      {
        placeId: "rollancourt",
        label: "Rollancourt",
        detail: "bassin agricole Alisse (collatéral)"
      }
    ],
    hasTrajectory: true
  },
  "jacqueline-1937": {
    id: "jacqueline-1937",
    gen: "Génération 2 · épouse de Gérard",
    status: "officiel",
    lineage: "alisse",
    name: "Jacqueline Marie Renée Debomy",
    dates: "Octobre 1937",
    rows: [
      {
        k: "Naissance",
        v: "Née en octobre 1937 (RNE, GFA du Bois de la Chapelle : <i>Jacqueline Marie Renée Debomy</i>, 1937-10).",
        s: "officiel"
      },
      {
        k: "Alliance",
        v: "Épouse de <b>Gérard Alisse</b> depuis 1962 ; le couple a quatre enfants (Terres et Territoires, 2020).",
        s: "presse"
      },
      {
        k: "Ferme",
        v: "Co-gérante du <b>GFA du Bois de la Chapelle</b> avec son époux ; elle participait avec lui à l'exploitation de la ferme de Torcy.",
        s: "officiel"
      }
    ],
    note:
      "Nom de jeune fille conservé dans le RNE : Debomy. Aucune donnée privée supplémentaire n'est publiée.",
    missing: "Acte de naissance (1937) et acte de mariage (1962), non communicables en ligne.",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme et GFA du Bois de la Chapelle"
      }
    ],
    hasTrajectory: false
  },
  "robert-1902": {
    id: "robert-1902",
    gen: "Génération 3 · maire de Torcy (1953–1971)",
    status: "officiel",
    lineage: "alisse",
    name: "Augustin Joseph Robert Alisse",
    dates: "1er mai 1902, Torcy (62) — 28 février 1983, Marconne (62)",
    rows: [
      {
        k: "Naissance & décès",
        v: "Né le 1er mai 1902 à Torcy, décédé le 28 février 1983 à Marconne (INSEE, fichier des décès ; relevé du cimetière de Torcy).",
        s: "officiel"
      },
      {
        k: "Mairie",
        v: "<b>Maire de Torcy de 1953 à 1971</b> (Wikipasdecalais, liste des maires). Il cède la mairie à son fils Gérard en 1971.",
        s: "officiel"
      },
      {
        k: "Alliance",
        v: "Époux de <b>Céline Clémentine Benjamine Leclercq</b> (21 novembre 1906 – 5 janvier 1994), cultivatrice.",
        s: "indexe"
      },
      {
        k: "Fratrie de Gérard",
        v: "Les naissances à Torcy et les décès INSEE dessinent une fratrie nombreuse : <i>Robert Augustin Joseph</i> (1928–2020), <i>Michel Clément Émile</i> (1929–2015), <i>René Clotaire Louis</i> (1931–2017), <i>Marguerite Berthe Louise</i> (1932–2014), <i>Armand Ernest Bruno</i> (1933–2022), <i>Simone Yvonne Marie</i> (1936–2001). Gérard (1934) est le chaînon suivant.",
        s: "indexe"
      }
    ],
    note:
      "La liste des enfants est reconstituée par les naissances à Torcy et les décès INSEE ; elle n'est pas encore confirmée par un acte de fratrie.",
    missing:
      "Acte de naissance 1902 et acte de mariage (AD62, à la réouverture) ; acte de naissance de Gérard (1934, non communicable en ligne).",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "naissance, ferme, mairie (1953–1971)"
      },
      {
        placeId: "marconne",
        label: "Marconne",
        detail: "décès (28 février 1983)"
      },
      {
        placeId: "hesdin",
        label: "Hesdin",
        detail: "bureau d'enregistrement"
      }
    ],
    hasTrajectory: true
  },
  "celine-1906": {
    id: "celine-1906",
    gen: "Génération 3 · épouse de Robert",
    status: "indexe",
    lineage: "alisse",
    name: "Céline Clémentine Benjamine Leclercq",
    dates: "21 novembre 1906 — 5 janvier 1994",
    rows: [
      {
        k: "Naissance & décès",
        v: "Née le 21 novembre 1906 et décédée le 5 janvier 1994 (relevé du cimetière de Torcy, Geneanet).",
        s: "indexe"
      },
      {
        k: "Alliance",
        v: "Épouse d'<b>Augustin Joseph Robert Alisse</b> (1902–1983), maire de Torcy ; le couple habitait la ferme familiale.",
        s: "indexe"
      },
      {
        k: "Profession",
        v: "Cultivatrice, comme son époux (relevé du cimetière de Torcy).",
        s: "indexe"
      }
    ],
    note: "Les dates proviennent d'un relevé collaboratif, non de l'acte original.",
    missing: "Acte de naissance 1906 et acte de mariage (AD62).",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme familiale"
      }
    ],
    hasTrajectory: false
  },
  "augustin-1861": {
    id: "augustin-1861",
    gen: "Génération 4 · cultivateurs du Haut Pays",
    status: "indexe",
    lineage: "alisse",
    name: "Augustin Joseph Grégoire Alisse",
    dates: "13 décembre 1861 — 23 octobre 1936, Torcy (62)",
    rows: [
      {
        k: "Naissance & décès",
        v: "Né le 13 décembre 1861 et décédé le 23 octobre 1936 à Torcy (relevé du cimetière de Torcy, Geneanet).",
        s: "indexe"
      },
      {
        k: "Alliance",
        v: "Époux de <b>Marie Augustine Louisa Carpentier</b> (19 octobre 1867 – 1er octobre 1935), cultivatrice.",
        s: "indexe"
      },
      {
        k: "Profession",
        v: "Cultivateur à Torcy ; il transmet l'exploitation à son fils Robert (1902–1983).",
        s: "indexe"
      }
    ],
    note:
      "La chaîne onomastique <i>Augustin Joseph Grégoire</i> → <i>Augustin Joseph Robert</i> → <i>Gérard Augustin Joseph</i> → <i>Norbert Augustin Joseph</i> est l'un des indices qui relient les générations.",
    missing: "Acte de naissance 1861 et acte de mariage (AD62).",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme familiale"
      }
    ],
    hasTrajectory: false
  },
  "louisa-1867": {
    id: "louisa-1867",
    gen: "Génération 4 · épouse d'Augustin",
    status: "indexe",
    lineage: "alisse",
    name: "Marie Augustine Louisa Carpentier",
    dates: "19 octobre 1867 — 1er octobre 1935",
    rows: [
      {
        k: "Naissance & décès",
        v: "Née le 19 octobre 1867 et décédée le 1er octobre 1935 (relevé du cimetière de Torcy).",
        s: "indexe"
      },
      {
        k: "Alliance",
        v: "Épouse d'<b>Augustin Joseph Grégoire Alisse</b> (1861–1936).",
        s: "indexe"
      },
      {
        k: "Profession",
        v: "Cultivatrice (relevé du cimetière de Torcy).",
        s: "indexe"
      }
    ],
    note: "Les Carpentier sont une famille de Torcy ; deux générations d'Alisse épousent des Carpentier.",
    missing: "Acte de naissance 1867 et acte de mariage (AD62).",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme familiale"
      }
    ],
    hasTrajectory: false
  },
  "pierre-joseph-1830": {
    id: "pierre-joseph-1830",
    gen: "Génération 5 · maire de Torcy (1885–1895)",
    status: "indexe",
    lineage: "alisse",
    name: "Pierre Joseph Grégoire Alisse",
    dates: "16 janvier 1830 — 19 octobre 1895, Torcy (62)",
    rows: [
      {
        k: "Naissance & décès",
        v: "Né le 16 janvier 1830 et décédé le 19 octobre 1895 à Torcy (relevé du cimetière de Torcy, Geneanet).",
        s: "indexe"
      },
      {
        k: "Mairie",
        v: "<b>Maire de Torcy de 1885 à 1895</b>, cultivateur (Wikipasdecalais ; relevé du cimetière).",
        s: "officiel"
      },
      {
        k: "Alliance",
        v: "Époux de <b>Marie Bibianne Carpentier</b> (15 juin 1834 – 8 juin 1897).",
        s: "indexe"
      }
    ],
    note:
      "Le prénom « Grégoire » vient de son grand-père Grégoire François (1788–1853) ; « Pierre Joseph » ouvre la série des maires du XIXe siècle.",
    missing: "Acte de naissance 1830 et acte de mariage (AD62).",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme et mairie (1885–1895)"
      }
    ],
    hasTrajectory: false
  },
  "marie-bibianne-1834": {
    id: "marie-bibianne-1834",
    gen: "Génération 5 · épouse de Pierre Joseph",
    status: "indexe",
    lineage: "alisse",
    name: "Marie Bibianne Carpentier",
    dates: "15 juin 1834 — 8 juin 1897",
    rows: [
      {
        k: "Naissance & décès",
        v: "Née le 15 juin 1834 et décédée le 8 juin 1897 (relevé du cimetière de Torcy).",
        s: "indexe"
      },
      {
        k: "Alliance",
        v: "Épouse de <b>Pierre Joseph Grégoire Alisse</b> (1830–1895), maire de Torcy.",
        s: "indexe"
      },
      {
        k: "Profession",
        v: "Cultivatrice (relevé du cimetière de Torcy).",
        s: "indexe"
      }
    ],
    note: "Les dates sont issues d'un relevé collaboratif, non de l'acte original.",
    missing: "Acte de naissance 1834 et acte de mariage (AD62).",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme familiale"
      }
    ],
    hasTrajectory: false
  },
  "gregoire-1788": {
    id: "gregoire-1788",
    gen: "Génération 6 · souche Alisse documentée",
    status: "indexe",
    lineage: "alisse",
    name: "Grégoire François Alisse",
    dates: "21 novembre 1788 — 3 mars 1853, Torcy (62)",
    rows: [
      {
        k: "Naissance & décès",
        v: "Né le 21 novembre 1788 et décédé le 3 mars 1853 à Torcy (relevé du cimetière de Torcy, Geneanet).",
        s: "indexe"
      },
      {
        k: "Mairie",
        v: "<b>Maire de Torcy de 1848 à 1853</b>, cultivateur (Wikipasdecalais, liste des maires).",
        s: "officiel"
      },
      {
        k: "Alliance",
        v: "Époux de <b>Marie Bibianne Carpentier</b> (29 mai 1788 – 6 février 1819), morte à 30 ans. Le relevé du cimetière les présente comme un couple, mais elle ne peut pas être la mère de Pierre Joseph, né en 1830.",
        s: "indexe"
      },
      {
        k: "Second lit",
        v: "Pierre Joseph Grégoire (1830–1895) naît <b>onze ans après la mort de Marie Bibianne</b> : il est donc issu d'un second mariage de Grégoire François, dont l'épouse reste à identifier. Le prénom « Grégoire » transmis à Pierre Joseph confirme le lien paternel, mais la mère est inconnue.",
        s: "hypothese"
      }
    ],
    note:
      "Plus haut Alisse de Torcy actuellement documenté. La filiation avec Pierre Joseph Grégoire (1830–1895) est cohérente avec les dates, le lieu et le prénom, mais l'acte de naissance de 1830 n'a pas encore été lu et la seconde épouse de Grégoire reste à trouver.",
    missing:
      "Acte de naissance 1788, actes de mariage (1788 et second lit) à Torcy (AD62, 5 MIR / 3 E) ; acte de naissance de Pierre Joseph (1830), qui nommera sa mère.",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme et mairie (1848–1853)"
      }
    ],
    hasTrajectory: false
  },
  "marie-bibianne-1788": {
    id: "marie-bibianne-1788",
    gen: "Génération 6 · épouse de Grégoire",
    status: "indexe",
    lineage: "alisse",
    name: "Marie Bibianne Carpentier",
    dates: "29 mai 1788 — 6 février 1819",
    rows: [
      {
        k: "Naissance & décès",
        v: "Née le 29 mai 1788 et décédée le 6 février 1819 (relevé du cimetière de Torcy).",
        s: "indexe"
      },
      {
        k: "Alliance",
        v: "Épouse de <b>Grégoire François Alisse</b> (1788–1853), maire de Torcy.",
        s: "indexe"
      }
    ],
    note:
      "Elle meurt en 1819, onze ans avant la naissance de Pierre Joseph (1830) : elle n'est pas sa mère. Le relevé du cimetière la rattache à Grégoire François, mais la filiation de Pierre Joseph passe par une seconde épouse à identifier.",
    missing:
      "Acte de naissance 1788 et acte de mariage de 1788 (AD62) ; acte du second mariage de Grégoire François.",
    places: [
      {
        placeId: "torcy",
        label: "Torcy",
        detail: "ferme familiale"
      }
    ],
    hasTrajectory: false
  },
  "pierre-jean-1934": {
    id: "pierre-jean-1934",
    gen: "Génération 2 · la ferme Maerten",
    status: "acte",
    lineage: "maerten",
    name: "Pierre Jean Paul René Cornil Maerten",
    dates: "24 janvier 1934, Steenvoorde (59) — 6 décembre 2017, La Bassée (59)",
    rows: [
      {
        k: "Naissance",
        v: "Né le <b>24 janvier 1934 à Steenvoorde</b> ; inscrit à la table décennale 1933-1942 sous la forme <i>Maerten Pierre Jean Paul René Cornil</i> (AD59, <code>3E 019231</code>, vue 12). L'acte de naissance lui-même n'est pas encore communicable en ligne (100 ans).",
        s: "acte"
      },
      {
        k: "Décès",
        v: "Décédé le <b>6 décembre 2017 à La Bassée</b>, à 83 ans (INSEE, fichier des décès).",
        s: "officiel"
      },
      {
        k: "Ferme",
        v: "Agriculteur à La Bassée, « originaire des Flandres » selon le portrait de sa petite-fille Victorine Alisse. Il cède l'exploitation en <b>1999</b> (portfolio de Victorine) ou <b>2009</b> (France Culture) : les deux dates circulent, la première est la plus précise.",
        s: "presse"
      },
      {
        k: "Alliance",
        v: "Époux de <b>Marie-Paule Desmont</b>, agricultrice retraitée, présidente de l'association TRAAM à Armentières (La Voix du Nord, 2023–2026).",
        s: "famille"
      }
    ],
    note:
      "Le prénom « Cornil » transmis à Pierre-Jean et à plusieurs de ses frères et sœurs (Bernard André Cornil, Joseph Albert Cornil, Michel Albert Cornil, Simone Yvonne Cornélie, Renée Laure Cornélie) indique une ascendance maternelle Cornil, sans identifier le couple parental.",
    missing:
      "Acte de naissance 1934 à la mairie de Steenvoorde (il nommera les parents) ; acte de mariage avec Marie-Paule Desmont.",
    places: [
      {
        placeId: "steenvoorde",
        label: "Steenvoorde",
        detail: "naissance (24 janvier 1934)"
      },
      {
        placeId: "la-bassee",
        label: "La Bassée",
        detail: "ferme et décès (6 décembre 2017)"
      },
      {
        placeId: "terdeghem",
        label: "Terdeghem",
        detail: "Maerten « Cornil » de la même région"
      }
    ],
    hasTrajectory: true
  },
  "marie-paule-desmont": {
    id: "marie-paule-desmont",
    gen: "Génération 2 · épouse de Pierre-Jean",
    status: "famille",
    lineage: "maerten",
    name: "Marie-Paule Desmont (nom d'usage Maerten)",
    dates: "Dates non publiées",
    rows: [
      {
        k: "Nom",
        v: "Nom de jeune fille <b>Desmont</b>, confirmé par la famille ; nom d'usage <b>Maerten</b> après son mariage avec Pierre-Jean.",
        s: "famille"
      },
      {
        k: "Ferme",
        v: "Agricultrice retraitée à La Bassée, aux côtés de Pierre-Jean Maerten ; le couple cède l'exploitation en 1999/2009 et leur fille Laurence reprend la maison.",
        s: "presse"
      },
      {
        k: "Engagement",
        v: "Présidente de <b>TRAAM</b> (Tissage Réseau Armentiérois Accueil Migrants), association d'aide aux demandeurs d'asile, et présidente du club « Nieppe je marche » (La Voix du Nord, 2022–2026).",
        s: "presse"
      },
      {
        k: "Famille",
        v: "Grand-mère de la photographe Victorine Alisse, citée dans les portraits de la ferme de La Bassée (France Culture, 2022 ; Ouest-France, 2022).",
        s: "presse"
      }
    ],
    note:
      "Par respect de la vie privée, aucune date de naissance, adresse ou descendance vivante n'est publiée. Le patronyme Desmont est attesté dans la région de La Bassée et d'Illies, sans lien de filiation établi.",
    missing:
      "Acte de mariage avec Pierre-Jean Maerten ; acte de naissance pour identifier ses parents.",
    places: [
      {
        placeId: "la-bassee",
        label: "La Bassée",
        detail: "ferme familiale"
      },
      {
        placeId: "nieppe",
        label: "Nieppe",
        detail: "club de marche et vie locale"
      },
      {
        placeId: "armentieres",
        label: "Armentières",
        detail: "présidence de TRAAM"
      }
    ],
    hasTrajectory: true
  },
  "maerten-parents": {
    id: "maerten-parents",
    gen: "Génération 3 · parents de Pierre-Jean (à identifier)",
    status: "hypothese",
    lineage: "maerten",
    name: "Maerten × Cornil",
    dates: "Fin du XIXe siècle — première moitié du XXe siècle",
    rows: [
      {
        k: "Indice onomastique",
        v: "Pierre-Jean (1934) et plusieurs enfants Maerten de Steenvoorde portent <b>Cornil</b> ou <b>Cornélie</b> en troisième ou quatrième prénom : Simone Yvonne Cornélie (1923), Joseph Louis Cornil (1925), Joseph Albert Cornil (1935), Bernard André Cornil (1936), Josiane Maria Zélia (1938), Michel Albert Cornil (1941), Renée Laure Cornélie (1946). C'est la signature d'une ascendance maternelle Cornil.",
        s: "acte"
      },
      {
        k: "Candidats mariages",
        v: "La table décennale 1923-1932 de Steenvoorde enregistre deux mariages Maerten : <i>René Daniel Célestin Maerten × Marthe Hélène Jeanne Vanderlyncten</i> (13 octobre 1928) et <i>Victor Benoît Cornil Maerten × Simonne Marie Cornélie Maerten</i> (30 décembre 1929). Aucun des deux ne porte le nom Cornil chez l'épouse ; le couple parental peut avoir été marié avant 1923 ou dans une commune voisine.",
        s: "indexe"
      },
      {
        k: "Fratrie probable",
        v: "Les naissances Maerten de Steenvoorde 1923–1946 (Simone 1923, Joseph Louis 1925, Pierre-Jean 1934, Joseph Albert 1935, Bernard 1936, Josiane 1938, Michel 1941, Renée 1946) pourraient relever d'une même fratrie ou de deux générations successives ; l'acte de naissance de Pierre-Jean est nécessaire pour trancher.",
        s: "hypothese"
      }
    ],
    note:
      "Hypothèse de travail, pas une filiation établie. Le nom « Cornil » est fréquent dans la Flandre ; il peut venir d'une grand-mère plutôt que de la mère.",
    missing:
      "Acte de naissance de Pierre-Jean (1934, mairie de Steenvoorde) ; acte de mariage des parents ; recensement de 1936 (non conservé en ligne pour La Bassée).",
    places: [
      {
        placeId: "steenvoorde",
        label: "Steenvoorde",
        detail: "naissances et mariages Maerten"
      },
      {
        placeId: "terdeghem",
        label: "Terdeghem",
        detail: "Maerten « Cornil » voisins"
      },
      {
        placeId: "godewaersvelde",
        label: "Godewaersvelde",
        detail: "souche ancienne des Maerten"
      }
    ],
    hasTrajectory: false
  }
}

export const getAlissePersonsByPlace = (
  placeId: string
): ReadonlyArray<AlissePerson> =>
  Object.values(ALISSE_PERSONS).filter((p) =>
    p.places.some((pl) => pl.placeId === placeId)
  )

export const ALISSE_GEN_LABELS: ReadonlyArray<{
  readonly label: string
  readonly y: number
}> = [
  { label: "G6", y: 58 },
  { label: "G5", y: 178 },
  { label: "G4", y: 298 },
  { label: "G3", y: 418 },
  { label: "G2", y: 538 },
  { label: "G1", y: 668 }
]

export const ALISSE_TREE_NODES: ReadonlyArray<TreeNodeGeom> = [
  {
    id: "gregoire-1788",
    ariaLabel:
      "Grégoire François Alisse (1788–1853) × Marie Bibianne Carpentier (1788–1819), maire de Torcy, G6 ; Pierre Joseph est issu d'un second lit",
    boxClass: "box-idx",
    x: 56,
    y: 24,
    width: 400,
    height: 64,
    dotClass: "dot-indexe",
    dotCx: 446,
    dotCy: 34,
    texts: [
      {
        cls: "name-sub",
        x: 256,
        y: 48,
        text: "Grégoire François Alisse × M.-B. Carpentier (1788)"
      },
      {
        cls: "meta",
        x: 256,
        y: 68,
        text: "1788–1853 · maire 1848–1853 · 2ᵉ lit"
      }
    ]
  },
  {
    id: "pierre-joseph-1830",
    ariaLabel:
      "Pierre Joseph Grégoire Alisse (1830–1895) × Marie Bibianne Carpentier (1834–1897), maire de Torcy, G5",
    boxClass: "box-idx",
    x: 56,
    y: 144,
    width: 400,
    height: 64,
    dotClass: "dot-indexe",
    dotCx: 446,
    dotCy: 154,
    texts: [
      {
        cls: "name-sub",
        x: 256,
        y: 168,
        text: "Pierre Joseph Grégoire Alisse × M.-B. Carpentier (1834)"
      },
      {
        cls: "meta",
        x: 256,
        y: 188,
        text: "1830–1895 · maire de Torcy 1885–1895"
      }
    ]
  },
  {
    id: "augustin-1861",
    ariaLabel:
      "Augustin Joseph Grégoire Alisse (1861–1936) × Marie Augustine Louisa Carpentier, cultivateur, G4",
    boxClass: "box-idx",
    x: 56,
    y: 264,
    width: 420,
    height: 64,
    dotClass: "dot-indexe",
    dotCx: 466,
    dotCy: 274,
    texts: [
      {
        cls: "name-sub",
        x: 266,
        y: 288,
        text: "Augustin Joseph Grégoire Alisse × M.-A. Louisa Carpentier"
      },
      {
        cls: "meta",
        x: 266,
        y: 308,
        text: "1861–1936 · cultivateur à Torcy"
      }
    ]
  },
  {
    id: "robert-1902",
    ariaLabel:
      "Augustin Joseph Robert Alisse (1902–1983) × Céline Leclercq, maire de Torcy, G3",
    boxClass: "box",
    x: 56,
    y: 384,
    width: 400,
    height: 64,
    dotClass: "dot-acte",
    dotCx: 446,
    dotCy: 394,
    texts: [
      {
        cls: "name-sub",
        x: 256,
        y: 408,
        text: "Augustin Joseph Robert Alisse × Céline Leclercq"
      },
      {
        cls: "meta",
        x: 256,
        y: 428,
        text: "1902–1983 · maire de Torcy 1953–1971"
      }
    ]
  },
  {
    id: "gerard-1934",
    ariaLabel:
      "Gérard Augustin Joseph Alisse (1934) × Jacqueline Debomy, maire de Torcy, G2",
    boxClass: "box-idx",
    x: 56,
    y: 504,
    width: 360,
    height: 64,
    dotClass: "dot-famille",
    dotCx: 406,
    dotCy: 514,
    texts: [
      {
        cls: "name-sub",
        x: 236,
        y: 528,
        text: "Gérard Alisse × Jacqueline Debomy"
      },
      {
        cls: "meta",
        x: 236,
        y: 548,
        text: "1934 / 1937 · maire de Torcy 1971–2001"
      }
    ]
  },
  {
    id: "norbert-1968",
    ariaLabel:
      "Norbert Augustin Joseph Alisse (né en 1968), banquier, souche Alisse, G1",
    boxClass: "box",
    x: 86,
    y: 624,
    width: 300,
    height: 72,
    dotClass: "dot-acte",
    dotCx: 376,
    dotCy: 636,
    texts: [
      { cls: "name-sub", x: 236, y: 652, text: "Norbert Alisse" },
      {
        cls: "meta",
        x: 236,
        y: 674,
        text: "né en 1968 · banquier · souche publique"
      }
    ]
  },
  {
    id: "maerten-parents",
    ariaLabel:
      "Parents Maerten × Cornil de Pierre-Jean, à identifier, G3",
    boxClass: "box-unk",
    x: 720,
    y: 384,
    width: 400,
    height: 64,
    dotClass: "dot-unk",
    dotCx: 1110,
    dotCy: 394,
    texts: [
      { cls: "name-sub", x: 920, y: 408, text: "Maerten × Cornil" },
      {
        cls: "meta",
        x: 920,
        y: 428,
        text: "parents de Pierre-Jean · à identifier"
      }
    ]
  },
  {
    id: "pierre-jean-1934",
    ariaLabel:
      "Pierre-Jean Maerten (1934–2017) × Marie-Paule Desmont, agriculteur à La Bassée, G2",
    boxClass: "box-maerten",
    x: 720,
    y: 504,
    width: 360,
    height: 64,
    dotClass: "dot-maerten",
    dotCx: 1070,
    dotCy: 514,
    texts: [
      {
        cls: "name-sub",
        x: 900,
        y: 528,
        text: "Pierre-Jean Maerten × Marie-Paule Desmont"
      },
      {
        cls: "meta",
        x: 900,
        y: 548,
        text: "1934–2017 · agriculteur à La Bassée"
      }
    ]
  },
  {
    id: "laurence-1968",
    ariaLabel:
      "Laurence Maerten (née en 1968), nom d'usage Alisse, souche Maerten, G1",
    boxClass: "box-maerten",
    x: 734,
    y: 624,
    width: 300,
    height: 72,
    dotClass: "dot-maerten",
    dotCx: 1024,
    dotCy: 636,
    texts: [
      { cls: "name-sub", x: 884, y: 652, text: "Laurence Maerten" },
      {
        cls: "meta",
        x: 884,
        y: 674,
        text: "née en 1968 · nom d'usage Alisse"
      }
    ]
  }
]

export const ALISSE_TREE_PATHS: ReadonlyArray<{
  readonly cls: string
  readonly d: string
}> = [
  // Ligne Alisse, de Grégoire François à Gérard
  { cls: "link-hyp", d: "M256 88 V144" },
  { cls: "link-idx", d: "M256 208 V264" },
  { cls: "link-idx", d: "M266 328 V360 H256 V384" },
  { cls: "link-famille", d: "M256 448 V480 H236 V504" },
  { cls: "link-famille", d: "M236 568 V624" },
  // Branche Maerten, des parents inconnus à Laurence
  { cls: "link-d", d: "M920 448 V480 H900 V504" },
  { cls: "link-famille", d: "M900 568 V600 H884 V624" },
  // Union Norbert × Laurence
  { cls: "link-union", d: "M386 660 H734" }
]

export const ALISSE_UNION_TAGS: ReadonlyArray<{
  readonly x: number
  readonly y: number
  readonly label?: string
}> = [{ x: 560, y: 666, label: "×" }]

export const ALISSE_DOCS: ReadonlyArray<DocEntry> = [
  {
    idx: 0,
    src: "assets/alisse-td-1934-maerten.jpg",
    thumb: "assets/alisse-td-1934-maerten.jpg",
    groupe: "riviere",
    titreCourt: "Naissance de Pierre-Jean Maerten (24 janvier 1934)",
    alt:
      "Table décennale de Steenvoorde 1933-1942, page 12 : naissances Maerten, dont Pierre Jean Paul René Cornil, 24 janvier 1934",
    cote: "AD59 3E 019231 · vue 12",
    legende:
      "<b>Table décennale de Steenvoorde, 1933-1942</b> : la ligne <i>Maerten Pierre Jean Paul René Cornil — 24 janvier 1934</i> est la première preuve écrite de la naissance de Pierre-Jean. Les lignes voisines — <i>Bernard André Cornil (20 juin 1936)</i>, <i>Joseph Albert Cornil (8 mai 1935)</i>, <i>Josiane Maria Zélia (1er novembre 1938)</i>, <i>Michel Albert Cornil (9 novembre 1941)</i> — montrent la récurrence du prénom <b>Cornil</b> dans la fratrie.",
    lien: "https://archivesdepartementales.lenord.fr/ark:/33518/qmv7z15rx2ld",
    note:
      "L'acte de naissance lui-même n'est pas encore communicable en ligne (100 ans). La table décennale donne le nom complet et la date ; la mairie de Steenvoorde peut délivrer l'acte aux ayants droit."
  },
  {
    idx: 1,
    src: "assets/alisse-td-1928-maerten.jpg",
    thumb: "assets/alisse-td-1928-maerten.jpg",
    groupe: "riviere",
    titreCourt: "Mariages Maerten à Steenvoorde (1928–1929)",
    alt:
      "Table décennale des mariages de Steenvoorde 1923-1932 : Maerten René Daniel Célestin × Vanderlyncten Marthe Hélène Jeanne, 13 octobre 1928 ; Maerten Victor Benoît × Maerten Simonne Marie, 30 décembre 1929",
    cote: "AD59 3E TD 004131 · vue 29",
    legende:
      "<b>Table décennale des mariages de Steenvoorde, 1923-1932</b> : deux mariages Maerten sont enregistrés — <i>René Daniel Célestin Maerten × Marthe Hélène Jeanne Vanderlyncten</i> le <b>13 octobre 1928</b>, et <i>Victor Benoît Cornil Maerten × Simonne Marie Cornélie Maerten</i> le <b>30 décembre 1929</b>. Ce sont les deux candidats à la génération des parents de Pierre-Jean, mais aucun ne porte une épouse <b>Cornil</b> : le couple parental a probablement été marié avant 1923 ou dans une commune voisine.",
    lien: "https://archivesdepartementales.lenord.fr/ark:/33518/qs7lwh9j3zfb",
    note:
      "La table ne remplace pas l'acte de mariage : elle donne les noms et la date, pas les parents des époux. L'acte de naissance de Pierre-Jean (1934) reste la pièce décisive."
  }
]

export const ALISSE_ONLINE_SOURCES: ReadonlyArray<AlisseOnlineSource> = [
  {
    label: "Relevé du cimetière de Torcy",
    cote: "Geneanet · #3804354",
    desc:
      "Les six Alisse de Torcy : Grégoire François (1788–1853), Pierre Joseph Grégoire (1830–1895), Augustin Joseph Grégoire (1861–1936), Augustin Joseph Robert (1902–1983), Céline Leclercq (1906–1994) et les maires du village.",
    href: "https://www.geneanet.org/cimetieres/view/3804354/persons/"
  },
  {
    label: "Wikipasdecalais — Torcy",
    cote: "Liste des maires",
    desc:
      "Grégoire François Alisse (1848–1853), Pierre Joseph (1885–1895), Robert (1953–1971), Gérard (1971–2001), puis Patrick Cornu.",
    href: "https://www.wikipasdecalais.fr/index.php?title=Torcy"
  },
  {
    label: "Wikipédia — Torcy (Pas-de-Calais)",
    cote: "Liste des maires",
    desc:
      "La commune de la vallée de la Créquoise, sa baronnie, ses 171 habitants et la succession des maires Alisse.",
    href: "https://fr.wikipedia.org/wiki/Torcy_(Pas-de-Calais)"
  },
  {
    label: "GénéaFrance — ALISSE",
    cote: "INSEE · fichier des décès",
    desc:
      "Les Alisse nés à Torcy : Augustin Joseph Robert (1902–1983), Robert (1928–2020), Michel (1929–2015), René (1931–2017), Armand (1933–2022), Simone (1936–2001).",
    href: "https://www.geneafrance.com/?n=ALISSE"
  },
  {
    label: "GénéaFrance — MAERTEN",
    cote: "INSEE · Mémoire des hommes",
    desc:
      "Pierre Jean Paul René Maerten (1934 Steenvoorde – 2017 La Bassée) et les Maerten « Cornil » de Steenvoorde, Terdeghem et Quaëdypre.",
    href: "https://www.geneafrance.com/?n=MAERTEN"
  },
  {
    label: "AD59 — Table décennale Steenvoorde 1933-1942",
    cote: "3E 019231",
    desc:
      "Naissance de Pierre-Jean Maerten, 24 janvier 1934 (vue 12) ; naissances de la fratrie 1935–1941.",
    href: "https://archivesdepartementales.lenord.fr/ark:/33518/qmv7z15rx2ld"
  },
  {
    label: "AD59 — Table décennale Steenvoorde 1923-1932",
    cote: "3E TD 004131",
    desc:
      "Mariages Maerten de 1928 et 1929 (vue 29) ; naissances de Simone, Joseph et de la génération précédente.",
    href: "https://archivesdepartementales.lenord.fr/ark:/33518/qs7lwh9j3zfb"
  },
  {
    label: "AD62 — État civil (portail en maintenance)",
    cote: "5 MIR / 3 E Torcy",
    desc:
      "Les registres de Torcy (1788–1942) sont conservés, mais le visualiseur est fermé depuis octobre 2026. Les cotes restent demandables en salle de lecture à Dainville.",
    href: "https://www.archivespasdecalais.fr/etat-civil"
  },
  {
    label: "Terres et Territoires — la ferme de Torcy",
    cote: "Presse · 22 septembre 2020",
    desc:
      "Gérard et Jacqueline Alisse, la ferme de la vallée de la Créquoise, leur petit-fils Aymeric Hubo et la microbrasserie du Bois de la Chapelle.",
    href:
      "https://terres-et-territoires.com/les-rencontres/revenir-sur-la-ferme-de-son-grand-pere"
  },
  {
    label: "France Culture — Victorine Alisse",
    cote: "Presse · 10 juin 2022",
    desc:
      "La ferme de La Bassée, Pierre-Jean et Marie-Paule Maerten, la cession des terres et le travail de mémoire de leur petite-fille.",
    href:
      "https://www.radiofrance.fr/franceculture/podcasts/comme-personne/victorine-alisse-capturer-le-visage-du-monde-agricole-6203239"
  },
  {
    label: "La Voix du Nord — Marie-Paule Maerten",
    cote: "Presse · 2023–2026",
    desc:
      "La présidence de TRAAM, l'accueil des demandeurs d'asile à Armentières et le club « Nieppe je marche ».",
    href:
      "https://www.lavoixdunord.fr/1585551/article/2025-05-14/l-association-d-aide-aux-refugies-traam-prend-ses-quartiers-artistiques-au-vivat"
  },
  {
    label: "Annuaire des entreprises — SCI Le Wuit",
    cote: "SIREN 901984534",
    desc:
      "Norbert Augustin Joseph Alisse (1968-01) et Laurence Maerten (1968-10), associés à La Bassée ; immatriculation 2021.",
    href: "https://annuaire-entreprises.data.gouv.fr/entreprise/901984534"
  },
  {
    label: "Infogreffe — GFA du Bois de la Chapelle",
    cote: "SIREN 429446735",
    desc:
      "Gérard Alisse et Jacqueline Debomy, gérants du groupement foncier agricole de Torcy (8 rue Principale).",
    href:
      "https://www.infogreffe.fr/entreprise/4a24abc2-2739-48f8-8e70-514f7206aeed"
  },
  {
    label: "Torcy — Mariages 1737-1792 (relevé PDF)",
    cote: "Ancêtres d'Artois · 5MIR_257/3",
    desc:
      "Pierre Jacques Alisse × Marie Anne Macquet (13 octobre 1738 ou 1778), et les filles Alisse mariées à Torcy : Marie Rose (1774), Marie Anne (1776), Marie Madeleine (1778).",
    href:
      "http://ancetresdartois.com/listes/torcy_files/torcy_mariages_1737_1792.pdf"
  },
  {
    label: "Généalogie 62 — mariages de Torcy (1660-1882)",
    cote: "N° 47, p. 281 · Ch. Alisse & G. Bastien",
    desc:
      "Index des mariages de Torcy publié par l'Association généalogique du Pas-de-Calais ; la table couvre 1660-1882 et permettra de relier les générations Alisse.",
    href:
      "https://www.genealogiepasdecalais.fr/nos-releves/index-mariages/21-inventaire-mariages-genealogie-62"
  },
  {
    label: "CEGP7V — bulletin 81, « Alisse – Leclercq »",
    cote: "Bulletin n° 81, p. 8",
    desc:
      "Généalogie ascendante Alisse–Leclercq publiée par le Centre d'études généalogiques du Pays des 7 Vallées ; disponible auprès de l'association.",
    href: "http://asso.cegp7v.free.fr/bulletins-categories.html"
  }
]

export const ALISSE_DOSSIERS: ReadonlyArray<AlisseDossierCard> = [
  {
    id: "quatre-maires",
    title: "Quatre maires Alisse à Torcy (1848–2001)",
    period: "1848–2001",
    badgeStatus: "indexe",
    badgeLabel: "Indexé / sources officielles",
    accent: "green",
    paragraphs: [
      "Torcy, 171 habitants, une église Saint-Éloi et la vallée de la Créquoise. Sur cent cinquante ans, la famille Alisse y occupe presque sans interruption la mairie : Grégoire François de 1848 à 1853, Pierre Joseph Grégoire de 1885 à 1895, Augustin Joseph Robert de 1953 à 1971, Gérard de 1971 à 2001. Tous cultivateurs, tous issus de la même ferme.",
      "Les listes de Wikipasdecalais et de Wikipédia donnent les maires du XXe siècle (Robert, Gérard) ; le relevé du cimetière de Torcy, contribué par des généalogistes, documente les dates, les conjoints, les professions et les mandats de Grégoire François (1848–1853) et de Pierre Joseph (1885–1895). La ferme est aujourd'hui portée par le GFA du Bois de la Chapelle, dont Gérard Alisse et Jacqueline Debomy sont les gérants. Leur petit-fils Aymeric Hubo y a installé en 2016 une microbrasserie, la Bois de la Chapelle, qui prolonge la transmission familiale sous une autre forme."
    ],
    bullets: [
      "Grégoire François (1788–1853) : maire 1848–1853, cultivateur.",
      "Pierre Joseph Grégoire (1830–1895) : maire 1885–1895, cultivateur.",
      "Augustin Joseph Robert (1902–1983) : maire 1953–1971, cultivateur.",
      "Gérard (né en 1934) : maire 1971–2001, cultivateur, GFA du Bois de la Chapelle."
    ],
    caution:
      "Les actes de Torcy (AD62) n'ont pas encore été lus : le portail est fermé depuis octobre 2026. Les dates proviennent du relevé collaboratif du cimetière et des fichiers INSEE, pas des actes originaux. La mère de Pierre Joseph (1830) n'est pas Marie Bibianne Carpentier (1788–1819), morte onze ans plus tôt : un second mariage de Grégoire François reste à documenter."
  },
  {
    id: "ferme-bois-chapelle",
    title: "La ferme du Bois de la Chapelle et la vallée de la Créquoise",
    period: "XXe–XXIe siècle",
    badgeStatus: "presse",
    badgeLabel: "Presse",
    accent: "green",
    paragraphs: [
      "Gérard et Jacqueline Alisse se marient en 1962 et s'installent comme agriculteurs à Torcy. Ils exploitent une trentaine d'hectares dans la vallée de la Créquoise, entre prairies et cultures. Gérard est « l'unique garçon de la fratrie » ; son père Robert avait déjà repris la ferme familiale, comme le rappelle le portrait publié par Reporterre en 2020.",
      "Aucun de leurs quatre enfants ne souhaite reprendre l'exploitation. En 2016, leur petit-fils Aymeric Hubo, ingénieur reconverti, s'installe dans l'ancienne bergerie de 1900 et lance la brasserie du Bois de la Chapelle, du nom d'une parcelle cadastrale. La ferme change de fonction sans quitter la famille : les bâtiments, les terres et le nom subsistent."
    ],
    bullets: [
      "Mariage Gérard Alisse × Jacqueline Debomy en 1962 ; quatre enfants.",
      "Ferme d'environ 30 hectares ; élevage de charolaises-salers repris par Aymeric Hubo.",
      "GFA du Bois de la Chapelle (Torcy, 8 rue Principale), gérants Gérard Alisse et Jacqueline Debomy.",
      "Microbrasserie du Bois de la Chapelle installée en 2016 par Aymeric Hubo."
    ],
    caution:
      "Les articles de presse décrivent la ferme et la famille ; ils ne remplacent pas les actes notariés. Le nombre exact d'hectares et la date de reprise varient selon les portraits."
  },
  {
    id: "maerten-flandre",
    title: "Les Maerten, de Steenvoorde à La Bassée",
    period: "1896–2017",
    badgeStatus: "acte",
    badgeLabel: "Acte lu",
    accent: "gold",
    paragraphs: [
      "Pierre-Jean Maerten naît le 24 janvier 1934 à Steenvoorde, dans la Flandre intérieure. Sa table décennale porte un nom complet qui dit déjà beaucoup : <i>Pierre Jean Paul René Cornil Maerten</i>. Le prénom Cornil revient chez ses frères et sœurs — Bernard André Cornil (1936), Joseph Albert Cornil (1935), Michel Albert Cornil (1941), Simone Yvonne Cornélie (1923), Renée Laure Cornélie (1946) — comme un fil tendu vers une grand-mère ou une arrière-grand-mère Cornil.",
      "Il devient agriculteur à La Bassée et épouse Marie-Paule Desmont. Le couple exploite la ferme familiale, que Pierre-Jean cède à des voisins faute de repreneur — en 1999 selon le portfolio de sa petite-fille, en 2009 selon France Culture. Il décède le 6 décembre 2017 à La Bassée, à 83 ans. Sa fille Laurence épouse Norbert Alisse ; la SCI Le Wuit, créée en 2021, réunit les deux époux au 173 chemin Vert."
    ],
    bullets: [
      "Pierre-Jean Maerten : né le 24 janvier 1934 à Steenvoorde, mort le 6 décembre 2017 à La Bassée.",
      "Nom complet à la table décennale : Pierre Jean Paul René Cornil Maerten.",
      "Épouse : Marie-Paule Desmont, agricultrice retraitée, présidente de TRAAM.",
      "Fille : Laurence Maerten, nom d'usage Alisse, née en octobre 1968."
    ],
    caution:
      "Les parents de Pierre-Jean ne sont pas encore identifiés. Les deux mariages Maerten de 1928–1929 enregistrés à Steenvoorde ne comportent pas d'épouse Cornil ; l'acte de naissance de 1934 est la pièce décisive."
  },
  {
    id: "nom-alisse",
    title: "Le nom Alisse : d'Adalhaid à la vallée de la Créquoise",
    period: "1569–2021",
    badgeStatus: "indexe",
    badgeLabel: "Indexé",
    accent: "teal",
    paragraphs: [
      "Le nom Alisse est une forme tardive de l'ancien français <i>Alis</i>, <i>Aalis</i>, lui-même issu du germanique <i>Adalhaid</i> (adal, noble ; haid, lande, bruyère) — le même radical que le prénom Adélaïde. Le prénom Alisse est attesté dans le Pas-de-Calais dès 1569, selon le <i>Répertoire des noms de personnes artésiennes</i> cité par le généalogiste Christophe Alisse.",
      "Cette étymologie ne prouve pas une souche unique : le nom est porté dans plusieurs régions, et les Alisse de Torcy ne sont documentés qu'à partir de Grégoire François (1788–1853). Elle éclaire en revanche la continuité onomastique de la famille : Grégoire, Augustin, Joseph, Robert, Gérard, Norbert — les prénoms se transmettent comme les terres."
    ],
    caution:
      "L'étymologie d'un patronyme n'est pas une filiation. Le nom Alisse est aussi porté en Bretagne et dans d'autres régions ; la parenté entre les différentes souches n'est pas établie."
  },
  {
    id: "archives-et-limites",
    title: "Ce que les archives disent — et ce qu'elles taisent",
    period: "Méthode",
    badgeStatus: "hypothese",
    badgeLabel: "Hypothèse / méthode",
    accent: "gold",
    paragraphs: [
      "Deux portails archivistiques encadrent cette enquête. Les Archives du Nord (AD59) sont accessibles : les tables décennales de Steenvoorde 1923-1932 et 1933-1942 ont livré la naissance de Pierre-Jean et les mariages Maerten de 1928–1929. Les Archives du Pas-de-Calais (AD62) sont, elles, fermées depuis octobre 2026 pour maintenance de sécurité : les registres de Torcy ne peuvent pas encore être feuilletés en ligne.",
      "La règle des 100 ans protège par ailleurs les naissances récentes : les actes de Gérard (1934), de Norbert (1968) et de Laurence (1968) ne sont pas en ligne. La filiation Gérard → Norbert est donc confirmée par la famille, mais non encore vérifiée sur acte ; les parents de Pierre-Jean restent à identifier. Le site distingue ces trois niveaux — acte lu, source officielle/indexée, transmission familiale — plutôt que de les confondre."
    ],
    bullets: [
      "AD59 : tables décennales et recensements consultables ; actes de naissance de moins de 100 ans exclus.",
      "AD62 : visualiseur fermé depuis octobre 2026 ; cotes de Torcy à demander en salle de lecture.",
      "Filiation Gérard → Norbert : confirmée par la famille, acte à obtenir.",
      "Parents de Pierre-Jean : hypothèse Cornil, acte de naissance 1934 à demander à la mairie de Steenvoorde."
    ],
    caution:
      "Aucune conclusion généalogique ne doit être tirée d'un simple rapprochement de noms ou de dates. Les badges du site indiquent la nature de la preuve, pas sa force."
  },
  {
    id: "alisse-avant-1788",
    title: "Les Alisse avant 1788 : Pierre Jacques, Marie Anne Macquet et leurs filles",
    period: "1738–1788",
    badgeStatus: "indexe",
    badgeLabel: "Piste indexée",
    accent: "green",
    paragraphs: [
      "Le relevé des mariages de Torcy 1737-1792 (Ancêtres d'Artois, d'après le registre <code>5MIR_257/3</code>) fait apparaître un couple plus ancien : <b>Pierre Jacques Alisse</b> et <b>Marie Anne Macquet</b>, dont trois filles se marient à Torcy entre 1774 et 1778 — <i>Marie Rose</i> (× Augustin Branquart, 22 novembre 1774), <i>Marie Anne</i> (× Pierre Decobert, 15 février 1776) et <i>Marie Madeleine</i> (× Alexandre Baudelot, 17 novembre 1778). Les filles sont nommées « Alisse », filles de « Jacques et Macquet Marie Anne ».",
      "Le relevé date le mariage des parents du <b>13 octobre 1778</b>, mais cette date est impossible : Marie Rose est née en 1740 et se marie en 1774. Il faut lire <b>1738</b> — ou une date voisine — et l'acte original tranchera. Ce couple est le candidat le plus sérieux pour la génération <b>G7</b> de Grégoire François (1788–1853) : même village, même patronyme, prénoms cohérents. Mais aucun acte lu ne le rattache encore à Grégoire : le baptême de 1788, dans le même registre, nommera ses parents.",
      "Deux autres sources permettront d'aller plus loin : l'index des mariages de Torcy 1660-1882 publié par <b>Ch. Alisse et G. Bastien</b> dans <i>Généalogie 62</i> n° 47 (p. 281), et le bulletin n° 81 du <b>CEGP7V</b> (« Alisse – Leclercq », p. 8), qui propose une généalogie ascendante de la famille."
    ],
    bullets: [
      "Pierre Jacques Alisse × Marie Anne Macquet, Torcy, mariage daté 13 octobre 1778 (probablement 1738).",
      "Trois filles : Marie Rose (1740–1820), Marie Anne, Marie Madeleine, mariées à Torcy entre 1774 et 1778.",
      "Grégoire François (1788–1853) : candidat G7, filiation à confirmer par le baptême de 1788.",
      "Pistes : Généalogie 62 n° 47 (Torcy 1660-1882) et CEGP7V bulletin 81."
    ],
    caution:
      "Le relevé est un index, pas l'acte. La date de 1778 est une erreur de transcription probable ; la filiation avec Grégoire François reste une hypothèse tant que le baptême de 1788 n'est pas lu. Le portail AD62 est fermé depuis octobre 2026."
  },
  {
    id: "maerten-grande-famille",
    title: "Les Maerten, une famille de Flandre depuis le XVIIe siècle",
    period: "XVIIe–XXe siècle",
    badgeStatus: "indexe",
    badgeLabel: "Indexé",
    accent: "gold",
    paragraphs: [
      "Les Maerten sont attestés en Flandre depuis au moins le XVIIe siècle : <i>Jean Maerten</i> (v. 1595), <i>Pierre</i> (v. 1620), <i>Jacques</i> (1649–1727) à Berthen, puis les laboureurs de Godewaersvelde, Steenvoorde et Terdeghem. Le fichier Christian Vantours et les relevés Geneanet/Geneachtimi en alignent des dizaines de branches, avec les mêmes prénoms (Pierre, Jean, Cornil, Mathieu) et les mêmes villages.",
      "« Maerten » est un patronyme flamand dérivé de <b>Martin</b>, avec le suffixe de filiation <i>-en</i> ; il ne porte ni particule ni titre. La « grande famille » que suggère le prénom est donc une grande famille de <b>paysans et de laboureurs</b>, pas une maison noble. Le prénom <b>Cornil</b>, qui revient chez Pierre-Jean et plusieurs de ses frères et sœurs, est un prénom de famille transmis — probablement par une aïeule Cornil — et non un titre.",
      "La branche de Pierre-Jean reste à raccorder à cette souche ancienne. L'acte de naissance de 1934 nommera ses parents ; les mariages Maerten de 1928–1929 et les naissances de la fratrie 1923–1946 sont les premiers chaînons disponibles aux AD59."
    ],
    bullets: [
      "Maerten : variante flamande de Martin, avec suffixe de filiation -en.",
      "Branches documentées à Berthen, Godewaersvelde, Steenvoorde et Terdeghem depuis le XVIIe siècle.",
      "Pierre-Jean (1934–2017) : nom complet « Pierre Jean Paul René Cornil Maerten ».",
      "Le prénom Cornil est un prénom de famille, pas une preuve de noblesse."
    ],
    caution:
      "Les généalogies Maerten du XVIIe siècle sont indexées, pas vérifiées sur acte dans cette enquête. Le lien entre Pierre-Jean et ces branches n'est pas établi."
  }
]

export const ALISSE_OPEN_QUESTIONS: ReadonlyArray<AlisseOpenQuestion> = [
  {
    title: "Qui sont les parents de Pierre-Jean Maerten ?",
    badgeStatus: "hypothese",
    badgeLabel: "À identifier",
    bodyHtml:
      "L'indice <b>Cornil</b> est fort, mais il ne nomme pas le couple. Les deux mariages Maerten de 1928–1929 (René Daniel × Marthe Vanderlyncten ; Victor Benoît × Simonne Marie) n'ont pas d'épouse Cornil. Il faut demander à la mairie de <b>Steenvoorde</b> l'acte de naissance de Pierre-Jean (24 janvier 1934) : il nomme le père, la mère, leur âge et leur domicile. À défaut, le livret de famille de Pierre-Jean et Marie-Paule."
  },
  {
    title: "Où et quand Norbert Alisse est-il né ?",
    badgeStatus: "famille",
    badgeLabel: "Transmission familiale",
    bodyHtml:
      "La famille confirme que Norbert est le fils de <b>Gérard Alisse</b> et de <b>Jacqueline Debomy</b>. Le RNE donne janvier 1968, sans lieu. L'acte de naissance (mairie de Torcy ou d'Hesdin) fixera le lieu et la filiation sur acte ; c'est la seule pièce qui manque pour transformer la transmission familiale en preuve archivistique."
  },
  {
    title: "La ferme Maerten a-t-elle été cédée en 1999 ou en 2009 ?",
    badgeStatus: "presse",
    badgeLabel: "Sources divergentes",
    bodyHtml:
      "Le portfolio de Victorine Alisse parle de <b>1999</b> ; France Culture, en 2022, écrit <b>2009</b>. La date de cession figure dans l'acte notarié et dans les déclarations de la MSA ; à défaut, la mémoire familiale de Marie-Paule Desmont tranchera. Le site retient 1999 comme date la plus précise, en signalant l'écart."
  },
  {
    title: "Les Desmont de La Bassée et d'Illies sont-ils apparentés à Marie-Paule ?",
    badgeStatus: "indexe",
    badgeLabel: "Indice géographique",
    bodyHtml:
      "Le patronyme <b>Desmont</b> est attesté à La Bassée, Givenchy-lès-la-Bassée et Illies, où l'EARL Desmont Marcel exploite des terres. C'est un indice géographique, pas une filiation : aucun acte ne relie encore Marie-Paule à cette famille. Son acte de naissance ou son acte de mariage permettra de l'établir."
  },
  {
    title: "Grégoire François Alisse est-il le fils de Pierre Jacques Alisse et Marie Anne Macquet ?",
    badgeStatus: "indexe",
    badgeLabel: "Piste G7",
    bodyHtml:
      "Le relevé des mariages de Torcy place <b>Pierre Jacques Alisse × Marie Anne Macquet</b> à la génération précédente (mariage daté 1738, trois filles mariées entre 1774 et 1778). <b>Grégoire François</b> naît en 1788. Le baptême de 1788 (AD62 <code>5MIR_257/3</code>) nommera ses parents : c'est la pièce qui manque pour ajouter une génération G7 à l'arbre. L'index <i>Généalogie 62</i> n° 47 et le bulletin 81 du CEGP7V sont les deux autres sources à exploiter."
  }
]
