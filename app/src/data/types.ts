export type BadgeStatus =
  | "acte"
  | "officiel"
  | "indexe"
  | "presse"
  | "famille"
  | "hypothese"
  | "indexe-hypothese"
  | "inconnu"

export type LineageKey =
  | "all"
  | "dussarps"
  | "sousleys"
  | "gaits"
  | "victor"
  | "bernadicou"

export type DocGroup = "bearn" | "tilh" | "riviere"

export interface DocEntry {
  readonly idx: number
  readonly src: string
  readonly thumb: string
  readonly groupe: DocGroup
  readonly titreCourt: string
  readonly alt: string
  readonly cote: string
  readonly legende: string
  readonly lien: string
  readonly note?: string
  readonly registre?: string
  readonly autreRegistre?: string
}

export interface PersonRow {
  readonly k: string
  readonly v: string
  readonly s: BadgeStatus
}

export interface PersonDocRef {
  readonly idx: number
  readonly label: string
}

export interface PersonRegRef {
  readonly href: string
  readonly label: string
}

export interface PersonPlaceRef {
  readonly placeId: string
  readonly label: string
  readonly detail: string
}

export interface PersonData {
  readonly id: string
  readonly gen: string
  readonly status: BadgeStatus
  readonly lineage: Exclude<LineageKey, "all">
  readonly name: string
  readonly dates: string
  readonly rows: ReadonlyArray<PersonRow>
  readonly note?: string
  readonly missing: string
  readonly docs: ReadonlyArray<PersonDocRef>
  readonly regs: ReadonlyArray<PersonRegRef>
  readonly places: ReadonlyArray<PersonPlaceRef>
  readonly hasTrajectory: boolean
}

export interface TreeNodeText {
  readonly cls: string
  readonly x: number
  readonly y: number
  readonly text: string
}

export interface TreeNodeGeom {
  readonly id: string
  readonly ariaLabel: string
  readonly boxClass: string
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly dotClass: string
  readonly dotCx: number
  readonly dotCy: number
  readonly texts: ReadonlyArray<TreeNodeText>
}

export type MapLayerId =
  | "etatmajor"
  | "cassini"
  | "ign1950"
  | "planign"
  | "satellite"

export interface MapLayer {
  readonly id: MapLayerId
  readonly label: string
  readonly shortLabel: string
  readonly wmtsLayer: string
  readonly format: "image/jpeg" | "image/png"
  readonly maxNativeZoom: number
  readonly caption: string
  readonly ariaLabel: string
}

export interface MapPlace {
  readonly id: string
  readonly label: string
  readonly shortLabel?: string
  readonly dept: string
  readonly commune?: string
  readonly kind: "ad40" | "tilh" | "bearn" | "enquete" | "landmark" | "house"
  readonly lat: number
  readonly lon: number
  readonly specialNote?: string
  readonly houseStatus?: string
  readonly ancestorIds?: ReadonlyArray<string>
  readonly geoportailUrl?: string
  readonly remonterLeTempsUrl?: string
}

export interface VillagePhoto {
  readonly idx: number
  readonly id: string
  readonly src: string
  readonly title: string
  readonly commune: string
  readonly alt: string
  readonly caption: string
  readonly author: string
  readonly license: string
  readonly commonsUrl: string
}

export interface GeoCoord {
  readonly id: string
  readonly label: string
  readonly dept: string
  readonly lat: number
  readonly lon: number
}

export type MapViewPreset =
  | {
      readonly id: string
      readonly label: string
      readonly kind: "bounds"
      readonly bounds: readonly [readonly [number, number], readonly [number, number]]
      readonly maxZoom: number
    }
  | {
      readonly id: string
      readonly label: string
      readonly kind: "center"
      readonly lat: number
      readonly lon: number
      readonly zoom: number
    }

export interface CommuneStats {
  readonly name: string
  readonly total: number
  readonly Dessarps: number
  readonly Dussarps: number
  readonly Desarps: number
  readonly years: ReadonlyArray<string>
  readonly profs: ReadonlyArray<string>
  readonly cotes: ReadonlyArray<string>
  readonly note?: string
}

export interface YearStats {
  readonly year: number
  readonly total: number
  readonly Dessarps: number
  readonly Dussarps: number
  readonly Desarps: number
}

export interface ChronoStep {
  readonly yr: string
  readonly shortPlace: string
  readonly shortDesc: string
  readonly place: string
  readonly status: BadgeStatus
  readonly text: string
  readonly src: string
  readonly docIdx?: number
  readonly regHref?: string
}

export interface BranchLink {
  readonly label: string
  readonly docIdx?: number
  readonly href?: string
  readonly external?: boolean
}

export interface BranchDossier {
  readonly id: string
  readonly titleHtml: string
  readonly period: string
  readonly badges: ReadonlyArray<{ readonly status: BadgeStatus; readonly label: string }>
  readonly defaultOpen: boolean
  readonly paragraphs: ReadonlyArray<string>
  readonly bullets?: ReadonlyArray<string>
  readonly postParagraphs?: ReadonlyArray<string>
  readonly orderedList?: ReadonlyArray<string>
  readonly closingParagraph?: string
  readonly hypothesisBox?: ReadonlyArray<string>
  readonly links: ReadonlyArray<BranchLink>
}

export interface OpenQuestion {
  readonly title: string
  readonly badgeStatus: BadgeStatus
  readonly badgeLabel: string
  readonly bodyHtml: string
}

export interface BibEntry {
  readonly html: string
  readonly subitems?: ReadonlyArray<string>
}

export interface BibGroup {
  readonly title: string
  readonly wide?: boolean
  readonly items: ReadonlyArray<BibEntry>
}

export interface ArchiveCote {
  readonly cote: string
  readonly descHtml: string
}
