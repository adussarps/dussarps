import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { DOCS } from "../data/docs.ts"
import {
  GEO_COORD_BY_ID,
  MAP_LAYER_ORDER,
  PERSON_ANCESTRAL_HOUSES
} from "../data/maps.ts"
import {
  BADGE_LABELS,
  LINEAGE_FILTERS,
  PERSONS,
  TREE_NODES,
  getPersonsByPlace
} from "../data/tree.ts"
import type { LineageKey, MapLayerId, PersonData } from "../data/types.ts"
import {
  IgnLeafletMap,
  type LeafletMarkerSpec,
  type LeafletPathSpec,
  type LeafletViewTarget
} from "./IgnLeafletMap.ts"
import { Badge, RichText } from "./RichText.ts"
import { MapLayerIdSchema } from "./TerritoryView.ts"

const LineageSchema = Schema.Literals([
  "all",
  "dussarps",
  "sousleys",
  "gaits",
  "victor",
  "bernadicou"
])

export const TreeExplorerMessage = UiSchema.TaggedEnum({
  ClickedPerson: { personId: Schema.String },
  ClickedLineageFilter: { lineage: LineageSchema },
  ClickedPlaceFilter: { placeId: Schema.String },
  ClearedPlaceFilter: {},
  ClickedMiniMapLayer: { layerId: MapLayerIdSchema },
  ClickedOpenBigMap: { placeId: Schema.String },
  ClickedOpenHouseAerial: { houseId: Schema.String },
  ClickedDocument: { docIdx: Schema.Number },
  ClickedAllDocuments: {}
})

export const TreeExplorerEvents = UiSchema.TaggedEnum({
  SelectedPerson: { personId: Schema.String },
  RequestedOpenDoc: { docIdx: Schema.Number, docList: Schema.Array(Schema.Number) },
  RequestedOpenDocumentsTab: {},
  RequestedOpenTerritoryPlace: {
    placeId: Schema.String,
    layerId: MapLayerIdSchema
  }
})

const TreeExplorerDef = Html.component({
  name: "TreeExplorer",
  props: Schema.Struct({
    selectedPersonId: Schema.String
  }),
  model: Schema.Struct({
    lineageFilter: LineageSchema,
    placeFilter: Schema.NullOr(Schema.String),
    miniMapLayer: MapLayerIdSchema
  }),
  message: TreeExplorerMessage,
  events: TreeExplorerEvents
})

const GEN_LABELS: ReadonlyArray<{ readonly label: string; readonly y: number }> = [
  { label: "G11", y: 58 },
  { label: "G10", y: 166 },
  { label: "G9", y: 274 },
  { label: "G8", y: 383 },
  { label: "G7", y: 495 },
  { label: "G6", y: 622 },
  { label: "G5", y: 754 },
  { label: "G4", y: 887 },
  { label: "G3", y: 1011 },
  { label: "G2", y: 1109 }
]

const TREE_PATHS: ReadonlyArray<{ readonly cls: string; readonly d: string }> = [
  { cls: "link", d: "M723 96 V122" },
  { cls: "link", d: "M723 204 V230" },
  { cls: "link", d: "M723 312 V338" },
  { cls: "link", d: "M1286 422 V450" },
  { cls: "link", d: "M1286 534 V574" },
  { cls: "link", d: "M1286 664 V704" },
  { cls: "link", d: "M1286 798 V838" },
  { cls: "link-hyp", d: "M1286 930 V948 H671 V966" },
  { cls: "link-idx", d: "M125 312 V338" },
  { cls: "link-idx", d: "M125 422 V450" },
  { cls: "link-idx", d: "M309 422 V450" },
  { cls: "link-idx", d: "M723 422 V450" },
  { cls: "link", d: "M208 492 H226" },
  { cls: "link", d: "M217 492 V550 H125 V574" },
  { cls: "link", d: "M495 534 V550 H309 V574" },
  { cls: "link", d: "M723 534 V562 H495 V574" },
  { cls: "link", d: "M208 619 H226" },
  { cls: "link", d: "M578 619 H596" },
  { cls: "link", d: "M217 619 V684 H233 V704" },
  { cls: "link", d: "M587 619 V684 H493 V704" },
  { cls: "link", d: "M871 664 V704" },
  { cls: "link", d: "M1053 664 V704" },
  { cls: "link", d: "M346 751 H380" },
  { cls: "link", d: "M363 751 V838" },
  { cls: "link", d: "M962 798 V818 H657 V838" },
  { cls: "link", d: "M486 884 H534" },
  { cls: "link", d: "M510 884 V948 H349 V966" },
  { cls: "link", d: "M486 1008 H534" },
  { cls: "link-d", d: "M510 1008 V1080" }
]

const UNION_TAGS: ReadonlyArray<{ readonly x: number; readonly y: number }> = [
  { x: 217, y: 484 },
  { x: 217, y: 611 },
  { x: 587, y: 611 },
  { x: 363, y: 743 },
  { x: 510, y: 876 },
  { x: 510, y: 1000 }
]

interface MiniPoint {
  readonly placeId: string
  readonly label: string
  readonly detail: string
  readonly lat: number
  readonly lon: number
  readonly stepIndex: number
}

const buildMiniMapData = (
  person: PersonData,
  activePlaceFilter: string | null
): {
  readonly markers: ReadonlyArray<LeafletMarkerSpec>
  readonly paths: ReadonlyArray<LeafletPathSpec>
  readonly viewTarget: LeafletViewTarget
  readonly primaryPlaceId: string
} => {
  const points: Array<MiniPoint> = []
  for (let i = 0; i < person.places.length; i++) {
    const pl = person.places[i]!
    const geo = GEO_COORD_BY_ID.get(pl.placeId)
    if (geo !== undefined) {
      points.push({
        placeId: pl.placeId,
        label: pl.label,
        detail: pl.detail,
        lat: geo.lat,
        lon: geo.lon,
        stepIndex: i + 1
      })
    }
  }

  const markers: Array<LeafletMarkerSpec> = points.map((pt, idx) => {
    const isActive = activePlaceFilter === pt.placeId
    const isLast = idx === points.length - 1
    const base: LeafletMarkerSpec = {
      key: pt.placeId,
      lat: pt.lat,
      lon: pt.lon,
      label: pt.label,
      shape: "pin",
      radius: 8,
      fillColor: isLast || points.length === 1 ? "#8c3a2b" : "#9a7b4f",
      fillOpacity: 1,
      strokeColor: "#fcf9f3",
      strokeWeight: 2,
      tooltip: `${pt.label} · ${pt.detail}`,
      selected: isActive,
      permanentLabel: true
    }
    return points.length > 1
      ? { ...base, stepText: String(pt.stepIndex) }
      : base
  })

  const paths: Array<LeafletPathSpec> =
    person.hasTrajectory && points.length > 1
      ? points.slice(0, -1).map((from, i) => {
          const to = points[i + 1]!
          return {
            fromLat: from.lat,
            fromLon: from.lon,
            toLat: to.lat,
            toLon: to.lon,
            curveSign: i % 2 === 0 ? 1 : -1
          }
        })
      : []

  let viewTarget: LeafletViewTarget
  if (points.length === 0) {
    viewTarget = {
      id: `person:${person.id}`,
      kind: "center",
      lat: 43.5753,
      lon: -0.836,
      zoom: 12
    }
  } else if (points.length === 1) {
    const pt = points[0]!
    viewTarget = {
      id: `person:${person.id}`,
      kind: "center",
      lat: pt.lat,
      lon: pt.lon,
      zoom: 13
    }
  } else {
    let minLat = points[0]!.lat
    let maxLat = points[0]!.lat
    let minLon = points[0]!.lon
    let maxLon = points[0]!.lon
    for (const pt of points) {
      if (pt.lat < minLat) minLat = pt.lat
      if (pt.lat > maxLat) maxLat = pt.lat
      if (pt.lon < minLon) minLon = pt.lon
      if (pt.lon > maxLon) maxLon = pt.lon
    }
    viewTarget = {
      id: `person:${person.id}`,
      kind: "bounds",
      bounds: [
        [minLat, minLon],
        [maxLat, maxLon]
      ],
      padding: 40,
      maxZoom: 13
    }
  }

  const primaryPlaceId =
    activePlaceFilter ?? points[0]?.placeId ?? "Tilh"

  return { markers, paths, viewTarget, primaryPlaceId }
}

const renderMiniMap = TreeExplorerDef.fragment(
  (
    h,
    person: PersonData,
    activePlaceFilter: string | null,
    miniMapLayer: MapLayerId
  ) => {
    const mm = buildMiniMapData(person, activePlaceFilter)

    return h.div.class("dossier-block", "minimap-block").children(
      h.div.class("dossier-block-head").children(
        h.h3.class("dossier-block-title").children("Où ils ont vécu"),
        h.button
          .class("minimap-expand-btn")
          .attrs({
            type: "button",
            "aria-label": `Ouvrir ${mm.primaryPlaceId} sur la grande carte interactive`
          })
          .on(
            "click",
            TreeExplorerMessage.ClickedOpenBigMap({
              placeId: mm.primaryPlaceId
            })
          )
          .children("Ouvrir en grand")
      ),
      h.div
        .class("minimap-layers")
        .attrs({
          role: "group",
          "aria-label": "Changer le fond de la mini-carte IGN"
        })
        .children(
          ...MAP_LAYER_ORDER.map((layer) => {
            const active = miniMapLayer === layer.id
            return h.button
              .class("minimap-layer-btn", active && "is-active")
              .attrs({
                type: "button",
                "aria-pressed": active ? "true" : "false"
              })
              .on(
                "click",
                TreeExplorerMessage.ClickedMiniMapLayer({ layerId: layer.id })
              )
              .children(layer.shortLabel)
          })
        ),
      h.div.class("minimap-frame").children(
        IgnLeafletMap(h)
          .class("ign-map-el", "ign-map-mini")
          .attrs({
            role: "region",
            "aria-label": `Carte IGN navigable des lieux de vie de ${person.name}`
          })
          .layer(miniMapLayer)
          .overlayLayer("")
          .overlayOpacity(100)
          .markersJson(JSON.stringify(mm.markers))
          .pathsJson(JSON.stringify(mm.paths))
          .viewTargetJson(JSON.stringify(mm.viewTarget))
          .showScale(false)
          .on("place-select", ({ key }) =>
            TreeExplorerMessage.ClickedPlaceFilter({ placeId: key })
          )
      ),
      h.div.class("place-pills").children(
        ...person.places.map((pl, idx) => {
          const isActive = activePlaceFilter === pl.placeId
          const count = getPersonsByPlace(pl.placeId).length
          return h.button
            .class("place-pill", isActive && "is-active")
            .attrs({
              type: "button",
              "aria-pressed": isActive ? "true" : "false",
              title: `Cliquer pour surligner les ${count} ancêtres liés à ${pl.label} dans l'arbre`
            })
            .on(
              "click",
              TreeExplorerMessage.ClickedPlaceFilter({ placeId: pl.placeId })
            )
            .children(
              person.places.length > 1 &&
                h.span.class("place-step").children(String(idx + 1)),
              h.span.class("place-pill-main").children(
                h.b.children(pl.label),
                " · ",
                pl.detail
              ),
              h.span.class("place-pill-count").children(`${count}`)
            )
        })
      ),
      h.p.class("place-pills-hint").children(
        "Glisser et zoomer la carte librement ; cliquer une commune éclaire dans l'arbre tous les ancêtres qui y ont vécu."
      ),
      (() => {
        const houses = PERSON_ANCESTRAL_HOUSES[person.id]
        if (houses === undefined || houses.length === 0) return false
        return h.div.class("house-aerial-list").children(
          ...houses.map((hl, idx) =>
            h.button
              .class("house-aerial-btn")
              .attrs({
                type: "button",
                "data-house-aerial": hl.houseId,
                "aria-label": `Voir ${hl.label} en vue aérienne IGN (zoom 17)`
              })
              .on(
                "click",
                TreeExplorerMessage.ClickedOpenHouseAerial({
                  houseId: hl.houseId
                })
              )
              .children(
                h.span.class("house-aerial-kicker").children(
                  idx === 0
                    ? "Voir la maison en vue aérienne"
                    : "Autre maison en vue aérienne"
                ),
                h.span.class("house-aerial-name").children(hl.label)
              )
          )
        )
      })()
    )
  }
)

const renderAssociatedDocs = TreeExplorerDef.fragment(
  (h, person: PersonData) => {
    const linkedDocs = person.docs
      .map((ref) => {
        const doc = DOCS[ref.idx]
        return doc ? { ref, doc } : undefined
      })
      .filter((x): x is NonNullable<typeof x> => x !== undefined)

    return h.div.class("dossier-block", "docs-block").children(
      h.div.class("dossier-block-head").children(
        h.h3.class("dossier-block-title").children(
          linkedDocs.length > 0
            ? `Documents originaux (${linkedDocs.length})`
            : "Sources & registres"
        )
      ),
      linkedDocs.length > 0
        ? h.div.class("dossier-thumbs").children(
            ...linkedDocs.map(({ ref, doc }) =>
              h.button
                .class("dossier-thumb-card")
                .attrs({
                  type: "button",
                  "aria-label": `Ouvrir en grand : ${ref.label} (${doc.cote})`
                })
                .on("click", TreeExplorerMessage.ClickedDocument({ docIdx: ref.idx }))
                .children(
                  h.span.class("dossier-thumb-img-wrap").children(
                    h.img.attrs({
                      src: doc.thumb,
                      alt: doc.alt,
                      loading: "lazy",
                      decoding: "async"
                    })
                  ),
                  h.span.class("dossier-thumb-meta").children(
                    h.span.class("dossier-thumb-label").children(ref.label),
                    h.code.class("dossier-thumb-cote").children(doc.cote)
                  )
                )
            )
          )
        : h.p.class("dossier-no-thumbs").children(
            "Les pièces de cette génération sont citées ci-dessus par leur cote AD64 ou AD40. Les 29 actes numérisés et commentés restent accessibles en un clic."
          ),
      h.div.class("dossier-actions").children(
        ...person.regs.map((reg) =>
          h.a
            .class("btn-link", "secondary")
            .attrs({ href: reg.href })
            .children(`Feuilleter : ${reg.label}`)
        ),
        linkedDocs.length === 0 &&
          h.button
            .class("btn-link")
            .attrs({ type: "button" })
            .on("click", TreeExplorerMessage.ClickedAllDocuments())
            .children("Explorer les 29 actes originaux")
      )
    )
  }
)

export const TreeExplorer = TreeExplorerDef.make({
  init: () => ({
    lineageFilter: "all" as LineageKey,
    placeFilter: null,
    miniMapLayer: "etatmajor" as MapLayerId
  }),
  update: {
    ClickedPerson: ($, { personId }) =>
      $.emit(TreeExplorerEvents.SelectedPerson({ personId })),
    ClickedLineageFilter: ($, { lineage }) =>
      $.evolve({ lineageFilter: lineage }),
    ClickedPlaceFilter: ($, { placeId }) =>
      $.evolve({
        placeFilter: (current) => (current === placeId ? null : placeId)
      }),
    ClearedPlaceFilter: ($) => $.evolve({ placeFilter: null }),
    ClickedMiniMapLayer: ($, { layerId }) =>
      $.evolve({ miniMapLayer: layerId }),
    ClickedOpenBigMap: ($, { placeId }) =>
      $.emit(
        TreeExplorerEvents.RequestedOpenTerritoryPlace({
          placeId,
          layerId: $.model.miniMapLayer
        })
      ),
    ClickedOpenHouseAerial: ($, { houseId }) =>
      $.emit(
        TreeExplorerEvents.RequestedOpenTerritoryPlace({
          placeId: houseId,
          layerId: "satellite"
        })
      ),
    ClickedDocument: ($, { docIdx }) => {
      const person = PERSONS[$.props.selectedPersonId]
      const personDocs = person?.docs.map((d) => d.idx) ?? []
      const docList =
        personDocs.length > 0 && personDocs.includes(docIdx)
          ? personDocs
          : DOCS.map((d) => d.idx)
      return $.emit(TreeExplorerEvents.RequestedOpenDoc({ docIdx, docList }))
    },
    ClickedAllDocuments: ($) =>
      $.emit(TreeExplorerEvents.RequestedOpenDocumentsTab())
  },
  view: (h, model) => {
    const selectedId = h.props.selectedPersonId
    const person = PERSONS[selectedId] ?? PERSONS["georges-1926"]!
    const activePlace = model.placeFilter
    const placeMatches = activePlace
      ? new Set(getPersonsByPlace(activePlace).map((p) => p.id))
      : null
    const placeMatchCount = placeMatches ? placeMatches.size : 0

    return h.div.class("view-tree").children(
      h.header.class("hero-header", "wrap").children(
        h.div.class("kicker").children("Inventaire généalogique · Landes & Béarn"),
        h.h1.children("Dussarps"),
        h.p.class("lede").children(
          "Vingt-neuf documents d'archives, de 1729 à 2014. Onze générations retracées (1690–2022) entre Ossages, Tilh, Mouscardès, Arsague, Pomarez et le Béarn — prouvées sur actes lus jusqu'en 1690 côté Sousleys (Bonnut, maison Arnauton) et jusqu'à la sixième génération côté Gaïts × Dubroca, prolongées par index croisés côté Dussarps (1752) — et 206 individus recensés dans les Landes."
        ),
        h.aside
          .class("name-note")
          .attrs({ "aria-label": "Origine du nom" })
          .children(
            h.p.children(
              h.b.children("Le nom. "),
              "Formé en gascon sur la préposition de maison ",
              h.i.children("de"),
              " et un lieu-dit ",
              h.i.children("Sarps"),
              " (attesté à Tilh en 1690\u00a0: ",
              h.i.children("de Sarps"),
              " / ",
              h.i.children("Desarps"),
              "), puis soudé sous les formes ",
              h.i.children("Desarps"),
              ", ",
              h.i.children("Dessarps"),
              " et ",
              h.i.children("Dussarps"),
              ". Étymologie de la racine ",
              h.i.children("sarp(s)"),
              " non tranchée\u00a0: probablement un lieu défriché (gascon ",
              h.i.children("sarpar"),
              ", du latin ",
              h.i.children("sarpere"),
              ", «\u00a0tailler, essarter\u00a0») ou «\u00a0au pied du taillis\u00a0» (substrat aquitain ",
              h.i.children("sarri-pe"),
              ", selon M.\u00a0Grosclaude et J.\u2011F.\u00a0Le\u00a0Nail)."
            )
          ),
        h.div.class("header-metrics").children(
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("11 générations"),
            h.span.class("metric-lbl").children("1690–2022 (30 nœuds)")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("29 actes"),
            h.span.class("metric-lbl").children("originaux commentés")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("206 recensés"),
            h.span.class("metric-lbl").children("AD40 · 22 communes")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("837 vues"),
            h.span.class("metric-lbl").children("8 registres complets")
          )
        )
      ),
      h.section.class("wrap", "tree-section").children(
        h.div.class("tree-section-head").children(
          h.div.children(
            h.h2.children("L'arbre, les lieux et les actes"),
            h.p.class("sub").children(
              "Cliquer un ancêtre affiche son portrait documentaire, la carte IGN des communes où il a vécu et les miniatures cliquables de ses actes originaux."
            )
          )
        ),
        h.div.class("tree-toolbar").children(
          h.div
            .class("filter-pills")
            .attrs({ role: "group", "aria-label": "Mettre en valeur une lignée" })
            .children(
              ...LINEAGE_FILTERS.map((f) => {
                const active = model.lineageFilter === f.key
                return h.button
                  .class("filter-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-pressed": active ? "true" : "false"
                  })
                  .on(
                    "click",
                    TreeExplorerMessage.ClickedLineageFilter({ lineage: f.key })
                  )
                  .children(f.label)
              })
            ),
          activePlace !== null &&
            h.div.class("active-place-banner").children(
              h.span.class("active-place-text").children(
                "Commune éclairée : ",
                h.b.children(activePlace),
                ` (${placeMatchCount} ${placeMatchCount > 1 ? "ancêtres" : "ancêtre"})`
              ),
              h.button
                .class("btn-link", "secondary", "btn-sm")
                .attrs({ type: "button" })
                .on("click", TreeExplorerMessage.ClearedPlaceFilter())
                .children("Réinitialiser le filtre lieu")
            )
        ),
        h.div.class("tree-layout").children(
          h.div.class("tree-frame").children(
            h.div.class("tree-scroll").children(
              h.svg
                .class("tree")
                .attrs({
                  viewBox: "0 0 1426 1146",
                  role: "group",
                  "aria-label":
                    "Arbre généalogique interactif sur onze générations, de 1690 à 2022, trente nœuds"
                })
                .children(
                  ...GEN_LABELS.map((g) =>
                    h.svgText
                      .class("gen-lbl")
                      .attrs({ x: "8", y: String(g.y) })
                      .children(g.label)
                  ),
                  h.svgText
                    .class("gen-note")
                    .attrs({ x: "1414", y: "34", "text-anchor": "end" })
                    .children("Cadre plein · filiation prouvée sur acte lu"),
                  h.svgText
                    .class("gen-note")
                    .attrs({ x: "1414", y: "50", "text-anchor": "end" })
                    .children("Cadre sépia · indexation croisée (original à vérifier)"),
                  h.svgText
                    .class("gen-note")
                    .attrs({ x: "1414", y: "66", "text-anchor": "end" })
                    .children("Cadre pointillé (?) · hypothèse de raccordement (acte 1950)"),
                  h.line.class("gen-sep").attrs({
                    x1: "42",
                    y1: "436",
                    x2: "396",
                    y2: "436"
                  }),
                  h.rect.class("branch-group").attrs({
                    x: "1158",
                    y: "286",
                    width: "256",
                    height: "524",
                    rx: "3"
                  }),
                  h.svgText
                    .class("branch-group-lbl")
                    .attrs({ x: "1286", y: "305", "text-anchor": "middle" })
                    .children("Souche Bernadicou — actes AD64"),
                  h.svgText
                    .class("branch-group-sub")
                    .attrs({ x: "1286", y: "321", "text-anchor": "middle" })
                    .children("raccordement G3→G4 hypothétique"),
                  ...TREE_PATHS.map((p) =>
                    h.path.class(p.cls).attrs({ d: p.d })
                  ),
                  h.svgText
                    .class("hyp-lbl")
                    .attrs({ x: "974", y: "928", "text-anchor": "middle" })
                    .children("Hypothèse · acte 1950 à confirmer"),
                  h.circle.class("hyp-badge-bg").attrs({
                    cx: "974",
                    cy: "948",
                    r: "11"
                  }),
                  h.svgText
                    .class("hyp-badge-q")
                    .attrs({ x: "974", y: "952.5", "text-anchor": "middle" })
                    .children("?"),
                  ...UNION_TAGS.map((u) =>
                    h.svgText
                      .class("tag")
                      .attrs({
                        x: String(u.x),
                        y: String(u.y),
                        "text-anchor": "middle"
                      })
                      .children("×")
                  ),
                  ...TREE_NODES.map((node) => {
                    const pData = PERSONS[node.id]
                    const isSelected = node.id === selectedId
                    const isPlaceMatch = placeMatches !== null && placeMatches.has(node.id)
                    const isLineageMatch =
                      model.lineageFilter === "all" ||
                      pData?.lineage === model.lineageFilter
                    const isDimmed =
                      (placeMatches !== null && !isPlaceMatch && !isSelected) ||
                      (placeMatches === null &&
                        model.lineageFilter !== "all" &&
                        !isLineageMatch &&
                        !isSelected)

                    return h.g
                      .class(
                        "tree-node",
                        isSelected && "is-selected",
                        isPlaceMatch && "is-place-match",
                        isDimmed && "is-dimmed"
                      )
                      .attrs({
                        "data-person": node.id,
                        role: "button",
                        tabindex: "0",
                        "aria-pressed": isSelected ? "true" : "false",
                        "aria-label": node.ariaLabel
                      })
                      .on(
                        "click",
                        TreeExplorerMessage.ClickedPerson({ personId: node.id })
                      )
                      .on(
                        "keydown",
                        ({ key }) =>
                          key === "Enter" || key === " "
                            ? TreeExplorerMessage.ClickedPerson({ personId: node.id })
                            : undefined,
                        { preventDefault: true }
                      )
                      .children(
                        h.rect.class(node.boxClass).attrs({
                          x: String(node.x),
                          y: String(node.y),
                          width: String(node.width),
                          height: String(node.height),
                          rx: "2.5"
                        }),
                        h.rect.class("accent-bar").attrs({
                          x: String(node.x),
                          y: String(node.y),
                          width: "4",
                          height: String(node.height),
                          rx: "1"
                        }),
                        h.circle.class(node.dotClass).attrs({
                          cx: String(node.dotCx),
                          cy: String(node.dotCy),
                          r: "3.5"
                        }),
                        ...node.texts.map((t) =>
                          h.svgText
                            .class(t.cls)
                            .attrs({
                              x: String(t.x),
                              y: String(t.y),
                              "text-anchor": "middle"
                            })
                            .children(t.text)
                        )
                      )
                  })
                )
            ),
            h.div.class("tree-legend").children(
              h.span.children(
                h.i.class("swatch-box", "acte"),
                "Acte lu / Source officielle (G3–G7 ; G8–G11 Bonnut ; G5–G8 souche Bernadicou)"
              ),
              h.span.children(
                h.i.class("swatch-box", "indexe"),
                "Indexé — non vérifié sur acte (G8–G9 Ossages)"
              ),
              h.span.children(
                h.i.class("swatch-box", "hypothese"),
                "Hypothèse (?) — raccordement G3→G4 à confirmer (acte 1950)"
              ),
              h.span.children(
                h.i.class("swatch-box", "inconnu"),
                "Non identifié ou non publié"
              )
            ),
            h.p.class("tree-social-note").children(
              h.b.children("Endogamie de voisinage et homogamie sociale. "),
              "Toutes les branches documentées convergent sur un rayon d'une quinzaine de kilomètres (",
              h.b.children("Ossages, Tilh, Mouscardès, Estibeaux, Pomarez, Bonnut"),
              "), où les mêmes patronymes alliés (",
              h.i.children("Guichemerre"),
              ", ",
              h.i.children("Peyrucaing"),
              ", ",
              h.i.children("Dubrasquet"),
              ", ",
              h.i.children("Bienabe"),
              ", ",
              h.i.children("Ducasse"),
              ", ",
              h.i.children("Sousleys"),
              ") reparaissent des deux côtés de l'arbre. Ce recoupement ne tient pas à un nombre infime de familles (Tilh seul compte plus de 1 000 habitants et 260 ménages en 1921), mais à un mariage de voisinage dans l'aire des marchés locaux et entre foyers de cultivateurs et métayers partageant la même condition."
            )
          ),
          h.aside
            .class("dossier")
            .attrs({
              "aria-live": "polite",
              "aria-label": `Fiche documentaire : ${person.name}`
            })
            .children(
              h.div.class("dossier-block", "portrait-block").children(
                h.div.class("dossier-top").children(
                  h.span.class("dossier-gen").children(person.gen),
                  Badge(h, person.status, BADGE_LABELS[person.status])
                ),
                h.h2.class("dossier-name").children(person.name),
                h.p.class("dossier-dates").children(person.dates),
                h.ul.class("dossier-list").children(
                  ...person.rows.map((row) =>
                    h.li.children(
                      h.div.class("dossier-row-head").children(
                        h.span.class("dossier-k").children(row.k),
                        Badge(h, row.s, BADGE_LABELS[row.s])
                      ),
                      h.div.class("dossier-v").children(RichText(h, row.v))
                    )
                  )
                ),
                person.note !== undefined &&
                  h.p.class("dossier-note").children(RichText(h, person.note)),
                h.p.class("dossier-miss").children(
                  h.strong.children("À vérifier : "),
                  RichText(h, person.missing)
                )
              ),
              renderMiniMap(h, person, activePlace, model.miniMapLayer),
              renderAssociatedDocs(h, person)
            )
        )
      )
    )
  }
})
