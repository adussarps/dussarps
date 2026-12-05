import { Command, UiSchema } from "@effect/ui"
import { Html, HtmlSubscription } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import {
  CHRONO,
  COMMUNES,
  COMMUNE_BY_NAME,
  TOP6_NAMES,
  YEARS_DATA
} from "../data/census.ts"
import { DOCS } from "../data/docs.ts"
import {
  ALL_MAP_PLACES,
  ANCESTRAL_HOUSES,
  MAP_LAYERS,
  MAP_LAYER_ORDER,
  MAP_PLACES,
  MAP_PLACE_BY_ID,
  MAP_PRESETS,
  VILLAGE_PHOTOS
} from "../data/maps.ts"
import { BADGE_LABELS, PERSONS, getPersonsByPlace } from "../data/tree.ts"
import type { CommuneStats, MapLayerId, MapPlace, PersonData } from "../data/types.ts"
import {
  IgnLeafletMap,
  type LeafletMarkerSpec,
  type LeafletViewTarget
} from "./IgnLeafletMap.ts"
import { Badge, RichText } from "./RichText.ts"

const GraphieFilterSchema = Schema.Literals([
  "all",
  "Dessarps",
  "Dussarps",
  "Desarps"
])

type GraphieFilter = typeof GraphieFilterSchema.Type

export const MapLayerIdSchema = Schema.Literals([
  "etatmajor",
  "cassini",
  "ign1950",
  "planign",
  "satellite"
])

const SetFullscreenBodyLock = Command.make(
  "SetFullscreenBodyLock",
  { args: { locked: Schema.Boolean } },
  ({ locked }) =>
    Effect.sync(() => {
      if (typeof document === "undefined") return
      document.body.style.overflow = locked ? "hidden" : ""
    })
)

export const TerritoryViewMessage = UiSchema.TaggedEnum({
  ClickedGraphieFilter: { filter: GraphieFilterSchema },
  ClickedMapLayer: { layerId: MapLayerIdSchema },
  ToggledCompareSatellite: {},
  UpdatedOverlayOpacity: { opacity: Schema.Number },
  ClickedMapPreset: { presetId: Schema.String },
  ClickedAncestralHouse: { houseId: Schema.String },
  ClickedToggleFullscreen: {},
  PressedEscape: {},
  SelectedMapPlace: { placeId: Schema.String },
  ClickedCommuneRow: { placeId: Schema.String },
  ClickedChronoStep: { index: Schema.Number },
  ClickedPersonJump: { personId: Schema.String },
  ClickedDocJump: { docIdx: Schema.Number },
  ClickedVillagePhoto: { photoIdx: Schema.Number }
})

export const TerritoryViewEvents = UiSchema.TaggedEnum({
  RequestedJumpPerson: { personId: Schema.String },
  RequestedOpenDoc: {
    docIdx: Schema.Number,
    docList: Schema.Array(Schema.Number)
  },
  RequestedOpenVillagePhoto: {
    photoIdx: Schema.Number,
    photoList: Schema.Array(Schema.Number)
  }
})

const TerritoryViewDef = Html.component({
  name: "TerritoryView",
  props: Schema.Struct({
    initialPlaceId: Schema.String,
    initialLayerId: MapLayerIdSchema,
    initialFocusPlace: Schema.Boolean
  }),
  model: Schema.Struct({
    graphie: GraphieFilterSchema,
    layerId: MapLayerIdSchema,
    compareSatellite: Schema.Boolean,
    overlayOpacity: Schema.Number,
    selectedPlaceId: Schema.String,
    activePresetId: Schema.NullOr(Schema.String),
    viewTargetKind: Schema.Literals(["preset", "place"]),
    viewTargetKey: Schema.String,
    viewSeq: Schema.Number,
    isFullscreen: Schema.Boolean,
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
  if (filter === "Dessarps") return { fill: "#9a7b4f", stroke: "#fcf9f3" }
  if (filter === "Dussarps") return { fill: "#8c3a2b", stroke: "#fcf9f3" }
  if (filter === "Desarps") return { fill: "#495a63", stroke: "#fcf9f3" }
  if (c.Dussarps > c.Dessarps) return { fill: "#8c3a2b", stroke: "#fcf9f3" }
  return { fill: "#9a7b4f", stroke: "#fcf9f3" }
}

const circleRadiusPx = (count: number): number => {
  if (count <= 0) return 6
  return Math.max(7, Math.min(24, 5.5 + Math.sqrt(count) * 2.55))
}

const zoomForPlace = (placeId: string): number => {
  const place = MAP_PLACE_BY_ID.get(placeId)
  if (place?.kind === "house") return 17
  return placeId === "Tilh" ||
    placeId === "Ossages" ||
    placeId === "Mouscardès" ||
    placeId === "Arsague"
    ? 14
    : 13
}

const buildViewTarget = (
  kind: "preset" | "place",
  key: string,
  seq: number
): LeafletViewTarget => {
  if (kind === "place") {
    const place = MAP_PLACE_BY_ID.get(key)
    if (place !== undefined) {
      return {
        id: `place:${place.id}:${seq}`,
        kind: "center",
        lat: place.lat,
        lon: place.lon,
        zoom: zoomForPlace(place.id)
      }
    }
  }
  const preset = MAP_PRESETS.find((p) => p.id === key) ?? MAP_PRESETS[0]!
  if (preset.kind === "bounds") {
    return {
      id: `preset:${preset.id}:${seq}`,
      kind: "bounds",
      bounds: preset.bounds,
      padding: 28,
      maxZoom: preset.maxZoom
    }
  }
  return {
    id: `preset:${preset.id}:${seq}`,
    kind: "center",
    lat: preset.lat,
    lon: preset.lon,
    zoom: preset.zoom
  }
}

const buildBigMapMarkers = (
  graphie: GraphieFilter,
  selectedPlaceId: string
): ReadonlyArray<LeafletMarkerSpec> =>
  ALL_MAP_PLACES.map((place): LeafletMarkerSpec => {
    const stats = COMMUNE_BY_NAME.get(place.id)
    const count = stats !== undefined ? countForFilter(stats, graphie) : 0
    const isSelected = selectedPlaceId === place.id
    const isMuted =
      place.kind === "ad40" && count === 0 && graphie !== "all"

    if (place.kind === "house") {
      return {
        key: place.id,
        lat: place.lat,
        lon: place.lon,
        label: place.shortLabel ?? place.label,
        shape: "diamond",
        radius: 8,
        fillColor: "#d9a94e",
        fillOpacity: 0.96,
        strokeColor: "#6d2a1e",
        strokeWeight: 2.2,
        tooltip: `${place.label} (${place.commune ?? place.dept}) · ${place.houseStatus ?? "Maison ancestrale"}`,
        selected: isSelected,
        permanentLabel: isSelected,
        minZoom: 13
      }
    }

    if (place.kind === "landmark") {
      return {
        key: place.id,
        lat: place.lat,
        lon: place.lon,
        label: place.label,
        shape: "diamond",
        radius: 8,
        fillColor: "#fcf9f3",
        fillOpacity: 1,
        strokeColor: "#8c3a2b",
        strokeWeight: 2.4,
        tooltip: `${place.label} · Repère historique`,
        selected: isSelected
      }
    }

    if (place.kind === "tilh") {
      return {
        key: place.id,
        lat: place.lat,
        lon: place.lon,
        label: place.label,
        shape: "ring",
        radius: 9.5,
        fillColor: "#fcf9f3",
        fillOpacity: 0.94,
        strokeColor: "#8c3a2b",
        strokeWeight: 3,
        tooltip: "Tilh · 0 index AD40 · 10 mentions lues en 1819",
        selected: isSelected
      }
    }

    if (place.kind === "bearn" || place.kind === "enquete") {
      const ancestors = getPersonsByPlace(place.id)
      const role =
        ancestors.length > 0
          ? `${ancestors.length} ${ancestors.length > 1 ? "ancêtres" : "ancêtre"} dans l'arbre`
          : "foyer hors index AD40"
      return {
        key: place.id,
        lat: place.lat,
        lon: place.lon,
        label: place.label,
        shape: "diamond",
        radius: 7,
        fillColor: place.kind === "enquete" ? "#9a7b4f" : "#495a63",
        fillOpacity: 0.94,
        strokeColor: "#fcf9f3",
        strokeWeight: 1.8,
        tooltip: `${place.label} · ${role}`,
        selected: isSelected
      }
    }

    const col =
      stats !== undefined
        ? dominantColor(stats, graphie)
        : { fill: "#9a7b4f", stroke: "#fcf9f3" }
    const radius = circleRadiusPx(count)
    const graphieLabel =
      graphie === "all" ? "toutes graphies" : graphie
    const spec: LeafletMarkerSpec = {
      key: place.id,
      lat: place.lat,
      lon: place.lon,
      label: place.label,
      shape: "circle",
      radius,
      fillColor: col.fill,
      fillOpacity: 0.86,
      strokeColor: col.stroke,
      strokeWeight: 2,
      tooltip: `${place.label} · ${count} ${count > 1 ? "recensés" : "recensé"} (${graphieLabel})`,
      muted: isMuted,
      selected: isSelected
    }
    return count >= 6 ? { ...spec, countText: String(count) } : spec
  })

const renderMapPanel = TerritoryViewDef.fragment(
  (h, place: MapPlace, graphie: GraphieFilter) => {
    const stats = COMMUNE_BY_NAME.get(place.id)
    const ancestors: ReadonlyArray<PersonData> =
      place.ancestorIds !== undefined && place.ancestorIds.length > 0
        ? place.ancestorIds
            .map((id) => PERSONS[id])
            .filter((p): p is PersonData => p !== undefined)
        : getPersonsByPlace(place.id)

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
          : place.kind === "house"
            ? h.span
                .class(
                  "badge",
                  place.id === "arracq" || place.id === "moulin-arracq"
                    ? "presse"
                    : "acte"
                )
                .children(place.houseStatus ?? "Maison ancestrale · IGN Z=18")
            : place.kind === "tilh"
              ? h.span.class("badge", "acte").children("0 index AD40 · 10 lues 1819")
              : place.kind === "landmark"
                ? h.span.class("badge", "presse").children("Caverie 1720–1803")
                : h.span.class("badge", "officiel").children("Hors index AD40")
      ),
      place.kind === "house" &&
        h.div.class("map-house-meta").children(
          h.code.class("map-house-coords").children(
            `${place.lat.toFixed(6)}, ${place.lon.toFixed(6)}`
          ),
          place.geoportailUrl !== undefined &&
            h.a
              .class("btn-link", "secondary", "btn-sm")
              .attrs({
                href: place.geoportailUrl,
                target: "_blank",
                rel: "noopener noreferrer"
              })
              .children("Géoportail IGN (Z=18)"),
          place.remonterLeTempsUrl !== undefined &&
            h.a
              .class("btn-link", "secondary", "btn-sm")
              .attrs({
                href: place.remonterLeTempsUrl,
                target: "_blank",
                rel: "noopener noreferrer"
              })
              .children("Remonter le temps (État-Major / actuel)")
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
              const placeInfo =
                p.places.find((pl) => pl.placeId === place.id) ??
                (place.commune !== undefined
                  ? p.places.find((pl) => pl.placeId === place.commune)
                  : undefined)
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
  init: ($) => {
    const validPlace = MAP_PLACE_BY_ID.has($.props.initialPlaceId)
      ? $.props.initialPlaceId
      : "Tilh"
    const focusPlace = $.props.initialFocusPlace
    return {
      graphie: "all" as GraphieFilter,
      layerId: $.props.initialLayerId,
      compareSatellite: false,
      overlayOpacity: 65,
      selectedPlaceId: validPlace,
      activePresetId: focusPlace ? null : "bassin",
      viewTargetKind: (focusPlace ? "place" : "preset") as "preset" | "place",
      viewTargetKey: focusPlace ? validPlace : "bassin",
      viewSeq: 1,
      isFullscreen: false,
      chronoIndex: 0
    }
  },
  update: {
    ClickedGraphieFilter: ($, { filter }) => $.evolve({ graphie: filter }),
    ClickedMapLayer: ($, { layerId }) =>
      $.evolve({
        layerId,
        compareSatellite: layerId === "satellite" ? false : $.model.compareSatellite
      }),
    ToggledCompareSatellite: ($) => {
      const next = !$.model.compareSatellite
      return $.evolve({
        compareSatellite: next,
        layerId:
          next && $.model.layerId === "satellite"
            ? ("etatmajor" as MapLayerId)
            : $.model.layerId
      })
    },
    UpdatedOverlayOpacity: ($, { opacity }) =>
      $.evolve({ overlayOpacity: Math.max(0, Math.min(100, opacity)) }),
    ClickedMapPreset: ($, { presetId }) =>
      $.evolve({
        activePresetId: presetId,
        viewTargetKind: "preset" as const,
        viewTargetKey: presetId,
        viewSeq: (n) => n + 1
      }),
    ClickedAncestralHouse: ($, { houseId }) =>
      MAP_PLACE_BY_ID.has(houseId)
        ? $.evolve({
            layerId: "satellite" as MapLayerId,
            compareSatellite: false,
            selectedPlaceId: houseId,
            activePresetId: null,
            viewTargetKind: "place" as const,
            viewTargetKey: houseId,
            viewSeq: (n) => n + 1
          })
        : $.model,
    ClickedToggleFullscreen: ($) => {
      const next = !$.model.isFullscreen
      return $.evolve({ isFullscreen: next }).run(
        SetFullscreenBodyLock.make({ locked: next }).pipe(Command.asNoop)
      )
    },
    PressedEscape: ($) =>
      $.model.isFullscreen
        ? $.evolve({ isFullscreen: false }).run(
            SetFullscreenBodyLock.make({ locked: false }).pipe(Command.asNoop)
          )
        : $.model,
    SelectedMapPlace: ($, { placeId }) =>
      MAP_PLACE_BY_ID.has(placeId)
        ? $.evolve({ selectedPlaceId: placeId })
        : $.model,
    ClickedCommuneRow: ($, { placeId }) =>
      MAP_PLACE_BY_ID.has(placeId)
        ? $.evolve({
            selectedPlaceId: placeId,
            activePresetId: null,
            viewTargetKind: "place" as const,
            viewTargetKey: placeId,
            viewSeq: (n) => n + 1
          })
        : $.model,
    ClickedChronoStep: ($, { index }) => $.evolve({ chronoIndex: index }),
    ClickedPersonJump: ($, { personId }) =>
      $.evolve({ isFullscreen: false })
        .run(SetFullscreenBodyLock.make({ locked: false }).pipe(Command.asNoop))
        .emit(TerritoryViewEvents.RequestedJumpPerson({ personId })),
    ClickedDocJump: ($, { docIdx }) =>
      $.emit(
        TerritoryViewEvents.RequestedOpenDoc({
          docIdx,
          docList: DOCS.map((d) => d.idx)
        })
      ),
    ClickedVillagePhoto: ($, { photoIdx }) =>
      $.emit(
        TerritoryViewEvents.RequestedOpenVillagePhoto({
          photoIdx,
          photoList: VILLAGE_PHOTOS.map((p) => p.idx)
        })
      )
  },
  subscriptions: ($) =>
    $.model.isFullscreen
      ? [
          HtmlSubscription.shortcuts([
            {
              key: "Escape",
              message: TerritoryViewMessage.PressedEscape(),
              whileTyping: true
            }
          ])
        ]
      : [],
  view: (h, model) => {
    const layer = MAP_LAYERS[model.layerId]
    const selectedPlace =
      MAP_PLACE_BY_ID.get(model.selectedPlaceId) ?? MAP_PLACES[0]!

    const baseLayerId: MapLayerId = model.compareSatellite
      ? "satellite"
      : model.layerId
    const overlayLayerId: string = model.compareSatellite
      ? model.layerId === "satellite"
        ? "etatmajor"
        : model.layerId
      : ""

    const markersJson = JSON.stringify(
      buildBigMapMarkers(model.graphie, model.selectedPlaceId)
    )
    const viewTargetJson = JSON.stringify(
      buildViewTarget(model.viewTargetKind, model.viewTargetKey, model.viewSeq)
    )

    // Filtered census totals
    const totalAll = COMMUNES.reduce((acc, c) => acc + c.total, 0)
    const filteredList = COMMUNES.map((c) => ({
      commune: c,
      count: countForFilter(c, model.graphie)
    }))
      .filter((item) => item.count > 0)
      .sort(
        (a, b) =>
          b.count - a.count || a.commune.name.localeCompare(b.commune.name)
      )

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
          h.h2.children("Cartes interactives et graphies"),
          h.p.class("sub").children(
            "206 individus relevés dans l'index collaboratif des recensements des Landes (1807–1936, sur un fonds couvrant 1793–1936), répartis sur 22 communes. Déplacer et zoomer librement la carte jusqu'aux métairies, changer de fond historique IGN en direct ou superposer le XIXᵉ siècle sur la vue aérienne ; cliquer un repère affiche ses recensements et les ancêtres de l'arbre."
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
          h.div
            .class("map-stage-wrap", model.isFullscreen && "is-fullscreen")
            .children(
              h.div.class("map-head").children(
                h.h3.children("Bassin de l'Adour (Landes & Béarn)"),
                h.button
                  .class("btn-link", "secondary", "btn-sm")
                  .attrs({
                    type: "button",
                    "aria-pressed": model.isFullscreen ? "true" : "false",
                    "aria-label": model.isFullscreen
                      ? "Quitter le plein écran de la carte"
                      : "Afficher la carte en plein écran"
                  })
                  .on("click", TerritoryViewMessage.ClickedToggleFullscreen())
                  .children(
                    model.isFullscreen ? "Quitter (Échap)" : "Plein écran"
                  )
              ),
              h.div.class("map-controls-bar").children(
                h.div
                  .class("map-layers")
                  .attrs({
                    role: "group",
                    "aria-label": "Choisir le fond de carte IGN"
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
                          TerritoryViewMessage.ClickedMapLayer({
                            layerId: item.id
                          })
                        )
                        .children(item.label)
                    })
                  ),
                h.div.class("map-compare-bar").children(
                  h.button
                    .class(
                      "map-compare-toggle",
                      model.compareSatellite && "is-active"
                    )
                    .attrs({
                      type: "button",
                      "aria-pressed": model.compareSatellite ? "true" : "false"
                    })
                    .on(
                      "click",
                      TerritoryViewMessage.ToggledCompareSatellite()
                    )
                    .children("Superposer sur la vue aérienne"),
                  model.compareSatellite &&
                    h.div.class("map-opacity-control").children(
                      h.label
                        .class("map-opacity-lbl")
                        .attrs({ for: "map-overlay-opacity" })
                        .children(
                          `Opacité ${layer.shortLabel} : ${model.overlayOpacity} %`
                        ),
                      h.input
                        .class("map-opacity-slider")
                        .attrs({
                          id: "map-overlay-opacity",
                          type: "range",
                          min: "0",
                          max: "100",
                          step: "5",
                          "aria-label": `Opacité du fond ${layer.label} sur la vue aérienne`
                        })
                        .value(String(model.overlayOpacity))
                        .on("input", ({ value }) => {
                          const parsed = Number.parseInt(value, 10)
                          return TerritoryViewMessage.UpdatedOverlayOpacity({
                            opacity: Number.isNaN(parsed) ? 65 : parsed
                          })
                        })
                    )
                )
              ),
              h.div
                .class("map-presets")
                .attrs({
                  role: "group",
                  "aria-label": "Raccourcis de cadrage géographique"
                })
                .children(
                  h.span.class("map-presets-lbl").children("Cadrage :"),
                  ...MAP_PRESETS.map((preset) => {
                    const active = model.activePresetId === preset.id
                    return h.button
                      .class("map-preset-btn", active && "is-active")
                      .attrs({
                        type: "button",
                        "aria-pressed": active ? "true" : "false"
                      })
                      .on(
                        "click",
                        TerritoryViewMessage.ClickedMapPreset({
                          presetId: preset.id
                        })
                      )
                      .children(preset.label)
                  })
                ),
              h.div
                .class("map-houses-bar")
                .attrs({
                  role: "group",
                  "aria-label": "Maisons ancestrales en vue aérienne (zoom 17)"
                })
                .children(
                  h.span
                    .class("map-presets-lbl")
                    .children("Maisons ancestrales (vue aérienne) :"),
                  ...ANCESTRAL_HOUSES.map((house) => {
                    const active = model.selectedPlaceId === house.id
                    return h.button
                      .class("map-house-btn", active && "is-active")
                      .attrs({
                        type: "button",
                        "data-house-id": house.id,
                        "aria-pressed": active ? "true" : "false",
                        title: `${house.label} (${house.commune ?? ""}) — Vue aérienne IGN zoom 17`
                      })
                      .on(
                        "click",
                        TerritoryViewMessage.ClickedAncestralHouse({
                          houseId: house.id
                        })
                      )
                      .children(
                        h.span.class("map-house-dot"),
                        house.shortLabel ?? house.label,
                        house.commune !== undefined &&
                          h.span
                            .class("map-house-commune")
                            .children(house.commune)
                      )
                  })
                ),
              !model.isFullscreen &&
                h.p.class("map-layer-caption").children(layer.caption),
              h.div.class("map-leaflet-shell").children(
                IgnLeafletMap(h)
                  .class("ign-map-el", "ign-map-big")
                  .attrs({
                    role: "region",
                    "aria-label": layer.ariaLabel
                  })
                  .layer(baseLayerId)
                  .overlayLayer(overlayLayerId)
                  .overlayOpacity(model.overlayOpacity)
                  .markersJson(markersJson)
                  .pathsJson("[]")
                  .viewTargetJson(viewTargetJson)
                  .showScale(true)
                  .on("place-select", ({ key }) =>
                    TerritoryViewMessage.SelectedMapPlace({ placeId: key })
                  )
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
              h.i.class("leg-dot", "enquete"),
              "Villages de l'arbre en Chalosse"
            ),
            h.span.children(
              h.i.class("leg-dot", "bearn"),
              "Foyers du Béarn (hors index AD40)"
            ),
            h.span.children(
              h.i.class("leg-dot", "house"),
              "Maisons ancestrales (zoom ≥ 13, 10 sites bâtis)"
            )
          ),
          h.p.class("map-credit").children(
            "Tuiles WMTS en direct : IGN Géoplateforme / BnF (État-Major 1820–1866, Cassini XVIIIᵉ s., SCAN 50 1950, Plan IGN, Orthophotos — Licence Ouverte). Glisser pour déplacer, molette ou boutons +/− pour zoomer jusqu'aux bâtiments."
          ),
          renderMapPanel(h, selectedPlace, model.graphie)
        ),
        h.div.class("viz-card", "village-gallery-card").children(
          h.div.class("section-head").children(
            h.div.children(
              h.h3.children("Paysages et villages de l'enquête"),
              h.p.class("viz-sub").children(
                "Six photographies libres de droits vérifiées sur Wikimedia Commons (Domaine public et Creative Commons). Cliquer une image l'ouvre en grand format avec sa notice complète."
              )
            ),
            h.span.class("badge", "officiel").children("6 photographies libres")
          ),
          h.div.class("village-grid").children(
            ...VILLAGE_PHOTOS.map((photo) =>
              h.figure.class("village-card").children(
                h.button
                  .class("village-img-btn")
                  .attrs({
                    type: "button",
                    "data-village-photo": photo.id,
                    "aria-label": `Agrandir la photographie : ${photo.title}, ${photo.commune}`
                  })
                  .on(
                    "click",
                    TerritoryViewMessage.ClickedVillagePhoto({
                      photoIdx: photo.idx
                    })
                  )
                  .children(
                    h.img.attrs({
                      src: photo.src,
                      alt: photo.alt,
                      loading: "lazy",
                      decoding: "async"
                    }),
                    h.span.class("village-zoom-hint").children("Agrandir")
                  ),
                h.figcaption.class("village-caption").children(
                  h.span.class("village-commune").children(photo.commune),
                  h.strong.class("village-title").children(photo.title),
                  h.div.class("village-credit").children(
                    h.span.children(`${photo.author} — ${photo.license}`),
                    " · ",
                    h.a
                      .attrs({
                        href: photo.commonsUrl,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Wikimedia Commons")
                  )
                )
              )
            )
          )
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
                    h.span
                      .class("year-val")
                      .children(row.count > 0 ? String(row.count) : ""),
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
                "Les 22 communes de l'index AD40, classées par effectif pour le filtre actif, plus Tilh (absent de l'index). Cliquer une commune centre la carte dessus et ouvre sa fiche."
              )
            ),
            h.span.class("badge", "indexe").children(`${activeTotal} individus`)
          ),
          h.div.class("bars").children(
            ...filteredList.map(({ commune, count }) => {
              const isMapped = MAP_PLACE_BY_ID.has(commune.name)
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
                      TerritoryViewMessage.ClickedCommuneRow({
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
                  TerritoryViewMessage.ClickedCommuneRow({ placeId: "Tilh" })
                )
                .children(
                  h.span.class("bar-name").children("Tilh (hors index AD40)"),
                  h.span.class("bar-track").children(
                    h.span
                      .class("bar-tilh-note")
                      .children("10 mentions lues en 1819 (6 M 105)")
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
