import type {
  BadgeStatus,
  DocEntry,
  MapViewPreset,
  PersonPlaceRef,
  PersonRow,
  TreeNodeGeom
} from "./types.ts"

export type VasseurLineageKey =
  | "all"
  | "vasseur"
  | "cavel"
  | "charles"
  | "sedes"

export type VasseurPlaceCategory =
  | "abbeville"
  | "artois"
  | "santerre"
  | "roussillon"
  | "etape"

export interface VasseurPlace {
  readonly id: string
  readonly label: string
  readonly shortLabel: string
  readonly dept: string
  readonly category: VasseurPlaceCategory
  readonly lat: number
  readonly lon: number
  readonly zoom: number
  readonly address?: string
  readonly period: string
  readonly status: BadgeStatus
  readonly summary: string
  readonly cotes?: string
}

export interface VasseurPerson {
  readonly id: string
  readonly gen: string
  readonly status: BadgeStatus
  readonly lineage: Exclude<VasseurLineageKey, "all">
  readonly name: string
  readonly dates: string
  readonly rows: ReadonlyArray<PersonRow>
  readonly note?: string
  readonly missing: string
  readonly places: ReadonlyArray<PersonPlaceRef>
  readonly hasTrajectory: boolean
}

export interface VasseurDossierCard {
  readonly id: string
  readonly title: string
  readonly period: string
  readonly badgeStatus: BadgeStatus
  readonly badgeLabel: string
  readonly accent: "indigo" | "teal" | "gold"
  readonly paragraphs: ReadonlyArray<string>
  readonly bullets?: ReadonlyArray<string>
  readonly caution?: string
}

export const VASSEUR_ACCENT = "#244c6e"
export const SEDES_ACCENT = "#1f6e6c"

export const VASSEUR_LINEAGE_FILTERS: ReadonlyArray<{
  readonly key: VasseurLineageKey
  readonly label: string
}> = [
  { key: "all", label: "Tout l'arbre (22)" },
  { key: "vasseur", label: "Vasseur · Lombart (Artois)" },
  { key: "cavel", label: "Cavel · Lematte (Santerre)" },
  { key: "charles", label: "Charles · Richard (Aire)" },
  { key: "sedes", label: "Sèdes (Roussillon)" }
]

export const VASSEUR_PRESETS: ReadonlyArray<MapViewPreset> = [
  {
    id: "abbeville",
    label: "Abbeville · les 5 adresses",
    kind: "bounds",
    bounds: [
      [50.1028, 1.8255],
      [50.1105, 1.8365]
    ],
    maxZoom: 16
  },
  {
    id: "artois",
    label: "Artois · Équirre · Saint-Pol · Aire",
    kind: "bounds",
    bounds: [
      [50.24, 2.1],
      [50.68, 2.82]
    ],
    maxZoom: 11
  },
  {
    id: "nord",
    label: "Nord complet (Artois + Picardie)",
    kind: "bounds",
    bounds: [
      [49.8, 1.75],
      [50.69, 2.88]
    ],
    maxZoom: 9
  },
  {
    id: "soyecourt",
    label: "Soyécourt · Santerre",
    kind: "center",
    lat: 49.86426,
    lon: 2.79434,
    zoom: 14
  },
  {
    id: "roussillon",
    label: "Roussillon · Pia · Laroque · Céret",
    kind: "bounds",
    bounds: [
      [42.46, 2.72],
      [42.78, 3.01]
    ],
    maxZoom: 11
  },
  {
    id: "france",
    label: "France entière (Nord → Sud)",
    kind: "bounds",
    bounds: [
      [42.3, -0.8],
      [50.85, 5.2]
    ],
    maxZoom: 6
  }
]

export const VASSEUR_PLACES: ReadonlyArray<VasseurPlace> = [
  {
    id: "abbeville-capucins-9",
    label: "Abbeville — 9, rue des Capucins",
    shortLabel: "9 rue des Capucins",
    dept: "Somme (80) · Maison Dr Auguste Vasseur",
    category: "abbeville",
    lat: 50.1087,
    lon: 1.83333,
    zoom: 17,
    address: "9, rue des Capucins, 80100 Abbeville",
    period: "1906–1939",
    status: "acte",
    summary:
      "Maison familiale du Dr Auguste Vasseur (1864–1939) et de Marie Firmine Gabrielle Cavel (1866–1943) ; les notes familiales publiées par un descendant direct (François Guerquin, gw.geneanet.org/bfguer) l'évoquent comme un ancien relais de diligence (souvenir familial non vérifié sur acte notarié). Sur les deux pages du recensement original de 1906 (AD80 6M1/6, vues 25–26, lisibles ci-dessous), treize personnes y cohabitent : le couple, leurs six enfants (dont Antoine, futur médecin), la mère du docteur (Elmire Lombart, 1837), sa sœur Marie, sa belle-mère Héloïse Cavel née Lematte (1840) et deux domestiques (Alice Cottin et Léonie Ledieu).",
    cotes: "AD80 6M1/6 (1906, p. 49–50), 6M1/9 (1926, p. 41), 6M1/11 (1936 Nord, p. 39)"
  },
  {
    id: "abbeville-capucins-14",
    label: "Abbeville — 14, rue des Capucins",
    shortLabel: "14 rue des Capucins",
    dept: "Somme (80) · Maison Elmire Lombart",
    category: "abbeville",
    lat: 50.10875,
    lon: 1.83324,
    zoom: 17,
    address: "14, rue des Capucins, 80100 Abbeville",
    period: "1896",
    status: "acte",
    summary:
      "Premier domicile abbevillois attesté pour la mère du Dr Auguste Vasseur : en 1896, Elmire Lombart (58 ans, veuve d'Augustin Vasseur) y est recensée chef de ménage avec sa fille célibataire Marie Vasseur (29 ans), à deux pas du Carmel où vit déjà son autre fille Elmire.",
    cotes: "AD80 6M1/5 (recensement Abbeville 1896, p. 42)"
  },
  {
    id: "abbeville-capucins-18",
    label: "Abbeville — 18, rue des Capucins (Carmel)",
    shortLabel: "18 rue des Capucins (Carmel)",
    dept: "Somme (80) · Monastère du Carmel",
    category: "abbeville",
    lat: 50.10878,
    lon: 1.83355,
    zoom: 17,
    address: "18, rue des Capucins, 80100 Abbeville",
    period: "1896–1945",
    status: "acte",
    summary:
      "Monastère du Carmel d'Abbeville (numéroté 18 rue des Capucins dans les recensements 1896–1945 ; renuméroté aujourd'hui 34–36 rue des Capucins, inscrit aux Monuments historiques en 2021 et ouvert à la visite), juste en face de la maison familiale. Trois religieuses de la famille y sont recensées sur les originaux : la grand-tante Elmire Vasseur (1862–1932), carmélite dès 1896 puis prieure (« chef ») en 1926 et 1931, et ses deux nièces Marie-Thérèse Vasseur (1895–1976) et Agnès Vasseur (1902–1961), encore inscrites sur la liste électorale de 1945.",
    cotes: "AD80 6M1/5, 6M1/9 (p. 42), 6M1/10 (p. 40), 6M1/11 (p. 40), 972W1 (1945, n° 6187 & 6196)"
  },
  {
    id: "abbeville-hotel-dieu-32",
    label: "Abbeville — 32, rue de l'Hôtel-Dieu",
    shortLabel: "32 rue de l'Hôtel-Dieu",
    dept: "Somme (80) · Maison d'enfance de Jacques & Jean-Marie",
    category: "abbeville",
    lat: 50.10412,
    lon: 1.82996,
    zoom: 17,
    address: "32, rue de l'Hôtel-Dieu, 80100 Abbeville",
    period: "v. 1928–1940",
    status: "acte",
    summary:
      "Foyer du Dr Antoine Vasseur (1900–1978) et de Marie-Suzanne Charles (1906–1940) dans le canton Sud d'Abbeville. Au recensement de mars 1936, le couple y vit avec ses six enfants nés à Abbeville — Jean [Jean-Marie] (1928), Bernard (1929), Thérèse (1930), Hubert (1931), Jacques (1933) et François (1935) — ainsi qu'une domestique et une gouvernante.",
    cotes: "AD80 6M1/12 (recensement Abbeville 1936 Sud, vue 33, p. 63–64)"
  },
  {
    id: "abbeville-st-jacques-2",
    label: "Abbeville — 2, Grand-Rue Saint-Jacques",
    shortLabel: "2 Grand-Rue Saint-Jacques",
    dept: "Somme (80) · Cabinet Dr Antoine Vasseur",
    category: "abbeville",
    lat: 50.10898,
    lon: 1.82822,
    zoom: 17,
    address: "2, Grand-Rue Saint-Jacques, 80100 Abbeville",
    period: "1945–1978",
    status: "acte",
    summary:
      "Cabinet médical et domicile du Dr Antoine Vasseur après son départ du canton Sud (mention marginale « Vient du Sud » en avril 1945). Sa sœur célibataire Élisabeth Vasseur (1896) y réside avec lui en 1945 ; le cabinet y reste immatriculé au répertoire INSEE Sirene (SIREN 780588075).",
    cotes: "AD80 972W1 (liste électorale 1945 Nord, vue 158, n° 6188 & 6191) ; INSEE Sirene"
  },
  {
    id: "saint-pol",
    label: "Saint-Pol-sur-Ternoise",
    shortLabel: "Saint-Pol-sur-Ternoise",
    dept: "Pas-de-Calais (62) · Artois / Ternois",
    category: "artois",
    lat: 50.38114,
    lon: 2.33694,
    zoom: 13,
    period: "av. 1700–1894",
    status: "acte",
    summary:
      "Ville natale attestée sur les recensements d'Abbeville d'Elmire Lombart (1837) et de ses trois enfants Elmire (1862), Dr Auguste Vasseur (21 avril 1864) et Marie (1866). Mariage d'Augustin Vasseur et d'Elmire Lombart le 4 décembre 1861 ; poste d'inspecteur primaire d'Augustin Vasseur jusqu'à sa nomination à Valence en 1873 ; lignée maternelle Lombart depuis Wallerand Lombart (av. 1700).",
    cotes: "AD80 6M1/5–11 ; Bull. adm. instr. publ. 1873 ; AD62 Saint-Pol (62767, en attente réouverture)"
  },
  {
    id: "equirre",
    label: "Équirre",
    shortLabel: "Équirre",
    dept: "Pas-de-Calais (62) · Berceau Vasseur",
    category: "artois",
    lat: 50.47284,
    lon: 2.23592,
    zoom: 14,
    period: "1609–1861",
    status: "indexe",
    summary:
      "Village du Ternois, berceau patrilinéaire de la lignée Vasseur sur dix générations dans les arbres artésiens croisés : de Nicolas Vasseur (1609–1674) et Nicolas (1638–1698) jusqu'à Pierre François Joseph Alexis (1740–1795), Emmanuel (1778–1861) et Augustin François Joseph Vasseur (né le 22 août 1825). À recontrôler sur actes originaux dès la réouverture des AD62.",
    cotes: "Indexé Geneanet (bfguer, chocoline, cparenty, jcbarthout) · AD62 Équirre (62301)"
  },
  {
    id: "lisbourg",
    label: "Lisbourg",
    shortLabel: "Lisbourg",
    dept: "Pas-de-Calais (62) · Ternois",
    category: "artois",
    lat: 50.51506,
    lon: 2.22738,
    zoom: 13,
    period: "1742–1819",
    status: "indexe",
    summary:
      "Commune voisine d'Équirre : mariage le 30 juin 1767 de Pierre François Joseph Alexis Vasseur (1740–1795) et Marie Jeanne Françoise Publicie Defebvin (née à Lisbourg en 1742), puis alliance d'Emmanuel Vasseur (1778–1861) avec Félicité Victoire Blanpain (1819).",
    cotes: "Indexé (cparenty, jcbarthout, bfguer) · AD62 Lisbourg (62519)"
  },
  {
    id: "verchin",
    label: "Verchin",
    shortLabel: "Verchin",
    dept: "Pas-de-Calais (62) · Souche de Neuvéglise",
    category: "artois",
    lat: 50.50024,
    lon: 2.17962,
    zoom: 14,
    period: "1550–1664",
    status: "indexe",
    summary:
      "Plus haute commune identifiée dans la branche Blanpain / Sailly / Delobel : souche de Wallerand de Neuvéglise (1550–1622) et de Jean Delobel (av. 1577–1629), soit douze générations au-dessus de Jacques Vasseur.",
    cotes: "Indexé (bfguer, glepere) · AD62 Verchin (62843)"
  },
  {
    id: "aire-sur-la-lys",
    label: "Aire-sur-la-Lys",
    shortLabel: "Aire-sur-la-Lys",
    dept: "Pas-de-Calais (62) · Branche Charles × Richard",
    category: "artois",
    lat: 50.64378,
    lon: 2.40336,
    zoom: 13,
    period: "v. 1570–1927",
    status: "acte",
    summary:
      "Ville natale attestée au recensement d'Abbeville 1936 de la mère de Jacques et du P. Jean-Marie Vasseur : Marie-Suzanne Justine Clémence Charles (1906–1940), qui épouse le Dr Antoine Vasseur à Aire-sur-la-Lys le 21 février 1927. L'arbre descendant direct (bfguer) documente 181 ancêtres sur 12 générations en Artois / Audomarois (Charles, Richard, Glachon, Lefebvre, Crespy, Faucqueur v. 1570).",
    cotes: "AD80 6M1/12 (vue 33 : « Aire s/ la Lys ») ; indexé bfguer · AD62 (62014)"
  },
  {
    id: "arras",
    label: "Arras",
    shortLabel: "Arras",
    dept: "Pas-de-Calais (62) · Hôpital d'Arras",
    category: "artois",
    lat: 50.2879,
    lon: 2.76827,
    zoom: 13,
    period: "v. 1885–1890",
    status: "indexe",
    summary:
      "Chef-lieu de l'Artois où le Dr Auguste Vasseur (1864–1939) fait ses études hospitalières avant de devenir officier de santé à Saint-Pol puis docteur en médecine à Lille (1894) et Abbeville — ce qui éclaire l'origine de la tradition familiale qui situait un médecin Vasseur à Arras.",
    cotes: "Note biographique familiale (bfguer) ; BnF 13470817"
  },
  {
    id: "soyecourt",
    label: "Soyécourt (Rue Verte & Rue de Wallieux)",
    shortLabel: "Soyécourt",
    dept: "Somme (80) · Santerre · Cavel × Lematte",
    category: "santerre",
    lat: 49.86426,
    lon: 2.79434,
    zoom: 14,
    period: "1775–1930",
    status: "acte",
    summary:
      "Village du Santerre où le Dr Auguste Vasseur épouse Marie Firmine Gabrielle Cavel le 13 janvier 1892 (TD 5MI_D55, vue 69). Berceau sur actes originaux de la lignée maternelle de grands propriétaires-cultivateurs : Louis Joseph Amédée Cavel × Héloïse Lematte (mariés 1865 avec dispense de consanguinité 3ᵉ–3ᵉ), Jean-Baptiste Cavel × Marie Marguerite Fournier (1821), Pierre Martin Lematte × Firmine Victoire Brunel (1836) et Marie Madeleine Adélaïde Lamy (v. 1775–1864). Alfred Cavel (1867–1930), frère de Gabrielle, tint la plus grande ferme et fut maire du village, entièrement rasé en 1916 pendant la bataille de la Somme.",
    cotes: "AD80 5MI_D145 (BMS Saint-Martial), 5MI_D55 (TD), 6M741 (1836, 1851, 1872, 1921), 3M400 (1869)"
  },
  {
    id: "valence",
    label: "Valence (École normale primaire)",
    shortLabel: "Valence",
    dept: "Drôme (26) · Direction Augustin Vasseur",
    category: "etape",
    lat: 44.92258,
    lon: 4.92183,
    zoom: 13,
    period: "1873–1877",
    status: "officiel",
    summary:
      "Poste de direction occupé par Augustin François Joseph Vasseur (1825–1877) : inspecteur primaire à Saint-Pol-sur-Ternoise, il est nommé directeur de l'École normale primaire de Valence par décision officielle publiée au Bulletin administratif de l'instruction publique en 1873.",
    cotes: "Bulletin administratif de l'instruction publique, t. 16 n° 312 (1873), pp. 551–552"
  },
  {
    id: "billere",
    label: "Billère — Maison Lavigerie (Pères Blancs)",
    shortLabel: "Billère (Pau)",
    dept: "Pyrénées-Atlantiques (64) · P. Jean-Marie Vasseur",
    category: "etape",
    lat: 43.30776,
    lon: -0.39416,
    zoom: 14,
    period: "2015–2021",
    status: "officiel",
    summary:
      "Maison Lavigerie des Missionnaires d'Afrique près de Pau, où le P. Jean-Marie Auguste Antoine Vasseur (1928–2021), 7ᵉ Supérieur général des Pères Blancs à Rome (1974–1980), réside à partir du 1er décembre 2015 et décède le 25 mars 2021 à l'âge de 93 ans (acte n° 55).",
    cotes: "INSEE matchID 89zQfkJz2rLv ; peresblancs.org / mafrome.org"
  },
  {
    id: "pia",
    label: "Pia — berceau catalan Sèdes",
    shortLabel: "Pia",
    dept: "Pyrénées-Orientales (66) · Salanque",
    category: "roussillon",
    lat: 42.74701,
    lon: 2.91526,
    zoom: 14,
    period: "XVIᵉ s. – 1928",
    status: "officiel",
    summary:
      "Principal foyer historique catalan du patronyme Sèdes (Sedas au XVIIᵉ s., registres paroissiaux conservés depuis 1522). Lieu de naissance le 9 mai 1911 du Capitaine Michel Louis Augustin Sèdes (attesté jeune homme à Pia sur un cliché municipal de 1927/1928) et de son probable cousin officier Raoul Robert Étienne Sèdes (1910–1995, Légion d'honneur 1956).",
    cotes: "Grande Chancellerie LH detail=1555313 & 1555314 ; INSEE ; pia.fr/pia-dantanys/ ; AD66 (en attente réouverture)"
  },
  {
    id: "laroque-des-alberes",
    label: "Laroque-des-Albères",
    shortLabel: "Laroque-des-Albères",
    dept: "Pyrénées-Orientales (66) · Fin de vie Cap. Michel Sèdes",
    category: "roussillon",
    lat: 42.52932,
    lon: 2.93088,
    zoom: 14,
    period: "jusqu'en 1981",
    status: "officiel",
    summary:
      "Village catalan au pied du massif des Albères où le Capitaine Michel Louis Augustin Sèdes (né en 1911 à Pia), Chevalier de la Légion d'honneur (décret du 30 octobre 1963), finit sa vie et décède le 20 décembre 1981 (acte n° 29). Seul porteur du patronyme Sèdes décédé dans la commune sur 1970–2026.",
    cotes: "INSEE matchID (acte n° 29, 20/12/1981) ; Grande Chancellerie LH detail=1555313"
  },
  {
    id: "sorede-ceret",
    label: "Sorède & Céret",
    shortLabel: "Sorède · Céret",
    dept: "Pyrénées-Orientales (66) · Fin de vie Jacques Vasseur",
    category: "roussillon",
    lat: 42.52719,
    lon: 2.96559,
    zoom: 13,
    period: "jusqu'en 2018",
    status: "officiel",
    summary:
      "Commune limitrophe de Laroque-des-Albères (3 km) où survient le 6 janvier 2018 le décès de Jacques René Paul Marie Joseph Vasseur à l'âge de 84 ans (avis de L'Indépendant du 9 janvier 2018 ; acte de décès n° 3 enregistré à Céret, 42.493° N, 2.757° E).",
    cotes: "INSEE matchID G8sDKaqh_LkQ (Céret, acte n° 3) ; L'Indépendant 09/01/2018"
  }
]

export const VASSEUR_PLACE_BY_ID: ReadonlyMap<string, VasseurPlace> = new Map(
  VASSEUR_PLACES.map((p) => [p.id, p])
)

export const VASSEUR_PERSONS: Readonly<Record<string, VasseurPerson>> = {
  "jacques-1933": {
    id: "jacques-1933",
    gen: "Génération 1 · Alliance Vasseur × Sèdes",
    status: "acte",
    lineage: "vasseur",
    name: "Jacques René Paul Marie Joseph Vasseur",
    dates: "26 octobre 1933, Abbeville (80) — 6 janvier 2018, Sorède / Céret (66)",
    rows: [
      {
        k: "Naissance & filiation",
        v: "Né le 26 octobre 1933 à Abbeville ; recensé enfant en 1936 au foyer du Dr Antoine Vasseur et de Marie [Charles], 32 rue de l'Hôtel-Dieu (AD80 <code>6M1/12</code>, vue 33).",
        s: "acte"
      },
      {
        k: "Alliance Roussillon & descendance",
        v: "Époux de <b>Michèle Sèdes</b>, fille du Capitaine Michel Louis Augustin Sèdes (1911–1981, Pia / Laroque-des-Albères) ; nommée <i>Michèle VASSEUR-SÈDES</i> dans l'avis de <i>L'Indépendant</i> (09/01/2018). Leur fille <b>Béatrice Dussarps</b> (née à Perpignan), diplômée en histoire de l'art et archéologie de l'<b>École du Louvre</b> (où elle a travaillé au musée) et aquarelliste/illustratrice à Pau, est l'auteure de <i>Les Pyrénées, en passant</i> (Éd. Gypaète, 2023, ISBN <code>978-2-37693-100-3</code> — <i>La Dépêche du Midi</i>, 13/11/2025 ; <i>La République des Pyrénées</i>, 2020–2024).",
        s: "presse"
      },
      {
        k: "Décès",
        v: "6 janvier 2018 à Sorède, à 84 ans ; acte de décès n° 3 enregistré à Céret (INSEE matchID <code>G8sDKaqh_LkQ</code>).",
        s: "officiel"
      }
    ],
    note: "Cinquième des six enfants recensés chez le Dr Antoine Vasseur en 1936 ; frère cadet du P. Jean-Marie Vasseur. Aucune personne vivante n'est nommée dans cet inventaire.",
    missing: "Demander copie intégrale de l'acte de décès n° 3 à la mairie de Céret (librement communicable) pour confirmer sur acte d'état civil les noms complets des parents.",
    places: [
      { placeId: "abbeville-hotel-dieu-32", label: "32 rue de l'Hôtel-Dieu", detail: "enfance (1933–1940)" },
      { placeId: "abbeville-st-jacques-2", label: "2 Grand-Rue St-Jacques", detail: "foyer paternel (ap. 1940)" },
      { placeId: "sorede-ceret", label: "Sorède · Céret", detail: "décès 6 janv. 2018 (84 ans)" }
    ],
    hasTrajectory: true
  },
  "jean-marie-1928": {
    id: "jean-marie-1928",
    gen: "Génération 1 · Frère aîné de Jacques",
    status: "acte",
    lineage: "vasseur",
    name: "P. Jean-Marie Auguste Antoine Vasseur, M.Afr.",
    dates: "12 janvier 1928, Abbeville (80) — 25 mars 2021, Billère (64)",
    rows: [
      {
        k: "Filiation prouvée",
        v: "1er enfant inscrit au jour exact sur la fiche matricule de son père (AD80 <code>1R1164</code> : « 1 enfant — 12 janv. 1928 ») et recensé en 1936 rue de l'Hôtel-Dieu (<code>6M1/12</code>, vue 33).",
        s: "acte"
      },
      {
        k: "Pères Blancs, vocations africaines & Sainte-Anne de Jérusalem",
        v: "Ordonné prêtre à Carthage (1953), licencié en philosophie à Strasbourg, missionnaire en Haute-Volta (Nasso, Toma où il apprend la langue samo, Tionkuy, Bobo-Dioulasso). Élu à 46 ans <b>7ᵉ Supérieur général</b> à Rome (1974–1980) à la tête de <b>3 400 missionnaires</b> : il lance l'accueil des <b>vocations africaines</b> dans la Société et rouvre <b>Sainte-Anne de Jérusalem</b> (fermée comme séminaire melkite après la guerre des Six-Jours en 1967) pour des sessions bibliques et retraites ignaciennes encore actives aujourd'hui (1re session oct. 1976 ; il y revient lui-même comme participant en mars 1997).",
        s: "officiel"
      },
      {
        k: "Fréjus, Paris, Lourdes & Billère",
        v: "Curé de la Gabelle à Fréjus (1988–1996, en milieu musulman — il refuse la proposition de l'évêque de Toulon de devenir son Vicaire général et Supérieur du Grand séminaire : <i>« ce n'est pas la place d'un Père Blanc »</i>), puis Paris (Bagneux, Montrouge, rue Friant), Bry-sur-Marne et Maison Lavigerie de Billère (2015–2021) où il reste actif jusqu'à 93 ans (confessionnaux de Lourdes, dossiers méticuleusement classés, obsèques organisées en lien avec sa nièce à Pau).",
        s: "officiel"
      }
    ],
    note: "Co-auteur de « Pères blancs, les aventuriers de Dieu » (2014). Son parcours couronne trois générations de vocations religieuses (grand-tante prieure et deux tantes carmélites à Abbeville, oncle prêtre et aumônier militaire).",
    missing: "Dossier complet sur sources officielles et actes d'Abbeville.",
    places: [
      { placeId: "abbeville-hotel-dieu-32", label: "32 rue de l'Hôtel-Dieu", detail: "enfance (1928–1940)" },
      { placeId: "billere", label: "Billère (Pau)", detail: "Maison Lavigerie, décès 2021" }
    ],
    hasTrajectory: true
  },
  "fratrie-1936": {
    id: "fratrie-1936",
    gen: "Génération 1 · Frères et sœur décédés (recensés 1936)",
    status: "acte",
    lineage: "vasseur",
    name: "Bernard, Thérèse, Hubert & François Vasseur",
    dates: "Nés 1929–1935 à Abbeville · décédés 1984–2026",
    rows: [
      {
        k: "Bernard (1929–2026)",
        v: "Bernard Gabriel Clément Joseph Vasseur, né le 27/02/1929 à Abbeville (prouvé sur <code>1R1164</code> et <code>6M1/12</code>), décédé le 15/02/2026 à Gigean (34, 96 ans).",
        s: "acte"
      },
      {
        k: "Thérèse (1930–2015)",
        v: "Thérèse Marguerite Marie Émilie Vasseur, née le 25/06/1930 à Abbeville (<code>6M1/12</code>), décédée le 17/01/2015 à Chenôve (21) ; évoquée dans <i>Voix d'Afrique</i> n° 106.",
        s: "acte"
      },
      {
        k: "Hubert (1931–1984) & François (1935–2015)",
        v: "Hubert René Pierre Marie Alfred (25/08/1931 – 18/11/1984, Paris 18ᵉ) et François Xavier Jean-Marie Joseph (27/03/1935 – 25/11/2015, Paris 20ᵉ, <i>Voix d'Afrique</i> n° 110), tous deux recensés sur <code>6M1/12</code>.",
        s: "acte"
      }
    ],
    note: "Un cadet né après 1936 — le Dr Philippe Clément Marie Emmanuel Vasseur (04/12/1939 Abbeville – 14/08/2025 Calais, cardiologue) — présente une très forte concordance patronymique et médicale [Hypothèse].",
    missing: "Actes de naissance d'Abbeville > 1928 non encore communicables en ligne (< 100 ans).",
    places: [
      { placeId: "abbeville-hotel-dieu-32", label: "32 rue de l'Hôtel-Dieu", detail: "tous recensés en mars 1936" }
    ],
    hasTrajectory: false
  },
  "michele-sedes": {
    id: "michele-sedes",
    gen: "Génération 1 · Épouse de Jacques Vasseur (branche Sèdes)",
    status: "officiel",
    lineage: "sedes",
    name: "Michèle Sèdes (épouse Vasseur)",
    dates: "Alliance Vasseur × Sèdes · Roussillon (66)",
    rows: [
      {
        k: "Union",
        v: "Épouse de <b>Jacques René Paul Marie Joseph Vasseur</b> (1933–2018) ; nommée <i>Michèle VASSEUR-SÈDES</i> dans l'avis de décès paru dans <i>L'Indépendant</i> le 9 janvier 2018.",
        s: "presse"
      },
      {
        k: "Profession & transmission artistique",
        v: "<b>Professeure d'art / de peinture</b> (attestée dans les portraits de presse et notices d'éditeur consacrés à sa fille Béatrice Dussarps : <i>La Dépêche du Midi</i>, 13/11/2025 ; Éd. Gypaète, 2023–2026).",
        s: "presse"
      },
      {
        k: "Filiation Sèdes",
        v: "Fille du <b>Capitaine Michel Louis Augustin Sèdes</b> (1911 Pia – 1981 Laroque-des-Albères), Chevalier de la Légion d'honneur (décret du 30 octobre 1963) — ouvrant droit aux Maisons d'éducation de la Légion d'honneur pour ses descendantes.",
        s: "officiel"
      }
    ],
    note: "Par respect de la vie privée, aucune date de naissance ni coordonnée personnelle n'est publiée sur cette fiche. Le patronyme de sa mère sera relevé sur l'acte de décès 1981 de Michel Sèdes à Laroque-des-Albères.",
    missing: "Demander en mairie l'acte de décès n° 29 de Michel Sèdes (Laroque-des-Albères, 20/12/1981) pour identifier sa mère (épouse de Michel Sèdes) et ses grands-parents maternels.",
    places: [
      { placeId: "laroque-des-alberes", label: "Laroque-des-Albères", detail: "foyer paternel Cap. Michel Sèdes" },
      { placeId: "sorede-ceret", label: "Sorède · Céret", detail: "Roussillon (Albères)" }
    ],
    hasTrajectory: false
  },
  "michel-sedes-1911": {
    id: "michel-sedes-1911",
    gen: "Génération 2 · Branche Sèdes (Roussillon)",
    status: "officiel",
    lineage: "sedes",
    name: "Cap. Michel Louis Augustin Sèdes",
    dates: "9 mai 1911, Pia (66) — 20 décembre 1981, Laroque-des-Albères (66)",
    rows: [
      {
        k: "Origine catalane",
        v: "Né le 9 mai 1911 à Pia (Pyrénées-Orientales, Salanque) ; apparaît jeune homme sur une photographie municipale de Pia de 1927/1928 (<code>pia.fr/pia-dantanys/</code>).",
        s: "officiel"
      },
      {
        k: "Officier & Légion d'honneur",
        v: "<b>Capitaine de l'Armée de Terre (active)</b>, nommé <b>Chevalier de la Légion d'honneur</b> par décret du 30 octobre 1963 (<i>J.O.</i> du 6 novembre 1963, Grande Chancellerie <code>detail=1555313</code>) — ouvrant droit aux Maisons d'éducation de la Légion d'honneur pour ses descendantes.",
        s: "officiel"
      },
      {
        k: "Fin de vie",
        v: "Décédé le 20 décembre 1981 à Laroque-des-Albères (acte n° 29, 70 ans, INSEE matchID) — seul porteur du nom Sèdes décédé dans la commune sur 1970–2026.",
        s: "officiel"
      }
    ],
    note: "Un contemporain né sept mois plus tôt à Pia, Raoul Robert Étienne Sèdes (12/10/1910 – 30/12/1995 Marseille), fut également officier (aspirant de l'Armée de l'Air active, Légion d'honneur 1956, detail=1555314) : probable cousin germain.",
    missing: "Demander en mairie l'acte de décès n° 29 à Laroque-des-Albères (20/12/1981) et l'acte de naissance à Pia (09/05/1911) pour lire ses parents et le nom de son épouse ; AD66 (Pia 1522–1902) actuellement en maintenance 503.",
    places: [
      { placeId: "pia", label: "Pia", detail: "naissance 9 mai 1911 · photo 1927/28" },
      { placeId: "laroque-des-alberes", label: "Laroque-des-Albères", detail: "fin de vie · décès 20 déc. 1981" }
    ],
    hasTrajectory: true
  },
  "sedes-pia-souche": {
    id: "sedes-pia-souche",
    gen: "Génération 3+ · Foyer Sèdes / Sedas de Pia",
    status: "inconnu",
    lineage: "sedes",
    name: "Parents & souche catalane Sèdes (Pia)",
    dates: "XVIᵉ – fin XIXᵉ siècle · Pia (66)",
    rows: [
      {
        k: "Enracinement à Pia",
        v: "Patronyme catalan très concentré à Pia (<i>Sedas</i> au XVIIᵉ s., surnom lié à la soie <i>seda</i> ou au lieu-dit Les Sedes à Peyrestortes) ; 23 natifs de Pia dans le fichier INSEE (1896–1920).",
        s: "officiel"
      },
      {
        k: "Fonds AD66 prêt à dépouiller",
        v: "Les registres paroissiaux et d'état civil de Pia remontent en continu de <b>1522 à 1902</b> (11 317 baptêmes/naissances dépouillés sur GeneCatalan), avec recensements jusqu'en 1936.",
        s: "indexe"
      }
    ],
    note: "Dès réception de l'acte de décès 1981 (Laroque-des-Albères) ou de naissance 1911 (Pia) et réouverture d'archives.cd66.fr, cette branche pourra remonter sur 10+ générations.",
    missing: "Portail archives.cd66.fr hors ligne (HTTP 503 maintenance sécurité) au 5 décembre 2026.",
    places: [
      { placeId: "pia", label: "Pia", detail: "registres 1522–1902 (AD66)" }
    ],
    hasTrajectory: false
  },
  "antoine-1900": {
    id: "antoine-1900",
    gen: "Génération 2 · Père de Jacques & Jean-Marie",
    status: "acte",
    lineage: "vasseur",
    name: "Dr Antoine Éloi Marie Adolphe Vasseur",
    dates: "1er décembre 1900, Abbeville — 22 avril 1978, Abbeville",
    rows: [
      {
        k: "Formation & carrière",
        v: "Thèse de doctorat en médecine à Paris (1927, <i>« Amputations spontanées de la trompe et du pédicule ovarien »</i>, BnF <code>cb326665629</code>) ; médecin lieutenant de réserve (1928) ; cabinet au 32 rue de l'Hôtel-Dieu (1936) puis au <b>2, Grand-Rue Saint-Jacques</b> (1945–1978, SIREN <code>780588075</code>).",
        s: "acte"
      },
      {
        k: "Fiche matricule 1R1164",
        v: "Classe 1920, matricule 1410 (Amiens) : enregistre ses rattachements pour 1 enfant (12/01/1928), 2 enfants (27/02/1929), puis comme père de 4 enfants (art. 58 loi 1928).",
        s: "acte"
      },
      {
        k: "Mariage",
        v: "Épouse le 21 février 1927 à Aire-sur-la-Lys Marie-Suzanne Justine Clémence Charles (1906–1940), puis en secondes noces Élisabeth Tréca (<code>bfguer</code>).",
        s: "indexe"
      }
    ],
    note: "Deuxième génération consécutive de docteurs en médecine à Abbeville. La mention « Vient du Sud » en marge de la liste électorale 1945 (972W1) a permis de localiser tout le foyer de 1936 rue de l'Hôtel-Dieu.",
    missing: "Relever la mention marginale de mariage sur son acte de naissance (Abbeville, 02/12/1900, mairie d'Abbeville).",
    places: [
      { placeId: "abbeville-capucins-9", label: "9 rue des Capucins", detail: "enfance (1900–1926)" },
      { placeId: "aire-sur-la-lys", label: "Aire-sur-la-Lys", detail: "mariage 21 fév. 1927" },
      { placeId: "abbeville-hotel-dieu-32", label: "32 rue de l'Hôtel-Dieu", detail: "foyer & 6 enfants (1936)" },
      { placeId: "abbeville-st-jacques-2", label: "2 Grand-Rue St-Jacques", detail: "cabinet médical (1945–1978)" }
    ],
    hasTrajectory: true
  },
  "marie-charles-1906": {
    id: "marie-charles-1906",
    gen: "Génération 2 · Mère de Jacques & Jean-Marie",
    status: "indexe",
    lineage: "charles",
    name: "Marie-Suzanne Justine Clémence Charles",
    dates: "1906 (recensée 1905), Aire-sur-la-Lys (62) — 1940",
    rows: [
      {
        k: "Recensement 1936",
        v: "Recensée « Vasseur Marie, 1905, Aire s/ la Lys, épouse » au 32 rue de l'Hôtel-Dieu à Abbeville avec le Dr Antoine Vasseur et leurs six enfants (AD80 <code>6M1/12</code>, vue 33).",
        s: "acte"
      },
      {
        k: "Identité & décès 1940",
        v: "Identifiée comme Marie-Suzanne Justine Clémence Charles (1906–1940), mariée le 21 février 1927 à Aire-sur-la-Lys, dans l'arbre d'un descendant direct (<code>gw.geneanet.org/bfguer</code>).",
        s: "indexe"
      }
    ],
    note: "Son décès précoce en 1940 explique pourquoi elle n'apparaît ni sur la liste électorale d'Abbeville 1945 (où sa belle-sœur Élisabeth vit chez Antoine) ni dans le fichier INSEE (post-1970).",
    missing: "Vérifier son acte de naissance (1906, Aire-sur-la-Lys) dès réouverture des AD62 ou par mention marginale d'Antoine (Abbeville 1900).",
    places: [
      { placeId: "aire-sur-la-lys", label: "Aire-sur-la-Lys", detail: "naissance 1906 · mariage 1927" },
      { placeId: "abbeville-hotel-dieu-32", label: "32 rue de l'Hôtel-Dieu", detail: "foyer Abbeville (1928–1940)" }
    ],
    hasTrajectory: true
  },
  "auguste-1864": {
    id: "auguste-1864",
    gen: "Génération 3 · Grand-père paternel",
    status: "acte",
    lineage: "vasseur",
    name: "Dr Auguste Philogène Emmanuel Joseph Vasseur",
    dates: "21 avril 1864, Saint-Pol-sur-Ternoise (62) — 30 novembre 1939, Abbeville",
    rows: [
      {
        k: "Doctorat en médecine (BnF)",
        v: "Thèse de doctorat en médecine soutenue à la Faculté de Lille en <b>1894</b> — année même de la suppression de l'officiat de santé — intitulée <i>« Kystes du canal de Nuck »</i> (BnF <code>cb36938304h</code>) ; recensé « Docteur en médecine » au 9 rue des Capucins à Abbeville (AD80 <code>6M1/6</code>, <code>6M1/9</code>, <code>6M1/11</code>).",
        s: "officiel"
      },
      {
        k: "Notes biographiques familiales",
        v: "Études à l'hôpital d'Arras, officier de santé à Saint-Pol, surnommé « Papato » et réputé le premier à posséder une voiture à Abbeville — souvenirs rapportés sur l'arbre du descendant direct François Guerquin (<code>gw.geneanet.org/bfguer</code>, non vérifiés sur acte).",
        s: "indexe"
      },
      {
        k: "Mariage Soyécourt 1892",
        v: "Épouse le <b>13 janvier 1892 à Soyécourt</b> Marie Firmine Gabrielle Cavel (TD Soyécourt 1883–1892, AD80 <code>5MI_D55</code>, vue 69).",
        s: "acte"
      },
      {
        k: "Foyer & six enfants",
        v: "Domicilié au 9 rue des Capucins à Abbeville (1906, 1926, 1936). Père de Marie-Thérèse (carmélite), Élisabeth, <b>Pierre</b> (engagé volontaire à 18 ans en 1915, gazé à Verdun en août 1917, Croix de guerre, domicilié à Dax en 1922, <code>AD80 1R1103</code>), <b>Abbé Jean</b> (artilleur cité au feu en Belgique en oct. 1918, Croix de guerre, prêtre, professeur à Amiens puis aumônier militaire en nov. 1939, <code>AD80 1R1132</code>), Dr Antoine et Agnès (carmélite).",
        s: "acte"
      }
    ],
    note: "Ses études à l'hôpital d'Arras et ses origines de Saint-Pol-sur-Ternoise (arrondissement d'Arras) expliquent la mémoire familiale qui associait le médecin Vasseur à Arras.",
    missing: "Relire son acte de naissance (21/04/1864, Saint-Pol-sur-Ternoise) aux AD62 dès leur réouverture.",
    places: [
      { placeId: "saint-pol", label: "Saint-Pol-sur-Ternoise", detail: "naissance 21 avr. 1864" },
      { placeId: "arras", label: "Arras", detail: "études hospitalières" },
      { placeId: "soyecourt", label: "Soyécourt", detail: "mariage 13 janv. 1892" },
      { placeId: "abbeville-capucins-9", label: "9 rue des Capucins", detail: "maison & cabinet (1895–1939)" }
    ],
    hasTrajectory: true
  },
  "gabrielle-cavel-1866": {
    id: "gabrielle-cavel-1866",
    gen: "Génération 3 · Grand-mère paternelle",
    status: "acte",
    lineage: "cavel",
    name: "Marie Firmine Gabrielle Cavel",
    dates: "29 septembre 1866, Soyécourt (80) — 1943, Abbeville",
    rows: [
      {
        k: "Baptême original",
        v: "Baptisée le 30 septembre 1866 en l'église Saint-Martial de Soyécourt (AD80 <code>5MI_D145</code>, vue 26, acte n° 6 ; parrain Jean-Baptiste Alexandre Cavel, marraine Victoria Lematte) → née le 29 septembre 1866.",
        s: "acte"
      },
      {
        k: "Mariage & foyer",
        v: "Mariée le 13 janvier 1892 à Soyécourt au Dr Auguste Vasseur ; recensée au 9 rue des Capucins à Abbeville en 1906, 1926 et 1936 ; décédée en 1943 (<code>bfguer</code>).",
        s: "acte"
      }
    ],
    note: "Sœur d'Alfred Amédée Léon Cavel (1867–1930), maire de Soyécourt et détenteur de la plus grande ferme du village.",
    missing: "Acte civil de mariage de 1892 détruit en 1916 (table décennale conservée).",
    places: [
      { placeId: "soyecourt", label: "Soyécourt", detail: "naissance 1866 · mariage 1892" },
      { placeId: "abbeville-capucins-9", label: "9 rue des Capucins", detail: "foyer Abbeville (1895–1943)" }
    ],
    hasTrajectory: true
  },
  "clement-charles-1880": {
    id: "clement-charles-1880",
    gen: "Génération 3 · Grands-parents maternels (Aire-sur-la-Lys)",
    status: "indexe",
    lineage: "charles",
    name: "Clément Charles × Jeanne-Marie Richard",
    dates: "1880–1938 × 1885–1966 · Aire-sur-la-Lys (62)",
    rows: [
      {
        k: "Couple maternel",
        v: "Clément Alexandre Joseph Charles (1880–1938) et Jeanne-Marie Clémence Victorine Richard (1885–1966), parents de Marie-Suzanne Charles (1906–1940).",
        s: "indexe"
      },
      {
        k: "Ascendance G4",
        v: "Fils d'Anatole Joseph Louis Charles (1849–1922) × Marie Josèphe Glachon (1847–1914) ; fille de Paul Édouard Louis Richard (1856–1943) × Justine Clémence Lefebvre (1859–1931).",
        s: "indexe"
      }
    ],
    note: "Ascendance très dense en Artois et Audomarois (181 ancêtres indexés sur 12 générations dans l'arbre familial bfguer).",
    missing: "Relecture sur actes d'état civil d'Aire-sur-la-Lys (AD62) dès réouverture.",
    places: [
      { placeId: "aire-sur-la-lys", label: "Aire-sur-la-Lys", detail: "foyer Charles × Richard" }
    ],
    hasTrajectory: false
  },
  "augustin-1825": {
    id: "augustin-1825",
    gen: "Génération 4 · Arrière-grand-père paternel",
    status: "officiel",
    lineage: "vasseur",
    name: "Augustin François Joseph Vasseur",
    dates: "22 août 1825, Équirre (62) — 1877 (52 ans)",
    rows: [
      {
        k: "Carrière universitaire",
        v: "<b>Inspecteur de l'enseignement primaire</b> à Saint-Pol-sur-Ternoise (emploi créé en mars 1861 pour cet arrondissement, <i>Bull. adm.</i> t. 12 n° 135), nommé <b>Directeur de l'École normale primaire de Valence (Drôme)</b> en 1873 (<i>Bulletin administratif de l'instruction publique</i>, t. 16 n° 312, pp. 551–552).",
        s: "officiel"
      },
      {
        k: "Naissance & mariage",
        v: "Né le 22 août 1825 à Équirre (62) ; épouse le 4 décembre 1861 à Saint-Pol-sur-Ternoise Elmire Lucie Philogène Lombart (<code>bfguer</code>, <code>chocoline</code>).",
        s: "indexe"
      }
    ],
    note: "Figure clé de l'ascension sociale familiale : fils de cultivateurs du Ternois devenu haut cadre de l'Instruction publique, père du premier médecin d'Abbeville et de la prieure du Carmel.",
    missing: "Vérifier naissance (Équirre 1825) et mariage (Saint-Pol 1861) sur AD62 dès réouverture.",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "naissance 22 août 1825" },
      { placeId: "saint-pol", label: "Saint-Pol-sur-Ternoise", detail: "mariage 1861 · inspecteur primaire" },
      { placeId: "valence", label: "Valence (Drôme)", detail: "directeur École normale (1873)" }
    ],
    hasTrajectory: true
  },
  "elmire-lombart-1837": {
    id: "elmire-lombart-1837",
    gen: "Génération 4 · Arrière-grand-mère paternelle",
    status: "acte",
    lineage: "vasseur",
    name: "Elmire Lucie Philogène Lombart",
    dates: "1837, Saint-Pol-sur-Ternoise (62) — 1926/1931, Abbeville",
    rows: [
      {
        k: "Recensements Abbeville",
        v: "Veuve, chef de ménage au 14 rue des Capucins en 1896 (<code>6M1/5</code>, p. 42 : « Lombart Elmire, 58 ans »), puis chez son fils Dr Auguste au 9 rue des Capucins en 1906 et 1926 (89 ans).",
        s: "acte"
      },
      {
        k: "Origine & prénoms",
        v: "Transmet le prénom rare <i>Philogène</i> à son fils Auguste ; fille de Charles François Joseph Lombart (1797) × Aldégonde Joseph Dupuis (1798–1872, mariés 1832) (<code>bfguer</code>).",
        s: "indexe"
      }
    ],
    note: "Sa fille aînée Elmire Vasseur (1862–1932) devint prieure du Carmel d'Abbeville au 18 rue des Capucins, en face de la maison familiale.",
    missing: "Acte de naissance 1837 et mariage 1861 à Saint-Pol-sur-Ternoise (AD62).",
    places: [
      { placeId: "saint-pol", label: "Saint-Pol-sur-Ternoise", detail: "naissance 1837 · mariage 1861" },
      { placeId: "abbeville-capucins-14", label: "14 rue des Capucins", detail: "veuve chef de ménage (1896)" },
      { placeId: "abbeville-capucins-9", label: "9 rue des Capucins", detail: "chez son fils (1906–1926)" }
    ],
    hasTrajectory: true
  },
  "amedee-cavel-1827": {
    id: "amedee-cavel-1827",
    gen: "Génération 4 · Arrière-grands-parents Cavel × Lematte",
    status: "acte",
    lineage: "cavel",
    name: "Amédée Cavel × Héloïse Lematte",
    dates: "v. 1827–1894 × v. 1840–1916 · Soyécourt (80)",
    rows: [
      {
        k: "Mariage consanguin",
        v: "Louis Joseph Amédée Cavel et Marie Héloïse Adélaïde Irma Lematte se marient le <b>21 octobre 1865</b> à Saint-Martial de Soyécourt (AD80 <code>5MI_D145</code>, vues 22–23) avec <b>dispense de consanguinité du 3ᵉ au 3ᵉ degré</b> (cousins issus de germains).",
        s: "acte"
      },
      {
        k: "Notables du Santerre",
        v: "Recensés propriétaires rue Verte à Soyécourt en 1872 (<code>6M741</code>, vue 6) avec Gabrielle (5 ans), Alfred (4 ans, futur maire) et Victoria (3 ans). Veuve, Héloïse vit chez son gendre Dr Auguste à Abbeville en 1906.",
        s: "acte"
      }
    ],
    note: "La liste électorale de Soyécourt de 1869 (3M400) confirme l'orthographe picarde exacte LEMATTE (forme régionale de Lemaître).",
    missing: "Acte de décès d'Amédée (1894) détruit en 1916 lors de la bataille de la Somme.",
    places: [
      { placeId: "soyecourt", label: "Soyécourt", detail: "propriétaires rue Verte (1827–1894)" },
      { placeId: "abbeville-capucins-9", label: "9 rue des Capucins", detail: "Héloïse veuve chez son gendre (1906)" }
    ],
    hasTrajectory: true
  },
  "anatole-charles-1849": {
    id: "anatole-charles-1849",
    gen: "Génération 4 · Branches Charles, Glachon, Richard & Lefebvre",
    status: "indexe",
    lineage: "charles",
    name: "Anatole Charles × M. Glachon · P. Richard × J. Lefebvre",
    dates: "1847–1943 · Aire-sur-la-Lys & Audomarois (62)",
    rows: [
      {
        k: "Quatre lignées G4–G5",
        v: "Anatole Joseph Louis Charles (1849–1922) × Marie Josèphe Glachon (1847–1914) ; Paul Édouard Louis Richard (1856–1943) × Justine Clémence Lefebvre (1859–1931).",
        s: "indexe"
      },
      {
        k: "Génération 5",
        v: "Louis Joseph Charles (1811–1889) × Floride Lecocq ; Alexandre Glachon (1814–1864) × Clémence Graux ; Louis Richard (1826–1911) × Marie Lhomme ; Victor Lefebvre (1827–1900) × Clémence Dufour.",
        s: "indexe"
      }
    ],
    note: "Issus de familles enracinées dans l'Audomarois et le pays d'Aire-sur-la-Lys (Cousin, Lemoine, Leborgne, Debuisser, Allouchery, de Fléchin, Duchâteau, Crépy).",
    missing: "Relecture sur actes originaux aux AD62 dès réouverture.",
    places: [
      { placeId: "aire-sur-la-lys", label: "Aire-sur-la-Lys", detail: "Audomarois · 4 lignées maternelles" }
    ],
    hasTrajectory: false
  },
  "emmanuel-1778": {
    id: "emmanuel-1778",
    gen: "Génération 5 · Patrilinéaire Vasseur × Blanpain",
    status: "indexe",
    lineage: "vasseur",
    name: "Emmanuel Vasseur × Félicité Blanpain",
    dates: "1778–1861 × 1799–1884 · Équirre & Lisbourg (62)",
    rows: [
      {
        k: "Couple G5",
        v: "Anne François Ambroise « Emmanuel » Vasseur (1778–1861) épouse en 1819 Félicité Victoire Blanpain (1799–1884), fille de Jacques Joseph Blanpin (v. 1769) × Victoire Félicité Sailly (1780–1846).",
        s: "indexe"
      },
      {
        k: "Indice de parrainage seigneurial (1778)",
        v: "À Équirre (village d'environ 80 habitants dominé par le château bâti en 1761–1763 par <b>Ambroise Emmanuel de Partz de Pressy, marquis d'Équirre</b>), les prénoms rares <i>Ambroise Emmanuel</i> donnés en 1778 au fils du couple Vasseur × Defebvin (petit-fils du lieutenant de Lisbourg) sont la signature classique d'un parrainage seigneurial — marqueur d'une élite rurale et seigneuriale (lieutenants, censiers, officiers de justice) à vérifier sur l'acte de baptême aux AD62.",
        s: "hypothese"
      }
    ],
    note: "Par Félicité Blanpain et les Sailly / Delobel, cette branche rejoint la souche de Verchin (Wallerand de Neuvéglise, 1550–1622).",
    missing: "Vérifier actes de naissance (1778), mariage (1819) et décès (1861) sur AD62.",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "résidence & décès 1861" },
      { placeId: "lisbourg", label: "Lisbourg", detail: "mariage 1819" }
    ],
    hasTrajectory: false
  },
  "lombart-1797": {
    id: "lombart-1797",
    gen: "Génération 5–8 · Lignée Lombart × Dupuis",
    status: "indexe",
    lineage: "vasseur",
    name: "Joseph Lombart × Aldégonde Dupuis",
    dates: "1797 / 1798–1872 · remonte à Wallerand Lombart (av. 1700)",
    rows: [
      {
        k: "G5 à G8 Lombart",
        v: "Charles François Joseph Lombart (1797) × Aldégonde Joseph Dupuis (1798–1872, mariés 1832) → François Joseph Xavier Lombart (1771) × Geneviève Thomas (1774) → Jean Baptiste Lombart (1720–1787) × Marie Monique Regnier → <b>Wallerand Lombart</b> (av. 1700) × Marie Guislaine Halochery.",
        s: "indexe"
      },
      {
        k: "Alliances Dupuis / Bouchez",
        v: "Romain Joseph Dupuis (1753–1799) × Flochelline Bouchez (1766) → Claude Dupuis (av. 1725–1774) × Marie Antoinette Libessart (1716–1770) → Jacques Dupuis (av. 1698).",
        s: "indexe"
      }
    ],
    note: "Famille bourgeoise et terrienne implantée autour de Saint-Pol-sur-Ternoise dès le début du XVIIIᵉ siècle.",
    missing: "Actes paroissiaux et d'état civil à contrôler aux AD62.",
    places: [
      { placeId: "saint-pol", label: "Saint-Pol-sur-Ternoise", detail: "lignée Lombart (av. 1700–1872)" }
    ],
    hasTrajectory: false
  },
  "cavel-lematte-g5": {
    id: "cavel-lematte-g5",
    gen: "Génération 5 · Propriétaires cultivateurs de Soyécourt",
    status: "acte",
    lineage: "cavel",
    name: "J.-B. Cavel × M.-M. Fournier · P.-M. Lematte × F. Brunel",
    dates: "1781–1872 · Soyécourt (80)",
    rows: [
      {
        k: "Cavel × Fournier (1821)",
        v: "Jean-Baptiste Cavel (v. 1781 – <b>10/10/1854</b>, propriétaire cultivateur rue de Wallieux, AD80 <code>5MI_D55</code> vue 50) épouse le 1er mai 1821 Marie Marguerite Fournier (v. 1791 – 1838).",
        s: "acte"
      },
      {
        k: "Lematte × Brunel (1836)",
        v: "Pierre Martin Lematte (v. 1803 – 1869/72, propriétaire cultivateur puis rentier rue St-Antoine, 65 ans en 1869 sur <code>3M400</code>) épouse le 1er août 1836 Firmine Victoire Brunel (v. 1812 – 1851/65).",
        s: "acte"
      }
    ],
    note: "Les frères de Jean-Baptiste Cavel (Alexandre & Charlemagne) et les Fournier figurent en tête des plus gros contribuables fonciers de Soyécourt dès la liste de 1831 (3M210). Des actes de Chaulnes (4B141, 1B474) citent déjà Cavel et Lematte alliés dans le Santerre en 1628 et 1647.",
    missing: "Actes civils antérieurs à 1860 détruits en 1916 (tables décennales et recensements conservés aux AD80).",
    places: [
      { placeId: "soyecourt", label: "Soyécourt", detail: "recensements 1836, 1851 & liste 1869" }
    ],
    hasTrajectory: false
  },
  "lamy-1775": {
    id: "lamy-1775",
    gen: "Génération 6 · Plus haut ancêtre prouvé sur acte à Soyécourt",
    status: "acte",
    lineage: "cavel",
    name: "Marie Madeleine Adélaïde Lamy (vve Brunel)",
    dates: "v. 1775 — 30 janvier 1864, Soyécourt (~89 ans)",
    rows: [
      {
        k: "Recensements 1836 & 1851",
        v: "Cultivatrice veuve de 61 ans en 1836 (AD80 <code>6M741</code>, vue 10, avec sa fille célibataire Firmine Brunel et une domestique), puis « rentière » de 76 ans chez son gendre Pierre Martin Lematte en 1851 (vue 17).",
        s: "acte"
      },
      {
        k: "Décès",
        v: "Décédée à Soyécourt le 30 janvier 1864 à près de 89 ans (TD Décès Soyécourt 1863–1872, <code>5MI_D55</code>, vue 57).",
        s: "acte"
      }
    ],
    note: "Née sous le règne de Louis XVI, son parcours illustre la continuité foncière des ménages propriétaires du Santerre entre Ancien Régime et Second Empire.",
    missing: "Prénom de son époux Brunel (décédé avant 1836) non conservé dans les actes en ligne de Soyécourt.",
    places: [
      { placeId: "soyecourt", label: "Soyécourt", detail: "1836, 1851 · décès 30 janv. 1864" }
    ],
    hasTrajectory: false
  },
  "alexis-vasseur-1740": {
    id: "alexis-vasseur-1740",
    gen: "Génération 6 · Patrilinéaire Vasseur × Defebvin",
    status: "indexe",
    lineage: "vasseur",
    name: "Pierre François Joseph Alexis Vasseur × M.-J. Defebvin",
    dates: "30 mars 1740 – 13 janv. 1795 (Équirre) × 1742–1821 (Lisbourg/Canlers)",
    rows: [
      {
        k: "Union & descendance",
        v: "Mariés le 30 juin 1767 à Lisbourg (62) ; dix enfants recensés de 1768 à 1784 dont Anne François Ambroise Emmanuel (1778).",
        s: "indexe"
      },
      {
        k: "Parents Defebvin — Lieutenants de Lisbourg (AD62 32 J 159)",
        v: "Marie Jeanne Françoise Publicie Defebvin est fille de <b>Jacques François Defebvin</b> (1712–1795), <b>lieutenant de la seigneurie de Lisbourg</b> (juge et représentant du seigneur au village, charge déjà tenue par Jacques Defebvin en 1670) × <b>Marie Françoise Le Teneur</b> (1716–1769, fille de feu Liévin) — attesté dans les archives seigneuriales de Lisbourg en 1768 (AD62 <code>32 J 159</code>).",
        s: "officiel"
      }
    ],
    note: "Réserve critique : la greffe nobiliaire proposée sur cparenty entre Wallérand Defebvin × Marie de Ligny et la maison de Bassecourt (jusqu'en 1375) n'est pas sourcée et reste au statut [Hypothèse / Non prouvé].",
    missing: "Registres paroissiaux d'Équirre et Lisbourg (AD62) à relire dès réouverture.",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "naissance 1740 · décès 1795" },
      { placeId: "lisbourg", label: "Lisbourg", detail: "mariage 30 juin 1767" }
    ],
    hasTrajectory: false
  },
  "pierre-francois-1704": {
    id: "pierre-francois-1704",
    gen: "Génération 7 · Patrilinéaire Vasseur",
    status: "indexe",
    lineage: "vasseur",
    name: "Pierre François Vasseur × M.-J. de Bailleul",
    dates: "1704–1758 × 1716–1789 · Artois (62)",
    rows: [
      {
        k: "Filiation croisée",
        v: "Fils de Jean François Vasseur (1667–1710) et Marie Marguerite Bascourt (v. 1670–1758) ; époux de Marie Jeanne Isabelle de Bailleul (1716–1789), fille de Pierre de Bailleul × Marie Françoise Carnel.",
        s: "indexe"
      }
    ],
    note: "Convergence exacte des arbres cparenty et jcbarthout sur ce maillon.",
    missing: "Vérification sur BMS originaux aux AD62.",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "lignée Vasseur (XVIIIᵉ s.)" }
    ],
    hasTrajectory: false
  },
  "jean-francois-1667": {
    id: "jean-francois-1667",
    gen: "Génération 8 · Patrilinéaire Vasseur",
    status: "indexe",
    lineage: "vasseur",
    name: "Jean François Vasseur × M.-M. Bascourt",
    dates: "1667–1710 × v. 1670–1758 · mariés 1698",
    rows: [
      {
        k: "Filiation croisée",
        v: "Fils de Nicolas Vasseur (1638–1698) et d'Adrienne Josèphe Belval (v. 1640–1703) ; marié en 1698 à Marie Marguerite Bascourt.",
        s: "indexe"
      }
    ],
    note: "Période du rattachement définitif de l'Artois à la France sous Louis XIV.",
    missing: "Vérification sur BMS et contrats notariés aux AD62.",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "lignée Vasseur (fin XVIIᵉ s.)" }
    ],
    hasTrajectory: false
  },
  "nicolas-1638": {
    id: "nicolas-1638",
    gen: "Génération 9 · Patrilinéaire Vasseur",
    status: "indexe",
    lineage: "vasseur",
    name: "Nicolas Vasseur × Adrienne Josèphe Belval",
    dates: "1638–1698 × v. 1640–1703 · Équirre (62)",
    rows: [
      {
        k: "Union 1660",
        v: "Mariés vers 1660 à Équirre ; Nicolas est rattaché sur <code>cparenty</code> à Nicolas Vasseur (1609–1674) × Louise Dussautoir (1621–1674).",
        s: "indexe"
      },
      {
        k: "Point de vigilance critique",
        v: "Un arbre (<code>cparenty</code>) rattache sans source citée Adrienne Belval aux nobles <i>de Belval × de Blingel × de Créquy × de Nedonchel</i>, tandis que <code>chocoline</code>, <code>jcbarthout</code> et <code>mezaju</code> la notent simple roturière <i>Belval</i>.",
        s: "hypothese"
      }
    ],
    note: "Par rigueur historique, aucune ascendance noble antérieure à 1660 n'est validée sans contrat de mariage original aux AD62.",
    missing: "Contrôler le contrat de mariage Vasseur × Belval (~1660) dans les fonds notariaux d'Artois (AD62).",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "mariage 1660 · décès 1698 / 1703" }
    ],
    hasTrajectory: false
  },
  "nicolas-1609": {
    id: "nicolas-1609",
    gen: "Génération 10 · Plus haut Vasseur agnatique",
    status: "indexe",
    lineage: "vasseur",
    name: "Nicolas Vasseur × Louise Dussautoir",
    dates: "1609–1674 × 1621–1674 · Artois (62)",
    rows: [
      {
        k: "Souche agnatique",
        v: "Plus haut porteur identifié du patronyme Vasseur dans cette lignée (règne d'Henri IV / Louis XIII) ; parents de Nicolas Vasseur (1638–1698).",
        s: "indexe"
      },
      {
        k: "Alliance Dussautoir",
        v: "Louise Dussautoir est rattachée sur <code>cparenty</code> à Pierre Dussautoir (1594–1660) × Catherine de Neuvéglise (1596–1655).",
        s: "indexe"
      }
    ],
    note: "Dix générations patrilinéaires suivies de Nicolas (1609) à Jacques (1933) — 324 ans d'histoire artésienne et picarde.",
    missing: "Actes anciens et terriers du Ternois (AD62) à relire dès réouverture.",
    places: [
      { placeId: "equirre", label: "Équirre", detail: "souche Vasseur (1609–1674)" }
    ],
    hasTrajectory: false
  },
  "neuveglise-1550": {
    id: "neuveglise-1550",
    gen: "Génération 12 · Plus haut ancêtre collatéral (Artois)",
    status: "indexe",
    lineage: "vasseur",
    name: "Wallerand de Neuvéglise & Jean Delobel",
    dates: "1550–1622 (Verchin) · av. 1577–1629",
    rows: [
      {
        k: "Chaîne Blanpain → Verchin",
        v: "Félicité Blanpain (1799) ← Victoire Sailly (1780) ← Louis Sailly (1747) × M.-A. Delobel (1745) ← Jacques Delobel (1697) ← Jacques (1669) ← Nicolas Delobel (1626) × Antoinette Marguerite de Neuvéglise (1635) ← <b>Wallerand de Neuvéglise (1550–1622)</b> & <b>Jean Delobel (av. 1577–1629)</b>.",
        s: "indexe"
      }
    ],
    note: "Série d'alliances paysannes et notables du Ternois (Verchin, Équirre) remontant au milieu du XVIᵉ siècle dans l'arbre familial bfguer.",
    missing: "Registres paroissiaux et terriers XVIᵉ–XVIIᵉ s. aux AD62.",
    places: [
      { placeId: "verchin", label: "Verchin", detail: "de Neuvéglise (1550–1622)" }
    ],
    hasTrajectory: false
  },
  "faucqueur-1570": {
    id: "faucqueur-1570",
    gen: "Génération 12 · Plus haut ancêtre maternel (Audomarois)",
    status: "indexe",
    lineage: "charles",
    name: "Pierre Faucqueur × Marie Desgardins",
    dates: "v. 1570 – v. 1622 · Audomarois / Aire-sur-la-Lys (62)",
    rows: [
      {
        k: "181 ancêtres sur 12 générations",
        v: "Sommet de l'ascendance maternelle de Marie-Suzanne Charles (1906–1940) dans l'arbre descendant direct <code>bfguer</code> : via Pierre « Guillaume » Crespy (v. 1590–1643) × Pétronille Faucqueur (1596), Duchâteau, Toulotte, Glachon et Charles.",
        s: "indexe"
      }
    ],
    note: "Illustre la stabilité remarquable de la branche maternelle de Jacques en Artois / Audomarois sur près de quatre siècles.",
    missing: "Relecture sur registres paroissiaux XVIᵉ–XVIIᵉ s. (AD62) dès réouverture.",
    places: [
      { placeId: "aire-sur-la-lys", label: "Aire-sur-la-Lys", detail: "Audomarois · 12 générations (1570–1927)" }
    ],
    hasTrajectory: false
  }
}

export const getVasseurPersonsByPlace = (
  placeId: string
): ReadonlyArray<VasseurPerson> =>
  Object.values(VASSEUR_PERSONS).filter((p) =>
    p.places.some((pl) => pl.placeId === placeId)
  )

export const VASSEUR_GEN_LABELS: ReadonlyArray<{
  readonly label: string
  readonly y: number
}> = [
  { label: "G10–12", y: 52 },
  { label: "G9", y: 142 },
  { label: "G8", y: 232 },
  { label: "G7", y: 322 },
  { label: "G6", y: 416 },
  { label: "G5", y: 518 },
  { label: "G4", y: 626 },
  { label: "G3", y: 740 },
  { label: "G2", y: 856 },
  { label: "G1", y: 974 }
]

export const VASSEUR_TREE_NODES: ReadonlyArray<TreeNodeGeom> = [
  // Row G10-G12 (y=20)
  {
    id: "nicolas-1609",
    ariaLabel: "Nicolas Vasseur (1609–1674) × Louise Dussautoir, G10",
    boxClass: "box-idx",
    x: 56,
    y: 20,
    width: 224,
    height: 62,
    dotClass: "dot-indexe",
    dotCx: 270,
    dotCy: 30,
    texts: [
      { cls: "name-sub", x: 168, y: 44, text: "Nicolas Vasseur × L. Dussautoir" },
      { cls: "meta", x: 168, y: 63, text: "1609–1674 · Équirre (62) · indexé" }
    ]
  },
  {
    id: "neuveglise-1550",
    ariaLabel: "Wallerand de Neuvéglise (1550–1622) & Jean Delobel, G12",
    boxClass: "box-idx",
    x: 304,
    y: 20,
    width: 210,
    height: 62,
    dotClass: "dot-indexe",
    dotCx: 504,
    dotCy: 30,
    texts: [
      { cls: "name-sub", x: 409, y: 44, text: "W. de Neuvéglise · J. Delobel" },
      { cls: "meta", x: 409, y: 63, text: "1550–1622 · Verchin (62) · G12" }
    ]
  },
  {
    id: "faucqueur-1570",
    ariaLabel: "Pierre Faucqueur × Marie Desgardins (v. 1570–1622), G12",
    boxClass: "box-idx",
    x: 760,
    y: 20,
    width: 204,
    height: 62,
    dotClass: "dot-indexe",
    dotCx: 954,
    dotCy: 30,
    texts: [
      { cls: "name-sub", x: 862, y: 44, text: "P. Faucqueur × M. Desgardins" },
      { cls: "meta", x: 862, y: 63, text: "v. 1570–1622 · Audomarois · G12" }
    ]
  },
  // Row G9 (y=110)
  {
    id: "nicolas-1638",
    ariaLabel: "Nicolas Vasseur (1638–1698) × Adrienne Belval, G9",
    boxClass: "box-idx",
    x: 56,
    y: 110,
    width: 224,
    height: 62,
    dotClass: "dot-indexe",
    dotCx: 270,
    dotCy: 120,
    texts: [
      { cls: "name-sub", x: 168, y: 134, text: "Nicolas Vasseur × A. Belval" },
      { cls: "meta", x: 168, y: 153, text: "1638–1698 · mariés 1660 · Équirre" }
    ]
  },
  // Row G8 (y=200)
  {
    id: "jean-francois-1667",
    ariaLabel: "Jean François Vasseur (1667–1710) × M.-M. Bascourt, G8",
    boxClass: "box-idx",
    x: 56,
    y: 200,
    width: 224,
    height: 62,
    dotClass: "dot-indexe",
    dotCx: 270,
    dotCy: 210,
    texts: [
      { cls: "name-sub", x: 168, y: 224, text: "Jean François Vasseur" },
      { cls: "meta", x: 168, y: 243, text: "1667–1710 × M.-M. Bascourt (1698)" }
    ]
  },
  // Row G7 (y=290)
  {
    id: "pierre-francois-1704",
    ariaLabel: "Pierre François Vasseur (1704–1758) × M.-J. de Bailleul, G7",
    boxClass: "box-idx",
    x: 56,
    y: 290,
    width: 224,
    height: 62,
    dotClass: "dot-indexe",
    dotCx: 270,
    dotCy: 300,
    texts: [
      { cls: "name-sub", x: 168, y: 314, text: "Pierre François Vasseur" },
      { cls: "meta", x: 168, y: 333, text: "1704–1758 × M.-J. de Bailleul" }
    ]
  },
  // Row G6 (y=382)
  {
    id: "alexis-vasseur-1740",
    ariaLabel: "Pierre François Joseph Alexis Vasseur (1740–1795) × Defebvin, G6",
    boxClass: "box-idx",
    x: 56,
    y: 382,
    width: 224,
    height: 66,
    dotClass: "dot-indexe",
    dotCx: 270,
    dotCy: 392,
    texts: [
      { cls: "name-sub", x: 168, y: 407, text: "P. F. J. Alexis Vasseur" },
      { cls: "meta", x: 168, y: 427, text: "1740–1795 × Defebvin (Lisbourg 1767)" }
    ]
  },
  {
    id: "lamy-1775",
    ariaLabel: "Marie Madeleine Adélaïde Lamy (v. 1775–1864), Soyécourt, G6",
    boxClass: "box",
    x: 530,
    y: 382,
    width: 214,
    height: 66,
    dotClass: "dot-acte",
    dotCx: 734,
    dotCy: 392,
    texts: [
      { cls: "name-sub", x: 637, y: 407, text: "M. Madeleine Lamy (vve Brunel)" },
      { cls: "meta", x: 637, y: 427, text: "v. 1775–1864 · Soyécourt · acte AD80" }
    ]
  },
  // Row G5 (y=484)
  {
    id: "emmanuel-1778",
    ariaLabel: "Emmanuel Vasseur (1778–1861) × Félicité Blanpain, G5",
    boxClass: "box-idx",
    x: 56,
    y: 484,
    width: 224,
    height: 68,
    dotClass: "dot-indexe",
    dotCx: 270,
    dotCy: 494,
    texts: [
      { cls: "name-sub", x: 168, y: 509, text: "Emmanuel Vasseur × F. Blanpain" },
      { cls: "meta", x: 168, y: 529, text: "1778–1861 · Équirre / Lisbourg (1819)" }
    ]
  },
  {
    id: "lombart-1797",
    ariaLabel: "Joseph Lombart (1797) × Aldégonde Dupuis, Saint-Pol, G5",
    boxClass: "box-idx",
    x: 304,
    y: 484,
    width: 210,
    height: 68,
    dotClass: "dot-indexe",
    dotCx: 504,
    dotCy: 494,
    texts: [
      { cls: "name-sub", x: 409, y: 509, text: "J. Lombart × A. Dupuis" },
      { cls: "meta", x: 409, y: 529, text: "1797–1872 · remonte à av. 1700" }
    ]
  },
  {
    id: "cavel-lematte-g5",
    ariaLabel: "Jean-Baptiste Cavel × Fournier et Pierre Martin Lematte × Brunel, Soyécourt, G5",
    boxClass: "box",
    x: 530,
    y: 484,
    width: 214,
    height: 68,
    dotClass: "dot-acte",
    dotCx: 734,
    dotCy: 494,
    texts: [
      { cls: "name-sub", x: 637, y: 507, text: "J.-B. Cavel · P.-M. Lematte" },
      { cls: "meta", x: 637, y: 525, text: "× Fournier (1821) · × Brunel (1836)" },
      { cls: "meta", x: 637, y: 541, text: "Soyécourt (80) · actes AD80" }
    ]
  },
  // Row G4 (y=592)
  {
    id: "augustin-1825",
    ariaLabel: "Augustin François Joseph Vasseur (1825–1877), Directeur École normale de Valence, G4",
    boxClass: "box",
    x: 56,
    y: 592,
    width: 224,
    height: 70,
    dotClass: "dot-acte",
    dotCx: 270,
    dotCy: 602,
    texts: [
      { cls: "name", x: 168, y: 616, text: "Augustin Vasseur" },
      { cls: "meta", x: 168, y: 635, text: "1825 Équirre – 1877 · Dir. EN Valence" },
      { cls: "meta", x: 168, y: 651, text: "Inspecteur primaire Saint-Pol (1873)" }
    ]
  },
  {
    id: "elmire-lombart-1837",
    ariaLabel: "Elmire Lucie Philogène Lombart (1837–1926/31), Saint-Pol / Abbeville, G4",
    boxClass: "box",
    x: 304,
    y: 592,
    width: 210,
    height: 70,
    dotClass: "dot-acte",
    dotCx: 504,
    dotCy: 602,
    texts: [
      { cls: "name", x: 409, y: 616, text: "Elmire Lombart" },
      { cls: "meta", x: 409, y: 635, text: "1837 Saint-Pol – ap. 1926 Abbeville" },
      { cls: "meta", x: 409, y: 651, text: "14 puis 9 rue des Capucins · AD80" }
    ]
  },
  {
    id: "amedee-cavel-1827",
    ariaLabel: "Louis Joseph Amédée Cavel (1827–1894) × Héloïse Lematte (1840–1916), Soyécourt, G4",
    boxClass: "box",
    x: 530,
    y: 592,
    width: 214,
    height: 70,
    dotClass: "dot-acte",
    dotCx: 734,
    dotCy: 602,
    texts: [
      { cls: "name-sub", x: 637, y: 615, text: "Amédée Cavel × H. Lematte" },
      { cls: "meta", x: 637, y: 634, text: "v. 1827–1894 × 1840–1916 · Soyécourt" },
      { cls: "meta", x: 637, y: 650, text: "Mariés 1865 (consang. 3ᵉ–3ᵉ) · AD80" }
    ]
  },
  {
    id: "anatole-charles-1849",
    ariaLabel: "Anatole Charles × Marie Glachon et Paul Richard × Justine Lefebvre, G4",
    boxClass: "box-idx",
    x: 760,
    y: 592,
    width: 204,
    height: 70,
    dotClass: "dot-indexe",
    dotCx: 954,
    dotCy: 602,
    texts: [
      { cls: "name-sub", x: 862, y: 616, text: "Charles · Glachon · Richard" },
      { cls: "meta", x: 862, y: 635, text: "1847–1943 · Audomarois (62)" },
      { cls: "meta", x: 862, y: 651, text: "181 ancêtres indexés (bfguer)" }
    ]
  },
  {
    id: "sedes-pia-souche",
    ariaLabel: "Souche catalane Sèdes / Sedas de Pia (XVIe–XIXe s.), G3+",
    boxClass: "box-unk",
    x: 980,
    y: 592,
    width: 204,
    height: 70,
    dotClass: "dot-inconnu",
    dotCx: 1174,
    dotCy: 602,
    texts: [
      { cls: "name-sub", x: 1082, y: 616, text: "Souche Sèdes / Sedas" },
      { cls: "meta", x: 1082, y: 635, text: "Pia (66) · registres 1522–1902" },
      { cls: "meta", x: 1082, y: 651, text: "En attente actes & AD66 (503)" }
    ]
  },
  // Row G3 (y=706)
  {
    id: "auguste-1864",
    ariaLabel: "Dr Auguste Philogène Emmanuel Joseph Vasseur (1864–1939), Abbeville, G3",
    boxClass: "box",
    x: 170,
    y: 706,
    width: 244,
    height: 72,
    dotClass: "dot-acte",
    dotCx: 404,
    dotCy: 716,
    texts: [
      { cls: "name", x: 292, y: 731, text: "Dr Auguste Vasseur" },
      { cls: "meta", x: 292, y: 750, text: "1864 Saint-Pol – 1939 Abbeville" },
      { cls: "meta", x: 292, y: 766, text: "Médecin · 9 rue des Capucins · AD80" }
    ]
  },
  {
    id: "gabrielle-cavel-1866",
    ariaLabel: "Marie Firmine Gabrielle Cavel (1866–1943), Soyécourt / Abbeville, G3",
    boxClass: "box",
    x: 530,
    y: 706,
    width: 214,
    height: 72,
    dotClass: "dot-acte",
    dotCx: 734,
    dotCy: 716,
    texts: [
      { cls: "name", x: 637, y: 731, text: "Gabrielle Cavel" },
      { cls: "meta", x: 637, y: 750, text: "29/09/1866 Soyécourt – 1943" },
      { cls: "meta", x: 637, y: 766, text: "Mariée 13/01/1892 · AD80" }
    ]
  },
  {
    id: "clement-charles-1880",
    ariaLabel: "Clément Charles (1880–1938) × Jeanne-Marie Richard (1885–1966), G3",
    boxClass: "box-idx",
    x: 760,
    y: 706,
    width: 204,
    height: 72,
    dotClass: "dot-indexe",
    dotCx: 954,
    dotCy: 716,
    texts: [
      { cls: "name-sub", x: 862, y: 731, text: "Cl. Charles × J.-M. Richard" },
      { cls: "meta", x: 862, y: 750, text: "1880–1938 × 1885–1966" },
      { cls: "meta", x: 862, y: 766, text: "Aire-sur-la-Lys (62) · indexé" }
    ]
  },
  // Row G2 (y=822)
  {
    id: "antoine-1900",
    ariaLabel: "Dr Antoine Éloi Marie Adolphe Vasseur (1900–1978), Abbeville, G2",
    boxClass: "box",
    x: 326,
    y: 822,
    width: 244,
    height: 74,
    dotClass: "dot-acte",
    dotCx: 560,
    dotCy: 832,
    texts: [
      { cls: "name", x: 448, y: 847, text: "Dr Antoine Vasseur" },
      { cls: "meta", x: 448, y: 866, text: "1900–1978 Abbeville · médecin" },
      { cls: "meta", x: 448, y: 882, text: "32 Hôtel-Dieu → 2 St-Jacques · AD80" }
    ]
  },
  {
    id: "marie-charles-1906",
    ariaLabel: "Marie-Suzanne Justine Clémence Charles (1906–1940), Aire-sur-la-Lys, G2",
    boxClass: "box-idx",
    x: 610,
    y: 822,
    width: 244,
    height: 74,
    dotClass: "dot-indexe",
    dotCx: 844,
    dotCy: 832,
    texts: [
      { cls: "name", x: 732, y: 847, text: "Marie-Suzanne Charles" },
      { cls: "meta", x: 732, y: 866, text: "1906 Aire-sur-la-Lys – 1940" },
      { cls: "meta", x: 732, y: 882, text: "Mariée 21/02/1927 · recensée 1936" }
    ]
  },
  {
    id: "michel-sedes-1911",
    ariaLabel: "Capitaine Michel Louis Augustin Sèdes (1911–1981), Pia / Laroque-des-Albères, G2",
    boxClass: "box-sedes",
    x: 954,
    y: 822,
    width: 230,
    height: 74,
    dotClass: "dot-sedes",
    dotCx: 1174,
    dotCy: 832,
    texts: [
      { cls: "name", x: 1069, y: 847, text: "Cap. Michel Sèdes" },
      { cls: "meta", x: 1069, y: 866, text: "1911 Pia – 1981 Laroque-des-Albères" },
      { cls: "meta", x: 1069, y: 882, text: "Chevalier Légion d'honneur (1963)" }
    ]
  },
  // Row G1 (y=942)
  {
    id: "jean-marie-1928",
    ariaLabel: "Père Jean-Marie Vasseur (1928–2021), 7e Supérieur général des Pères Blancs, G1",
    boxClass: "box",
    x: 60,
    y: 942,
    width: 230,
    height: 76,
    dotClass: "dot-acte",
    dotCx: 280,
    dotCy: 952,
    texts: [
      { cls: "name", x: 175, y: 968, text: "P. Jean-Marie Vasseur" },
      { cls: "meta", x: 175, y: 987, text: "1928 Abbeville – 2021 Billère" },
      { cls: "meta", x: 175, y: 1004, text: "7ᵉ Supérieur gén. Pères Blancs" }
    ]
  },
  {
    id: "fratrie-1936",
    ariaLabel: "Fratrie prouvée en 1936 : Bernard, Thérèse, Hubert et François Vasseur, G1",
    boxClass: "box",
    x: 312,
    y: 942,
    width: 214,
    height: 76,
    dotClass: "dot-acte",
    dotCx: 516,
    dotCy: 952,
    texts: [
      { cls: "name-sub", x: 419, y: 968, text: "Fratrie prouvée (1936)" },
      { cls: "meta", x: 419, y: 987, text: "Bernard 1929 · Thérèse 1930" },
      { cls: "meta", x: 419, y: 1004, text: "Hubert 1931 · François 1935" }
    ]
  },
  {
    id: "jacques-1933",
    ariaLabel: "Jacques René Paul Marie Joseph Vasseur (1933–2018), époux Michèle Sèdes, G1",
    boxClass: "box",
    x: 548,
    y: 942,
    width: 244,
    height: 76,
    dotClass: "dot-acte",
    dotCx: 782,
    dotCy: 952,
    texts: [
      { cls: "name", x: 670, y: 968, text: "Jacques Vasseur" },
      { cls: "meta", x: 670, y: 987, text: "26/10/1933 Abbeville – 06/01/2018 Céret" },
      { cls: "meta", x: 670, y: 1004, text: "Prouvé 1936 · époux Michèle Sèdes" }
    ]
  },
  {
    id: "michele-sedes",
    ariaLabel: "Michèle Sèdes, épouse de Jacques Vasseur, fille du Capitaine Michel Sèdes, G1",
    boxClass: "box-sedes",
    x: 842,
    y: 942,
    width: 240,
    height: 76,
    dotClass: "dot-sedes",
    dotCx: 1072,
    dotCy: 952,
    texts: [
      { cls: "name", x: 962, y: 968, text: "Michèle Sèdes" },
      { cls: "meta", x: 962, y: 987, text: "Épouse de Jacques Vasseur" },
      { cls: "meta", x: 962, y: 1004, text: "Fille du Cap. Michel Sèdes (66)" }
    ]
  }
]

export const VASSEUR_TREE_PATHS: ReadonlyArray<{
  readonly cls: string
  readonly d: string
}> = [
  // Patrilinéaire Vasseur G10 → G4
  { cls: "link-idx", d: "M168 82 V110" },
  { cls: "link-idx", d: "M168 172 V200" },
  { cls: "link-idx", d: "M168 262 V290" },
  { cls: "link-idx", d: "M168 352 V382" },
  { cls: "link-idx", d: "M168 448 V484" },
  { cls: "link-idx", d: "M168 552 V592" },
  // Neuvéglise → Blanpain/Emmanuel (pointillé long saut G12→G5)
  { cls: "link-idx", d: "M409 82 V466 H220 V484" },
  // Lombart G5 → G4
  { cls: "link-idx", d: "M409 552 V592" },
  // G4 Augustin × Elmire → G3 Auguste
  { cls: "link", d: "M280 627 H304" },
  { cls: "link", d: "M292 627 V706" },
  // Soyécourt G6 Lamy → G5 → G4 → G3 Gabrielle
  { cls: "link", d: "M637 448 V484" },
  { cls: "link", d: "M637 552 V592" },
  { cls: "link", d: "M637 662 V706" },
  // Charles / Faucqueur G12 → G4 → G3 → G2
  { cls: "link-idx", d: "M862 82 V592" },
  { cls: "link-idx", d: "M862 662 V706" },
  { cls: "link-idx", d: "M862 778 V802 H732 V822" },
  // G3 Auguste × Gabrielle → G2 Antoine
  { cls: "link", d: "M414 742 H530" },
  { cls: "link", d: "M472 742 V802 H448 V822" },
  // G2 Antoine × Marie-Suzanne → G1 (Jean-Marie, fratrie, Jacques)
  { cls: "link", d: "M570 859 H610" },
  { cls: "link", d: "M590 859 V916" },
  { cls: "link", d: "M175 916 H670" },
  { cls: "link", d: "M175 916 V942" },
  { cls: "link", d: "M419 916 V942" },
  { cls: "link", d: "M670 916 V942" },
  // Branche Sèdes (Pia → Cap. Michel → Michèle Sèdes × Jacques Vasseur)
  { cls: "link-d", d: "M1082 662 V822" },
  { cls: "link-sedes", d: "M1069 896 V916 H962 V942" },
  { cls: "link-sedes", d: "M792 980 H842" }
]

export const VASSEUR_UNION_TAGS: ReadonlyArray<{
  readonly x: number
  readonly y: number
  readonly label?: string
}> = [
  { x: 292, y: 619 },
  { x: 472, y: 734 },
  { x: 590, y: 851 },
  { x: 817, y: 972 }
]

export interface VasseurOnlineSource {
  readonly label: string
  readonly cote: string
  readonly desc: string
  readonly href: string
}

export const VASSEUR_DOCS: ReadonlyArray<DocEntry> = [
  {
    idx: 0,
    src: "assets/vasseur-1936-abbeville-sud.jpg",
    thumb: "assets/vasseur-1936-abbeville-sud.jpg",
    groupe: "riviere",
    titreCourt: "Recensement Abbeville 1936 (32 rue de l'Hôtel-Dieu)",
    alt: "Recensement d'Abbeville 1936 canton Sud, 32 rue de l'Hôtel-Dieu : foyer complet du Dr Antoine Vasseur",
    cote: "AD80 6M1/12 · vue 33 (p. 63–64)",
    legende:
      "<b>Bas de page gauche (p. 63) et haut de page droite (p. 64), n° 32 rue de l'Hôtel-Dieu</b> : <i>Vasseur Antoine (1900, Abbeville, docteur)</i>, <i>Marie (1905, Aire s/ la Lys, épouse)</i> et leurs six enfants <i>Jean [Jean-Marie] (1928)</i>, <i>Bernard (1929)</i>, <i>Thérèse (1930)</i>, <i>Hubert (1931)</i>, <i>Jacques (1933)</i> et <i>François (1935)</i>, plus deux employées de maison.",
    lien: "https://archives.somme.fr/ark:/58483/7g6bfhr50dz2",
    note: "Preuve directe sur acte original de la filiation de Jacques Vasseur, de sa fratrie complète avant 1936 et de l'origine artésienne (Aire-sur-la-Lys) de sa mère."
  },
  {
    idx: 1,
    src: "assets/vasseur-1920-matricule-antoine.jpg",
    thumb: "assets/vasseur-1920-matricule-antoine.jpg",
    groupe: "riviere",
    titreCourt: "Fiche matricule du Dr Antoine Vasseur (classe 1920)",
    alt: "Registre matricule militaire d'Antoine Éloi Marie Adolphe Vasseur, classe 1920, matricule 1410, AD Somme",
    cote: "AD80 1R1164 · mat. 1410",
    legende:
      "<b>Fiche matricule d'Antoine Éloi Marie Adolphe Vasseur</b>, né le 1er décembre 1900 à Abbeville, fils d'<i>Auguste Philogène Emmanuel</i> et de <i>Cavel Marie Firmine Gabrielle</i> (rue des Capucins). Mentionne sa profession de médecin, sa nomination comme médecin lieutenant (1928) et les dates exactes de naissance de ses deux aînés (<b>12 janvier 1928</b> et <b>27 février 1929</b>).",
    lien: "https://archives.somme.fr/ark:/58483/flz51qb2wtxh",
    note: "Le tampon du bas indique son passage de classe « comme père de 4 enfants » (art. 58 loi du 31 mars 1928)."
  },
  {
    idx: 2,
    src: "assets/vasseur-1917-matricule-pierre.jpg",
    thumb: "assets/vasseur-1917-matricule-pierre.jpg",
    groupe: "riviere",
    titreCourt: "Fiche matricule Pierre Vasseur (Verdun 1917 · Dax 1922)",
    alt: "Registre matricule militaire de Pierre Louis Amédée Augustin Joseph Vasseur, né en 1897 à Abbeville : citation Croix de guerre Verdun 1917 et domicile à Dax en 1922",
    cote: "AD80 1R1103 · mat. 1161 (vue 2)",
    legende:
      "<b>Pierre Vasseur (né le 5 avril 1897 à Abbeville, frère aîné du Dr Antoine)</b>, engagé volontaire à 18 ans en juin 1915, officier d'artillerie lourde (117ᵉ R.A.L.). <b>Encadré bas gauche (Blessures & citations)</b> : <i>« Intoxiqué dans la nuit du 13 au 14 août 1917 par obus à gaz au Bois de Cumières [Verdun]. Croix de guerre : a fait preuve au cours des combats victorieux de juillet et août 1917 d'une endurance et d'un courage remarquables. »</i> <b>Colonne droite (Localités habitées)</b> : réside au <b>2, rue Saint-Pierre à Dax</b> en mars 1922 — à 15 km des Dussarps de Tilh !",
    lien: "https://archives.somme.fr/ark:/58483/23gbh4x1cvjl",
    note: "Frère aîné du Dr Antoine Vasseur (arrière-grand-oncle) ; promu lieutenant d'artillerie en 1924."
  },
  {
    idx: 3,
    src: "assets/vasseur-1918-matricule-jean.jpg",
    thumb: "assets/vasseur-1918-matricule-jean.jpg",
    groupe: "riviere",
    titreCourt: "Fiche matricule Abbé Jean Vasseur (Belgique 1918 · Aumônier 1939)",
    alt: "Registre matricule militaire de Jean Paul Antoine Vasseur, né en 1898 à Abbeville : Croix de guerre en Belgique octobre 1918, prêtre et aumônier militaire en 1939",
    cote: "AD80 1R1132 · mat. 87 (vue 2)",
    legende:
      "<b>Abbé Jean Vasseur (né le 14 juin 1898 à Abbeville, frère aîné du Dr Antoine)</b>, étudiant ès lettres puis séminariste à Issy-les-Moulineaux, vicaire à Péronne et professeur ecclésiastique à Amiens. <b>Encadré bas (Citations)</b> : <i>« Canonnier servant qui s'est distingué par son mérite et sa belle attitude au feu pendant la campagne de Belgique en automne 1918, notamment aux combats des 6, 13 et 14 octobre 1918 — Croix de guerre avec étoile de bronze. »</i> Rappelé le 26 août 1939 et nommé <b>aumônier militaire</b> (15 nov. 1939, vue 1).",
    lien: "https://archives.somme.fr/ark:/58483/hbwld1z4kq70",
    note: "Les deux frères aînés du Dr Antoine (Pierre et Jean) ont tous deux reçu la Croix de guerre 1914–1918 dans l'artillerie."
  },
  {
    idx: 4,
    src: "assets/vasseur-1906-capucins.jpg",
    thumb: "assets/vasseur-1906-capucins.jpg",
    groupe: "riviere",
    titreCourt: "Recensement Abbeville 1906 (9 rue des Capucins)",
    alt: "Recensement d'Abbeville 1906, 9 rue des Capucins : foyer du Dr Auguste Vasseur et Gabrielle Cavel",
    cote: "AD80 6M1/6 · vue 25 (p. 49)",
    legende:
      "<b>Bas de page droite (p. 49), n° 9 rue des Capucins</b> : <i>Vasseur Auguste (1864, St-Pol, Docteur en médecine)</i>, <i>Gabrielle (1866, Soyécourt)</i>, leurs six enfants (<i>Marie-Thérèse 1895</i>, <i>Élisabeth 1896</i>, <i>Pierre 1897</i>, <i>Jean 1898</i>, <i>Antoine 1900</i>, <i>Agnès 1902</i>), la mère <i>Elmire [Lombart] (1837, St-Pol)</i> et sa sœur <i>Marie (1866, St-Pol)</i>.",
    lien: "https://archives.somme.fr/ark:/58483/25zm6l0xwhdq",
    note: "La page suivante (vue 26, p. 50–51, également lisible ci-dessous) recense la suite exacte du ménage (Héloïse Cavel née Lematte et les deux domestiques) ainsi qu'Elmire Vasseur au Carmel en face."
  },
  {
    idx: 5,
    src: "assets/vasseur-1906-capucins-p50.jpg",
    thumb: "assets/vasseur-1906-capucins-p50.jpg",
    groupe: "riviere",
    titreCourt: "Recensement 1906 suite (p. 50) & Carmel (18 Capucins)",
    alt: "Recensement d'Abbeville 1906, pages 50 et 51 : suite du foyer Dr Auguste Vasseur (Héloïse Cavel et 2 domestiques) et Carmel d'Abbeville avec Elmire Vasseur",
    cote: "AD80 6M1/6 · vue 26 (p. 50–51)",
    legende:
      "<b>Haut de page gauche (p. 50, lignes 35–37)</b> : suite exacte du 9 rue des Capucins avec <i>Cavel Héloïse (1840, Soyécourt, belle-mère)</i> et les deux domestiques <i>Alice Cottin (1884)</i> et <i>Léonie Ledieu (1881)</i>. <b>Page droite (p. 51, n° 18 rue des Capucins, ligne 73)</b> : <i>Vasseur Elmire (1862, St-Pol, religieuse Carmélite)</i> au Carmel d'Abbeville.",
    lien: "https://archives.somme.fr/ark:/58483/25zm6l0xwhdq",
    note: "Complète la preuve directe des 13 occupants du 9 rue des Capucins et de la présence d'Elmire Vasseur au Carmel (n° 18, aujourd'hui 34–36 rue des Capucins)."
  },
  {
    idx: 6,
    src: "assets/vasseur-1896-capucins-14.jpg",
    thumb: "assets/vasseur-1896-capucins-14.jpg",
    groupe: "riviere",
    titreCourt: "Recensement Abbeville 1896 (14 & 18 rue des Capucins)",
    alt: "Recensement d'Abbeville 1896 : Elmire Lombart veuve Vasseur et sa fille Marie au 14 rue des Capucins, et Elmire Vasseur carmélite au 18 rue des Capucins",
    cote: "AD80 6M1/5 · vue 21 (p. 42–43)",
    legende:
      "<b>Bas de page gauche (p. 42, n° 14 rue des Capucins, lignes 52–53)</b> : <i>Lombart Elmire (58 ans, chef de ménage)</i> et sa fille <i>Vasseur Marie (29 ans)</i>. <b>Haut de page droite (p. 43, n° 18 rue des Capucins, ligne 60)</b> : <i>Vasseur Elmire (33 ans, religieuse Carmélite)</i> — plus ancien document original attestant la famille rue des Capucins.",
    lien: "https://archives.somme.fr/ark:/58483/8p2bczf650qs",
    note: "Prouve qu'Elmire Lombart était déjà veuve d'Augustin Vasseur et installée à Abbeville en 1896."
  },
  {
    idx: 7,
    src: "assets/vasseur-1945-electorale.jpg",
    thumb: "assets/vasseur-1945-electorale.jpg",
    groupe: "riviere",
    titreCourt: "Liste électorale Abbeville 1945 (St-Jacques & Carmel)",
    alt: "Liste électorale d'Abbeville Nord 1945 mentionnant le Dr Antoine Vasseur, Élisabeth et les carmélites Marie-Thérèse et Agnès",
    cote: "AD80 972W1 · vue 158 (n° 6187–6196)",
    legende:
      "<b>Liste électorale d'Abbeville Nord (avril 1945)</b> : regroupe <i>Antoine Vasseur (docteur, 2 Grand-Rue Saint-Jacques)</i> avec la mention marginale <b>« Vient du Sud »</b> qui a permis de retrouver le foyer de 1936, sa sœur <i>Élisabeth</i> au même domicile, et ses deux sœurs <i>Agnès</i> et <i>Marie-Thérèse</i>, religieuses carmélites au <b>18 rue des Capucins</b>.",
    lien: "https://archives.somme.fr/ark:/58483/bfrp79hsc41l",
    note: "Première liste électorale incluant les femmes (ordonnance d'avril 1944)."
  },
  {
    idx: 8,
    src: "assets/vasseur-1892-mariage-soyecourt.jpg",
    thumb: "assets/vasseur-1892-mariage-soyecourt.jpg",
    groupe: "tilh",
    titreCourt: "Mariage Dr Auguste Vasseur × Gabrielle Cavel (1892)",
    alt: "Table décennale des mariages de Soyécourt 1883-1892 : union Auguste Philogène Emmanuel Joseph Vasseur et Marie Firmine Gabrielle Cavel le 13 janvier 1892",
    cote: "AD80 5MI_D55 · vue 69",
    legende:
      "<b>Table décennale des mariages de Soyécourt (1883–1892)</b> : enregistre le <b>13 janvier 1892</b> le mariage d'<i>Auguste Philogène Emmanuel Joseph Vasseur</i> et de <i>Marie Firmine Gabrielle Cavel</i>.",
    lien: "https://archives.somme.fr/ark:/58483/0vw5jbz6gf87",
    note: "Le village de Soyécourt ayant été rasé en 1916 lors de la bataille de la Somme, cette table décennale est le témoin direct conservé de l'acte civil disparu."
  },
  {
    idx: 9,
    src: "assets/vasseur-1866-bapteme-gabrielle.jpg",
    thumb: "assets/vasseur-1866-bapteme-gabrielle.jpg",
    groupe: "tilh",
    titreCourt: "Baptême de Gabrielle Cavel à Soyécourt (30 sept. 1866)",
    alt: "Registre paroissial Saint-Martial de Soyécourt 1866 : baptême de Marie Firmine Gabrielle Cavel le 30 septembre 1866",
    cote: "AD80 5MI_D145 · vue 26 (acte n° 6)",
    legende:
      "<b>Registre paroissial Saint-Martial de Soyécourt (acte n° 6, milieu de page gauche)</b> : baptême le <b>30 septembre 1866</b> de <i>Marie Firmine Gabrielle Cavel</i>, fille de <i>Louis Joseph Amédée Cavel</i> et de <i>Marie Héloïse Adélaïde Irma Lematte</i> ; parrain <i>Jean-Baptiste Alexandre Cavel</i>, marraine <i>Victoria Lematte</i> — signatures authentiques <b>Cavel</b> et <b>Lematte</b>.",
    lien: "https://archives.somme.fr/ark:/58483/1j2pkq7t9nfx",
    note: "Permet de rectifier le mois de naissance (septembre 1866, et non novembre)."
  },
  {
    idx: 10,
    src: "assets/vasseur-1865-mariage-cavel-lematte.jpg",
    thumb: "assets/vasseur-1865-mariage-cavel-lematte.jpg",
    groupe: "tilh",
    titreCourt: "Mariage Cavel × Lematte avec dispense 3ᵉ–3ᵉ (1865)",
    alt: "Registre paroissial Saint-Martial de Soyécourt 1865 : mariage religieux Louis Joseph Amédée Cavel et Marie Héloïse Adélaïde Irma Lematte",
    cote: "AD80 5MI_D145 · vue 22",
    legende:
      "<b>Registre paroissial Saint-Martial de Soyécourt (21 octobre 1865)</b> : mariage de <i>Louis Joseph Amédée Cavel</i> (fils de feu Jean-Baptiste Cavel et feue Marie Marguerite Fournier) et <i>Marie Héloïse Adélaïde Irma Lematte</i> (fille de Pierre Martin Lematte et feue Firmine Victoire Brunel), célébré avec <b>dispense de consanguinité du 3ᵉ au 3ᵉ degré</b> accordée par l'évêque d'Amiens.",
    lien: "https://archives.somme.fr/ark:/58483/1j2pkq7t9nfx",
    note: "Cet acte unique relie d'un coup trois générations de notables ruraux du Santerre (G4 et G5)."
  },
  {
    idx: 11,
    src: "assets/vasseur-1851-soyecourt-lematte-lamy.jpg",
    thumb: "assets/vasseur-1851-soyecourt-lematte-lamy.jpg",
    groupe: "tilh",
    titreCourt: "Recensement Soyécourt 1851 (Lematte, Brunel & Lamy)",
    alt: "Recensement nominatif de Soyécourt 1851 : foyer Pierre Martin Lematte, Firmine Brunel, leurs trois filles et Marie Madeleine Adélaïde Lamy (76 ans, rentière)",
    cote: "AD80 6M741 · vue 17",
    legende:
      "<b>Recensement de Soyécourt (1851, rue de Vermandovillers dite rue Verte)</b> : foyer de <i>Pierre Martin Lematte (49 ans, propriétaire cultivateur)</i>, <i>Firmine Brunel (39 ans)</i>, leurs trois filles dont <i>Héloïse (10 ans)</i>, deux domestiques, et la belle-mère <b><i>Adélaïde Lamy (76 ans, rentière, née v. 1775)</i></b> — plus haut ancêtre prouvé sur acte original à Soyécourt.",
    lien: "https://archives.somme.fr/ark:/58483/nrqjvpbd3sf9",
    note: "Marie Madeleine Adélaïde Lamy décède à Soyécourt le 30 janvier 1864 à près de 89 ans (5MI_D55, vue 57)."
  }
]

export const VASSEUR_ONLINE_SOURCES: ReadonlyArray<VasseurOnlineSource> = [
  {
    label: "Archives seigneuriales de Lisbourg (1670 & 1768)",
    cote: "AD62 32 J 159 (PDF)",
    desc: "Jacques François Defebvin, lieutenant de Lisbourg (1768), mari de Marie Françoise Teneur ; Jacques Defebvin, lieutenant de Lisbourg (1670).",
    href: "http://www.ancetresdartois.com/listes/lisbourg_files/coeuilloir_de_lisbourg.pdf"
  },
  {
    label: "Bulletin administratif de l'instruction publique (1873)",
    cote: "Persée · t. 16 n° 312",
    desc: "Nomination officielle d'Augustin Vasseur, inspecteur primaire à Saint-Pol, comme directeur de l'École normale primaire de Valence.",
    href: "https://education.persee.fr/doc/baip_1254-0714_1873_num_16_312_40956"
  },
  {
    label: "Grande Chancellerie de la Légion d'honneur",
    cote: "Liste unique · detail=1555313",
    desc: "Capitaine Michel Louis Augustin Sèdes (1911 Pia – 1981 Laroque-des-Albères), Chevalier de la Légion d'honneur (décret 30/10/1963, J.O. 06/11/1963).",
    href: "https://archives.legiondhonneur.fr/rechercher/liste-unique-des-decores-publique?detail=1555313"
  },
  {
    label: "Pia d'antanys (photographie 1927/1928)",
    cote: "Mairie de Pia",
    desc: "Cliché municipal montrant Michel Sèdes jeune homme à Pia devant le café de Rosette Bessières (actuelle rue des Coquelicots).",
    href: "https://pia.fr/pia-dantanys/"
  },
  {
    label: "La Dépêche du Midi (13 nov. 2025) — Béatrice Dussarps",
    cote: "Presse · École du Louvre",
    desc: "Confirme les études en histoire de l'art et archéologie à l'École du Louvre, le travail au musée du Louvre, le livre « Les Pyrénées, en passant » (Éd. Gypaète, ISBN 978-2-37693-100-3) et la mère professeure d'art.",
    href: "https://www.ladepeche.fr/2025/11/13/une-seance-de-dedicaces-aquarellees-13049140.php"
  },
  {
    label: "Éditions Gypaète & La République des Pyrénées (2020–2024)",
    cote: "ISBN 978-2-37693-100-3",
    desc: "Notice d'auteure et portraits de presse de Béatrice Dussarps (aquarelliste, graveuse, intervenante à l'ÉSAD des Pyrénées à Pau).",
    href: "https://espace-gypaete.com/blogs/news/les-pyrenees-vues-par-beatrice-dussarps"
  },
  {
    label: "Thèses BnF — Dr Auguste (1894) & Dr Antoine Vasseur (1927)",
    cote: "BnF cb36938304h & cb326665629",
    desc: "Deux doctorats en gynécologie à 33 ans d'écart : « Kystes du canal de Nuck » (Lille, 1894) et « Amputations spontanées de la trompe et du pédicule ovarien » (Paris, 1927).",
    href: "https://catalogue.bnf.fr/ark:/12148/cb36938304h"
  },
  {
    label: "Biographie officielle du P. Jean-Marie Vasseur (PDF, 4 pages)",
    cote: "peresblancs.org · P. F. Richard",
    desc: "Récit complet par le 11ᵉ Supérieur général : 3 400 membres en 1974, accueil des vocations africaines, Sainte-Anne de Jérusalem, Fréjus (refus d'être Vicaire général) et Billère.",
    href: "https://www.peresblancs.org/Biographie_du_Pere_Jean_Marie_Vasseur.pdf"
  },
  {
    label: "Pères Blancs — Réouverture de Sainte-Anne de Jérusalem (1974–1976)",
    cote: "peresblancs.org",
    desc: "Après la fermeture du séminaire melkite en 1967 (guerre des Six-Jours), le P. Jean-Marie Vasseur et son conseil ouvrent Sainte-Anne aux sessions bibliques et retraites (oct. 1976).",
    href: "https://www.peresblancs.org/noticesjanv08.htm"
  },
  {
    label: "De Soyécourt à Wittenberg (abbé Trimbalet, 1916)",
    cote: "Gallica bpt6k6465987d",
    desc: "Témoignage imprimé sur l'invasion d'août-septembre 1914 et la déportation des civils de Soyécourt, alors que la ferme d'Alfred Cavel (maire) est la plus importante du village.",
    href: "https://gallica.bnf.fr/ark:/12148/bpt6k6465987d"
  },
  {
    label: "Insurgés républicains de décembre 1851 (Pia)",
    cote: "Commissions mixtes 1851",
    desc: "Mention de Louis Sèdes dit « Lou Midou », journalier à Pia, condamné à la déportation à Cayenne (contexte historique de Pia).",
    href: "https://jeantosti.com/histoire/1851/sx.html"
  }
]

export const VASSEUR_DOSSIERS: ReadonlyArray<VasseurDossierCard> = [
  {
    id: "dynastie-medicale",
    title: "Deux générations de médecins à Abbeville & le Carmel de la rue des Capucins",
    period: "1892–1978",
    badgeStatus: "acte",
    badgeLabel: "Lu sur acte",
    accent: "indigo",
    paragraphs: [
      "La mémoire familiale évoquait un père médecin à Arras et une « grande famille » artésienne. Les recensements d'Abbeville (1896–1936), la liste électorale de 1945 et les fiches matricules restituent une réalité plus riche encore : deux médecins successifs à Abbeville — le Dr Auguste Vasseur (1864–1939, formé à l'hôpital d'Arras et docteur à Lille en 1894) puis son fils le Dr Antoine Vasseur (1900–1978, docteur à Paris en 1927) — issus d'un directeur d'École normale originaire du Ternois.",
      "La rue des Capucins concentre à elle seule toute l'histoire familiale : le n° 9 abrite la maison du Dr Auguste (13 personnes en 1906 avec deux domestiques, voisinant un notaire, un chef de bataillon et une famille noble), le n° 14 accueille sa mère veuve Elmire Lombart en 1896, et juste en face, au n° 18 (aujourd'hui 34–36, inscrit MH), le Carmel d'Abbeville compte sa sœur Elmire (prieure) et deux de ses filles (Marie-Thérèse et Agnès), tandis que son fils Jean devient prêtre et aumônier militaire — terreau direct de la vocation du P. Jean-Marie Vasseur, 7ᵉ Supérieur général des Pères Blancs (1974–1980). Cette continuité culturelle se retrouve sur sources publiques à la génération suivante avec Michèle Sèdes (professeure d'art) et leur fille Béatrice Dussarps (École du Louvre, musée du Louvre, aquarelliste et auteure de « Les Pyrénées, en passant », Éd. Gypaète 2023)."
    ]
  },
  {
    id: "branche-sedes",
    title: "Branche Sèdes : de Pia à Laroque-des-Albères (Légion d'honneur 1963)",
    period: "1911–2018",
    badgeStatus: "officiel",
    badgeLabel: "Source officielle",
    accent: "teal",
    paragraphs: [
      "L'avis de décès de Jacques Vasseur dans L'Indépendant (9 janvier 2018) identifie l'alliance avec la famille Sèdes dans les Pyrénées-Orientales. Le père officier ayant fini sa vie à Laroque-des-Albères est le Capitaine Michel Louis Augustin Sèdes, né le 9 mai 1911 à Pia (Salanque) et décédé le 20 décembre 1981 à Laroque-des-Albères (acte n° 29).",
      "Capitaine de l'Armée de Terre (active), il est nommé Chevalier de la Légion d'honneur par décret du 30 octobre 1963 (J.O. du 6 novembre 1963, Grande Chancellerie detail=1555313) — décoration ouvrant droit aux Maisons d'éducation de la Légion d'honneur (Saint-Denis / Les Loges) pour ses descendantes.",
      "Contexte historique du foyer Sèdes de Pia (sans lien filiatif prouvé à ce stade) : en décembre 1851, un journalier pianenc du nom de Louis Sèdes, surnommé « Lou Midou », figure parmi les insurgés républicains des Pyrénées-Orientales condamnés à la déportation à Cayenne après le coup d'État de Louis-Napoléon Bonaparte (relevé des commissions mixtes de 1851, jeantosti.com)."
    ],
    bullets: [
      "Démarche 1 : copie intégrale de l'acte de décès n° 29 du 20/12/1981 (mairie de Laroque-des-Albères, librement communicable) → donne les parents de Michel Sèdes et le nom de jeune fille de son épouse.",
      "Démarche 2 : copie intégrale de l'acte de naissance du 09/05/1911 (mairie de Pia, > 100 ans) → donne la filiation et la mention marginale de mariage.",
      "Dès la réouverture des AD66 (hors ligne 503 au 5 décembre 2026), les registres paroissiaux de Pia remontent en continu de 1522 à 1902."
    ]
  },
  {
    id: "santerre-soyecourt",
    title: "Soyécourt (Santerre) : Cavel × Lematte de 1775 à la destruction de 1916",
    period: "1775–1930",
    badgeStatus: "acte",
    badgeLabel: "Lu sur acte",
    accent: "indigo",
    paragraphs: [
      "Le 13 janvier 1892, le Dr Auguste Vasseur épouse à Soyécourt Marie Firmine Gabrielle Cavel (baptisée le 30 septembre 1866 à Saint-Martial de Soyécourt). Bien que le village ait été rasé sur la ligne de front en 1916 (chutant de 565 habitants en 1836 à 41 baraques / 154 habitants en 1921), le registre paroissial de Saint-Martial, les tables décennales, la liste électorale de 1869 et les recensements (1836, 1851, 1872) permettent de prouver trois générations supplémentaires de grands propriétaires-cultivateurs.",
      "Le mariage de 1865 entre Louis Joseph Amédée Cavel et Héloïse Lematte s'accompagne d'une dispense de consanguinité du 3ᵉ au 3ᵉ degré (cousins issus de germains). Leur fils Alfred Cavel (1867–1930), frère de Gabrielle, tient la plus importante ferme du village (rue d'Estrées à Vermandovillers, employant une dizaine d'ouvriers et presque toute la jeunesse du village) et est maire de Soyécourt jusqu'en 1930, traversant les prises d'otages de 1914 (récit de l'abbé Trimbalet, De Soyécourt à Wittenberg, 1916) puis la destruction complète et la reconstruction du village."
    ]
  },
  {
    id: "artois-critique",
    title: "Remontée longue en Artois (1550–1861) & garde-fou sur les greffes nobiliaires",
    period: "1550–1861",
    badgeStatus: "indexe",
    badgeLabel: "Indexé · à relire AD62",
    accent: "gold",
    paragraphs: [
      "Étymologie : Vasseur (ou Le Vasseur) vient de l'ancien français vavasseur (bas latin vassus vassorum, « vassal d'un vassal »), statut féodal intermédiaire fixé très tôt comme patronyme — au point d'être le 3ᵉ nom le plus porté du Pas-de-Calais (il couvre donc aussi bien des roturiers que quelques lignées nobles homonymes). Sous Henri IV (1589–1610), à la naissance de Nicolas Vasseur (1609), l'Artois appartenait encore aux Pays-Bas espagnols : comme le Roussillon des Sèdes, il n'est devenu français qu'au traité des Pyrénées (1659).",
      "Premiers métiers d'Ancien Régime déjà attestés : les archives de la seigneurie de Lisbourg (AD62 32 J 159) prouvent en 1768 que Jacques François Defebvin (beau-père de Pierre François Joseph Alexis Vasseur, G6) était lieutenant de Lisbourg — magistrat et représentant local du seigneur, charge déjà tenue par Jacques Defebvin en 1670. À Équirre même, le double prénom rare « Ambroise Emmanuel » donné en 1778 au fils G5 reprend exactement celui d'Ambroise Emmanuel de Partz de Pressy, marquis d'Équirre, indice probable d'un parrainage seigneurial (à vérifier aux AD62)."
    ],
    caution:
      "Garde-fou méthodologique : une seule base (cparenty) rattache sans citer de contrat de mariage Adrienne Belval (1640–1703, G9) aux maisons nobles de Belval, Blingel, Créquy et Nedonchel, ainsi que les Defebvin aux de Bassecourt jusqu'en 1375. Plusieurs arbres indépendants donnent au contraire Adrienne Belval sans particule ni ascendance noble. Ces greffes médiévales sont donc écartées de l'arbre validé et maintenues au statut [Hypothèse / Non prouvé] jusqu'à contrôle sur contrats de mariage originaux aux AD62."
  }
]
