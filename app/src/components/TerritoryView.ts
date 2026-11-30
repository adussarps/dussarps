import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import {
  CHRONO,
  COMMUNES,
  COMMUNE_BY_NAME,
  TOP6_NAMES,
  YEARS_DATA
} from "../data/census.ts"
import { DOCS } from "../data/docs.ts"
import { MAP_LAYERS, MAP_LAYER_ORDER, MAP_PLACES } from "../data/maps.ts"
import { BADGE_LABELS, getPersonsByPlace } from "../data/tree.ts"
import type { CommuneStats, MapLayerId, MapPlace } from "../data/types.ts"
import { Badge, RichText } from "./RichText.ts"

const GraphieFilterSchema = Schema.Literals([
  "all",
  "Dessarps",
  "Dussarps",
  "Desarps"
])

type GraphieFilter = typeof GraphieFilterSchema.Type

const MapLayerIdSchema = Schema.Literals([
  "etatmajor",
  "cassini",
  "ign1950",
  "planign",
  "zoom"
])

export const TerritoryViewMessage = UiSchema.TaggedEnum({
  ClickedGraphieFilter: { filter: GraphieFilterSchema },
  ClickedMapLayer: { layerId: MapLayerIdSchema },
  ClickedMapPlace: { placeId: Schema.String },
  ClickedExpandMap: {},
  ClickedChronoStep: { index: Schema.Number },
  ClickedPersonJump: { personId: Schema.String },
  ClickedDocJump: { docIdx: Schema.Number }
})

export const TerritoryViewEvents = UiSchema.TaggedEnum({
  RequestedJumpPerson: { personId: Schema.String },
  RequestedOpenDoc: { docIdx: Schema.Number, docList: Schema.Array(Schema.Number) },
  RequestedOpenMap: { layerId: MapLayerIdSchema }
})

const TerritoryViewDef = Html.component({
  name: "TerritoryView",
  model: Schema.Struct({
    graphie: GraphieFilterSchema,
    layerId: MapLayerIdSchema,
    selectedPlaceId: Schema.String,
    chronoIndex: Schema.Number
  }),
  message: TerritoryViewMessage,
  events: TerritoryViewEvents
})

const countForFilter = (c: CommuneStats, filter: GraphieFilter): number =>
  filter === "all" ? c.total : c[filter]

const dominantColor = (
  c: CommuneStats,
  filter: GraphieFilter
): { readonly fill: string; readonly stroke: string } => {
  if (filter === "Dessarps") return { fill: "#9a7b4f", stroke: "#5c4524" }
  if (filter === "Dussarps") return { fill: "#8c3a2b", stroke: "#571f15" }
  if (filter === "Desarps") return { fill: "#495a63", stroke: "#263238" }
  if (c.Dussarps > c.Dessarps) return { fill: "#8c3a2b", stroke: "#571f15" }
  return { fill: "#9a7b4f", stroke: "#5c4524" }
}

const mapRadius = (count: number, isZoom: boolean): number => {
  const scale = isZoom ? 1.2 : 1
  if (count <= 0) return 11 * scale
  return Math.max(12, Math.min(36, 9 + Math.sqrt(count) * 3.7)) * scale
}

const renderMapPanel = TerritoryViewDef.fragment(
  (h, place: MapPlace, graphie: GraphieFilter) => {
    const stats = COMMUNE_BY_NAME.get(place.id)
    const ancestors = getPersonsByPlace(place.id)

    return h.div.class("map-panel").attrs({ "aria-live": "polite" }).children(
      h.div.class("map-panel-head").children(
        h.div.children(
          h.h4.children(place.label),
          h.span.class("map-panel-dept").children(place.dept)
        ),
        stats !== undefined
          ? h.span.class("badge", "indexe").children(
              `${countForFilter(stats, graphie)} ${countForFilter(stats, graphie) > 1 ? "recensés" : "recensé"} (AD40)`
            )
          : place.kind === "tilh"
            ? h.span.class("badge", "acte").children("0 index AD40 · 10 lues 1819")
            : place.kind === "landmark"
              ? h.span.class("badge", "presse").children("Caverie 1720–1803")
              : h.span.class("badge", "officiel").children("Hors index AD40")
      ),
      stats !== undefined &&
        h.div.class("map-panel-stats").children(
          h.span.class("stat-chip", "des").children(
            h.b.children(String(stats.Dessarps)),
            " Dessarps"
          ),
          h.span.class("stat-chip", "dus").children(
            h.b.children(String(stats.Dussarps)),
            " Dussarps"
          ),
          stats.Desarps > 0 &&
            h.span.class("stat-chip", "ds").children(
              h.b.children(String(stats.Desarps)),
              " Desarps"
            ),
          h.span.class("map-panel-years").children(
            `Recensements : ${stats.years.join(", ")}`
          )
        ),
      stats !== undefined && stats.note !== undefined
        ? h.p.class("map-panel-note").children(stats.note)
        : place.specialNote !== undefined &&
          h.p.class("map-panel-note").children(RichText(h, place.specialNote)),
      stats !== undefined &&
        place.specialNote !== undefined &&
        h.p.class("map-panel-extra").children(RichText(h, place.specialNote)),
      stats !== undefined &&
        stats.profs.length > 0 &&
        h.p.class("map-panel-meta").children(
          h.b.children("Professions relevées : "),
          stats.profs.join(", "),
          " · ",
          h.b.children("Cotes : "),
          stats.cotes.join(", ")
        ),
      ancestors.length > 0 &&
        h.div.class("map-panel-ancestors").children(
          h.div.class("map-panel-ancestors-head").children(
            h.b.children(
              `Ancêtres de l'arbre attestés à ${place.label} (${ancestors.length})`
            ),
            h.span.children("Cliquer pour ouvrir la fiche dans l'arbre")
          ),
          h.div.class("ancestor-chips").children(
            ...ancestors.map((p) => {
              const placeInfo = p.places.find((pl) => pl.placeId === place.id)
              return h.button
                .class("ancestor-chip")
                .attrs({ type: "button" })
                .on(
                  "click",
                  TerritoryViewMessage.ClickedPersonJump({ personId: p.id })
                )
                .children(
                  h.span.class("ancestor-chip-name").children(p.name),
                  placeInfo !== undefined &&
                    h.span.class("ancestor-chip-detail").children(
                      placeInfo.detail
                    )
                )
            })
          )
        )
    )
  }
)

export const TerritoryView = TerritoryViewDef.make({
  init: () => ({
    graphie: "all" as GraphieFilter,
    layerId: "etatmajor" as MapLayerId,
    selectedPlaceId: "Tilh",
    chronoIndex: 0
  }),
  update: {
    ClickedGraphieFilter: ($, { filter }) => $.evolve({ graphie: filter }),
    ClickedMapLayer: ($, { layerId }) => {
      const nextLayer = MAP_LAYERS[layerId]
      const currentPlace = MAP_PLACES.find(
        (p) => p.id === $.model.selectedPlaceId
      )
      const keepSelected =
        currentPlace !== undefined &&
        (nextLayer.view === "zoom"
          ? currentPlace.inZoom
          : currentPlace.inOverview)
      return $.evolve({
        layerId,
        selectedPlaceId: keepSelected
          ? $.model.selectedPlaceId
          : nextLayer.view === "zoom"
            ? "Tilh"
            : "Ossages"
      })
    },
    ClickedMapPlace: ($, { placeId }) => $.evolve({ selectedPlaceId: placeId }),
    ClickedExpandMap: ($) =>
      $.emit(TerritoryViewEvents.RequestedOpenMap({ layerId: $.model.layerId })),
    ClickedChronoStep: ($, { index }) => $.evolve({ chronoIndex: index }),
    ClickedPersonJump: ($, { personId }) =>
      $.emit(TerritoryViewEvents.RequestedJumpPerson({ personId })),
    ClickedDocJump: ($, { docIdx }) =>
      $.emit(
        TerritoryViewEvents.RequestedOpenDoc({
          docIdx,
          docList: DOCS.map((d) => d.idx)
        })
      )
  },
  view: (h, model) => {
    const layer = MAP_LAYERS[model.layerId]
    const isZoom = layer.view === "zoom"
    const visiblePlaces = MAP_PLACES.filter((p) =>
      isZoom ? p.inZoom : p.inOverview
    )
    const selectedPlace =
      MAP_PLACES.find((p) => p.id === model.selectedPlaceId) ?? MAP_PLACES[0]!

    // Filtered census totals
    const totalAll = COMMUNES.reduce((acc, c) => acc + c.total, 0)
    const filteredList = COMMUNES.map((c) => ({
      commune: c,
      count: countForFilter(c, model.graphie)
    }))
      .filter((item) => item.count > 0)
      .sort((a, b) => b.count - a.count || a.commune.name.localeCompare(b.commune.name))

    const activeTotal = filteredList.reduce((acc, item) => acc + item.count, 0)
    const activePct = Math.round((activeTotal / totalAll) * 100)
    const maxCommuneCount = filteredList[0]?.count ?? 1

    const yearRows = YEARS_DATA.map((row) => ({
      y: String(row.year),
      count:
        model.graphie === "all"
          ? row.Dessarps + row.Dussarps + row.Desarps
          : row[model.graphie]
    }))
    const maxYearCount = Math.max(1, ...yearRows.map((r) => r.count))

    const top6 = TOP6_NAMES.map((name) => COMMUNE_BY_NAME.get(name)).filter(
      (c): c is CommuneStats => c !== undefined
    )

    const mappedIds = new Set(MAP_PLACES.map((p) => p.id))
    const chronoStep = CHRONO[model.chronoIndex] ?? CHRONO[0]!

    const filterBtns: ReadonlyArray<{
      readonly key: GraphieFilter
      readonly label: string
    }> = [
      { key: "all", label: "Toutes (206)" },
      { key: "Dessarps", label: "Dessarps (129)" },
      { key: "Dussarps", label: "Dussarps (72)" },
      { key: "Desarps", label: "Desarps (5)" }
    ]

    return h.div.class("view-territory").children(
      h.section.class("wrap", "territory-section").children(
        h.div.class("view-intro").children(
          h.div.class("kicker").children("Géographie & onomastique · Landes & Béarn"),
          h.h2.children("Cartes géoréférencées et graphies"),
          h.p.class("sub").children(
            "206 individus relevés dans l'index collaboratif des recensements des Landes (1807–1936, sur un fonds couvrant 1793–1936), répartis sur 22 communes. Filtrer par graphie met en évidence le partage géographique entre Bas-Adour et Chalosse ; cliquer une commune affiche aussi les ancêtres de l'arbre qui y ont vécu."
          )
        ),
        h.div
          .class("filter-bar")
          .attrs({
            role: "group",
            "aria-label": "Filtrer les recensements par orthographe"
          })
          .children(
            h.div.class("filter-pills").children(
              ...filterBtns.map((b) => {
                const active = model.graphie === b.key
                return h.button
                  .class("filter-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-pressed": active ? "true" : "false"
                  })
                  .on(
                    "click",
                    TerritoryViewMessage.ClickedGraphieFilter({ filter: b.key })
                  )
                  .children(b.label)
              })
            ),
            h.div.class("filter-summary").children(
              h.b.children(String(activeTotal)),
              " individus · ",
              h.b.children(String(filteredList.length)),
              model.graphie === "all"
                ? " communes (+ Tilh à 0) · "
                : filteredList.length > 1
                  ? " communes · "
                  : " commune · ",
              h.b.children(`${activePct} %`)
            )
          ),
        h.div.class("viz-card", "map-card-wide").children(
          h.div.class("map-head").children(
            h.h3.children("Bassin de l'Adour (Landes & Béarn)"),
            h.button
              .class("btn-link", "secondary", "btn-sm")
              .attrs({
                type: "button",
                "aria-label": "Agrandir le fond de carte actif dans la visionneuse"
              })
              .on("click", TerritoryViewMessage.ClickedExpandMap())
              .children("Agrandir la carte")
          ),
          h.div
            .class("map-layers")
            .attrs({
              role: "group",
              "aria-label": "Choisir le fond de carte historique et l'échelle"
            })
            .children(
              ...MAP_LAYER_ORDER.map((item) => {
                const active = model.layerId === item.id
                return h.button
                  .class("map-layer-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-pressed": active ? "true" : "false"
                  })
                  .on(
                    "click",
                    TerritoryViewMessage.ClickedMapLayer({ layerId: item.id })
                  )
                  .children(item.label)
              })
            ),
          h.p.class("map-layer-caption").children(layer.caption),
          h.svg
            .class("map-svg")
            .attrs({
              viewBox: `0 0 ${layer.w} ${layer.h}`,
              role: "group",
              "aria-label": layer.ariaLabel
            })
            .children(
              h.image.attrs({
                href: layer.src,
                x: "0",
                y: "0",
                width: String(layer.w),
                height: String(layer.h),
                preserveAspectRatio: "xMidYMid slice"
              }),
              !isZoom &&
                h.rect.class("map-zoom-frame").attrs({
                  x: "717.2",
                  y: "270",
                  width: "375",
                  height: "275"
                }),
              h.g.children(
                ...visiblePlaces.map((place) => {
                  const px = isZoom ? (place.zx ?? place.x) : place.x
                  const py = isZoom ? (place.zy ?? place.y) : place.y
                  const dx = isZoom ? (place.zdx ?? place.dx) : place.dx
                  const dy = isZoom ? (place.zdy ?? place.dy) : place.dy
                  const anchor = isZoom
                    ? (place.zanchor ?? place.anchor)
                    : place.anchor
                  const stats = COMMUNE_BY_NAME.get(place.id)
                  const count = stats ? countForFilter(stats, model.graphie) : 0
                  const isSelected = model.selectedPlaceId === place.id
                  const isMuted =
                    place.kind === "ad40" && count === 0 && model.graphie !== "all"

                  const markerShape = (() => {
                    if (place.kind === "landmark") {
                      const s = 12
                      return h.polygon.attrs({
                        points: `${px},${py - s} ${px + s},${py} ${px},${py + s} ${px - s},${py}`,
                        fill: "#fcf9f3",
                        stroke: "#8c3a2b",
                        "stroke-width": isSelected ? "4.5" : "3"
                      })
                    }
                    if (place.kind === "bearn" || place.kind === "enquete") {
                      const s = isZoom ? 13 : 10.5
                      return h.polygon.attrs({
                        points: `${px},${py - s} ${px + s},${py} ${px},${py + s} ${px - s},${py}`,
                        fill: "#495a63",
                        stroke: "#fcf9f3",
                        "stroke-width": isSelected ? "4.5" : "2.6"
                      })
                    }
                    if (place.kind === "tilh") {
                      return h.circle.attrs({
                        cx: String(px),
                        cy: String(py),
                        r: isZoom ? "15" : "12",
                        fill: "#fcf9f3",
                        stroke: "#8c3a2b",
                        "stroke-width": isSelected ? "5" : "3.5"
                      })
                    }
                    const col = stats
                      ? dominantColor(stats, model.graphie)
                      : { fill: "#9a7b4f", stroke: "#5c4524" }
                    const r = mapRadius(count, isZoom)
                    return h.circle.attrs({
                      cx: String(px),
                      cy: String(py),
                      r: r.toFixed(1),
                      fill: col.fill,
                      "fill-opacity": isMuted ? "0.24" : "0.86",
                      stroke: isSelected ? "#1a1714" : "#fcf9f3",
                      "stroke-width": isSelected ? "4.2" : "2.6"
                    })
                  })()

                  return h.g
                    .class(
                      "map-node",
                      isSelected && "is-selected",
                      isMuted && "is-muted"
                    )
                    .attrs({
                      role: "button",
                      tabindex: "0",
                      "aria-label": `${place.label} (${place.dept})${stats ? `, ${count} recensés` : ""}`
                    })
                    .on(
                      "click",
                      TerritoryViewMessage.ClickedMapPlace({ placeId: place.id })
                    )
                    .on(
                      "keydown",
                      ({ key }) =>
                        key === "Enter" || key === " "
                          ? TerritoryViewMessage.ClickedMapPlace({
                              placeId: place.id
                            })
                          : undefined,
                      { preventDefault: true }
                    )
                    .children(
                      isSelected &&
                        h.circle.attrs({
                          cx: String(px),
                          cy: String(py),
                          r: String(
                            (place.kind === "ad40"
                              ? mapRadius(count, isZoom)
                              : isZoom
                                ? 16
                                : 13) + 8
                          ),
                          fill: "none",
                          stroke: "#8c3a2b",
                          "stroke-width": "3",
                          "stroke-dasharray": "6 4"
                        }),
                      markerShape,
                      place.kind === "ad40" &&
                        count > 0 &&
                        h.svgText
                          .class("map-count-txt")
                          .attrs({
                            x: String(px),
                            y: String(py + 5),
                            "text-anchor": "middle",
                            "font-size": isZoom ? "16" : "14"
                          })
                          .children(String(count)),
                      h.svgText
                        .class("map-place-lbl")
                        .attrs({
                          x: String(px + dx),
                          y: String(py + dy),
                          "text-anchor": anchor,
                          "font-size": isZoom ? "21" : "18"
                        })
                        .children(place.label)
                    )
                })
              ),
              // Scale bar + North arrow
              h.g.attrs({ "aria-hidden": "true" }).children(
                h.rect.attrs({
                  x: "24",
                  y: String(layer.h - 68),
                  width: String(layer.scalePx + 96),
                  height: "46",
                  rx: "4",
                  fill: "rgba(252, 249, 243, 0.9)",
                  stroke: "rgba(26, 23, 20, 0.25)",
                  "stroke-width": "1.5"
                }),
                h.line.attrs({
                  x1: "42",
                  y1: String(layer.h - 38),
                  x2: String(42 + layer.scalePx),
                  y2: String(layer.h - 38),
                  stroke: "#1a1714",
                  "stroke-width": "3"
                }),
                h.line.attrs({
                  x1: "42",
                  y1: String(layer.h - 45),
                  x2: "42",
                  y2: String(layer.h - 31),
                  stroke: "#1a1714",
                  "stroke-width": "2.5"
                }),
                h.line.attrs({
                  x1: String(42 + layer.scalePx),
                  y1: String(layer.h - 45),
                  x2: String(42 + layer.scalePx),
                  y2: String(layer.h - 31),
                  stroke: "#1a1714",
                  "stroke-width": "2.5"
                }),
                h.svgText
                  .attrs({
                    x: String(42 + layer.scalePx / 2),
                    y: String(layer.h - 47),
                    "text-anchor": "middle",
                    "font-size": "15",
                    "font-weight": "700",
                    fill: "#1a1714"
                  })
                  .children(layer.scaleLabel),
                h.svgText
                  .attrs({
                    x: String(42 + layer.scalePx + 42),
                    y: String(layer.h - 36),
                    "text-anchor": "middle",
                    "font-size": "16",
                    "font-weight": "700",
                    fill: "#8c3a2b"
                  })
                  .children("N ↑")
              )
            ),
          h.div.class("map-legend").children(
            h.span.children(h.i.class("leg-dot", "des"), "Dominance Dessarps"),
            h.span.children(h.i.class("leg-dot", "dus"), "Dominance Dussarps"),
            h.span.children(h.i.class("leg-dot", "ds"), "Desarps (Dax)"),
            h.span.children(
              h.i.class("leg-dot", "tilh"),
              "Tilh (0 index AD40, 10 lues en 1819)"
            ),
            h.span.children(
              h.i.class("leg-dot", "bearn"),
              "Hors index AD40 (Béarn / Chalosse)"
            ),
            h.span.children(
              h.i.class("leg-dot", "landmark"),
              "Caverie / Moulin d'Arracq (zoom)"
            )
          ),
          h.p.class("map-credit").children(
            "Fonds cartographiques : IGN Géoplateforme / BnF (Carte de Cassini, État-Major 1820–1866, SCAN 50 1950, Plan IGN — Licence Ouverte)."
          ),
          renderMapPanel(h, selectedPlace, model.graphie)
        ),
        h.div.class("viz-grid-2").children(
          h.div.class("viz-card").children(
            h.h3.children("Part des graphies dans les 6 principaux foyers"),
            h.p.class("viz-sub").children(
              "Répartition exacte de ",
              h.i.children("Dessarps"),
              " (or), ",
              h.i.children("Dussarps"),
              " (terre de Sienne) et ",
              h.i.children("Desarps"),
              " (ardoise) dans les six communes les plus représentées."
            ),
            h.div.class("stacked-list").children(
              ...top6.map((c) => {
                const pDes = (c.Dessarps / c.total) * 100
                const pDus = (c.Dussarps / c.total) * 100
                const pDs = (c.Desarps / c.total) * 100
                const summary = [
                  c.Dessarps > 0 ? `${c.Dessarps} Dessarps` : "",
                  c.Dussarps > 0 ? `${c.Dussarps} Dussarps` : "",
                  c.Desarps > 0 ? `${c.Desarps} Desarps` : ""
                ]
                  .filter(Boolean)
                  .join(" · ")
                return h.div.class("stacked-row").children(
                  h.div.class("stacked-head").children(
                    h.b.children(c.name),
                    h.span.children(`${c.total} (${summary})`)
                  ),
                  h.div.class("stacked-bar").children(
                    pDes > 0 &&
                      h.span
                        .class("seg", "des")
                        .style({ width: `${pDes.toFixed(1)}%` }),
                    pDus > 0 &&
                      h.span
                        .class("seg", "dus")
                        .style({ width: `${pDus.toFixed(1)}%` }),
                    pDs > 0 &&
                      h.span
                        .class("seg", "ds")
                        .style({ width: `${pDs.toFixed(1)}%` })
                  )
                )
              })
            )
          ),
          h.div.class("viz-card").children(
            h.h3.children("Répartition par année de recensement"),
            h.p.class("viz-sub").children(
              "13 années présentes dans le relevé CSV (1807–1936), réactives au filtre actif."
            ),
            h.div
              .class("years-chart")
              .attrs({
                role: "img",
                "aria-label":
                  "Histogramme par année de recensement, pics en 1819 et 1936"
              })
              .children(
                ...yearRows.map((row) => {
                  const pct = Math.round((row.count / maxYearCount) * 100)
                  const barColor =
                    model.graphie === "Dussarps"
                      ? "var(--accent)"
                      : model.graphie === "Desarps"
                        ? "var(--slate)"
                        : "var(--gold)"
                  return h.div.class("year-col").children(
                    h.span.class("year-val").children(row.count > 0 ? String(row.count) : ""),
                    h.div.class("year-bar-wrap").children(
                      h.div.class("year-bar").style({
                        height: `${Math.max(row.count > 0 ? 4 : 0, pct)}%`,
                        background: barColor
                      })
                    ),
                    h.span.class("year-lbl").children(row.y)
                  )
                })
              ),
            h.p.class("method-note").children(
              h.b.children("Note de méthode : "),
              "les pics de ",
              h.b.children("1819"),
              " (69 individus) et ",
              h.b.children("1936"),
              " (60) reflètent l'avancement de l'indexation collaborative des AD40, non une variation démographique réelle. Le creux du XIX",
              h.sup.children("e"),
              " siècle est un trou de dépouillement."
            )
          )
        ),
        h.div.class("viz-card").children(
          h.div.class("section-head").children(
            h.div.children(
              h.h3.children("Détail par commune"),
              h.p.class("viz-sub").children(
                "Les 22 communes de l'index AD40, classées par effectif pour le filtre actif, plus Tilh (absent de l'index). Cliquer une commune cartographiée la sélectionne sur la carte."
              )
            ),
            h.span.class("badge", "indexe").children(`${activeTotal} individus`)
          ),
          h.div.class("bars").children(
            ...filteredList.map(({ commune, count }) => {
              const isMapped = mappedIds.has(commune.name)
              const isSelected = model.selectedPlaceId === commune.name
              const pct = Math.round((count / maxCommuneCount) * 100)
              const fillClass =
                model.graphie === "Dussarps" ||
                (model.graphie === "all" && commune.Dussarps > commune.Dessarps)
                  ? "dus"
                  : model.graphie === "Desarps"
                    ? "ds"
                    : "des"

              const content = [
                h.span.class("bar-name").children(commune.name),
                h.span.class("bar-track").children(
                  h.span
                    .class("bar-fill", fillClass)
                    .style({ width: `${Math.max(2, pct)}%` })
                ),
                h.span.class("bar-num").children(String(count))
              ]

              return isMapped
                ? h.button
                    .class("bar-row", "is-clickable", isSelected && "is-selected")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      TerritoryViewMessage.ClickedMapPlace({
                        placeId: commune.name
                      })
                    )
                    .children(content)
                : h.div.class("bar-row").children(content)
            }),
            model.graphie === "all" &&
              h.button
                .class(
                  "bar-row",
                  "is-clickable",
                  "is-tilh-row",
                  model.selectedPlaceId === "Tilh" && "is-selected"
                )
                .attrs({ type: "button" })
                .on(
                  "click",
                  TerritoryViewMessage.ClickedMapPlace({ placeId: "Tilh" })
                )
                .children(
                  h.span.class("bar-name").children("Tilh (hors index AD40)"),
                  h.span.class("bar-track").children(
                    h.span.class("bar-tilh-note").children("10 mentions lues en 1819 (6 M 105)")
                  ),
                  h.span.class("bar-num").children("0")
                )
          )
        ),
        h.div.class("key-notes").children(
          h.div.class("key-note").children(
            h.h4.children("Règle de comptage"),
            h.p.children(
              h.b.children("129"),
              " Dessarps + ",
              h.b.children("72"),
              " Dussarps + ",
              h.b.children("5"),
              " Desarps = ",
              h.b.children("206"),
              " individus ; les femmes mariées sont comptées sous leur nom de naissance. L'index ne relève aucune mention du nom à Tilh ; les dix mentions de 1819 y ont été lues directement dans le registre ",
              h.code.children("6 M 105"),
              "."
            )
          ),
          h.div.class("key-note").children(
            h.h4.children("Une fratrie, trois graphies (Tilh, 1892–1900)"),
            h.p.children(
              "À Tilh, entre 1892 et 1900, une même fratrie est indexée sous ",
              h.b.children("DESSARPS"),
              ", ",
              h.b.children("DUSSARPS"),
              " et ",
              h.b.children("DOSSARPS"),
              ". Irma est « Dussarps » le 14 octobre 1893 ; sa sœur Jeanne (1893), née un mois plus tôt, est « Dessarps ». Jeanne Gaïts (1905), mère de Georges, porte le même prénom."
            )
          )
        ),
        h.div.class("viz-card", "endogamie-card").children(
          h.h4.children("Endogamie de voisinage et homogamie sociale"),
          h.p.children(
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
            ") reparaissent des deux côtés de l'arbre. Ce recoupement tient à un mariage de voisinage dans l'aire des marchés locaux et entre foyers de cultivateurs et métayers partageant la même condition."
          )
        ),
        h.div.class("chrono-section").children(
          h.h3.class("chrono-heading").children("Chronologie — quatre siècles, douze jalons"),
          h.p.class("viz-sub").children(
            "Cliquer une date affiche le détail du jalon et ouvre directement la pièce correspondante."
          ),
          h.div
            .class("chrono-track")
            .attrs({ role: "tablist", "aria-label": "Jalons chronologiques" })
            .children(
              ...CHRONO.map((item, idx) => {
                const active = idx === model.chronoIndex
                return h.button
                  .class("chrono-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    role: "tab",
                    "aria-selected": active ? "true" : "false"
                  })
                  .on("click", TerritoryViewMessage.ClickedChronoStep({ index: idx }))
                  .children(
                    h.div.class("chrono-yr").children(item.yr),
                    h.div.class("chrono-pl").children(
                      h.b.children(item.shortPlace),
                      " · ",
                      item.shortDesc
                    )
                  )
              })
            ),
          h.div.class("chrono-detail").attrs({ "aria-live": "polite" }).children(
            h.div.children(
              h.div.class("chrono-detail-head").children(
                h.span.class("chrono-detail-yr").children(chronoStep.yr),
                h.span.class("chrono-detail-place").children(chronoStep.place),
                Badge(h, chronoStep.status, BADGE_LABELS[chronoStep.status])
              ),
              h.p.class("chrono-detail-text").children(RichText(h, chronoStep.text)),
              h.p.class("chrono-detail-src").children(
                h.b.children("Source : "),
                RichText(h, chronoStep.src)
              )
            ),
            (chronoStep.docIdx !== undefined || chronoStep.regHref !== undefined) &&
              h.div.class("chrono-detail-actions").children(
                chronoStep.docIdx !== undefined &&
                  h.button
                    .class("btn-link")
                    .attrs({ type: "button" })
                    .on(
                      "click",
                      TerritoryViewMessage.ClickedDocJump({
                        docIdx: chronoStep.docIdx
                      })
                    )
                    .children("Ouvrir l'acte original"),
                chronoStep.regHref !== undefined &&
                  h.a
                    .class("btn-link", "secondary")
                    .attrs({ href: chronoStep.regHref })
                    .children("Ouvrir le registre")
              )
          )
        )
      )
    )
  }
})
