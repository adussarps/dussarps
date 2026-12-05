import { Command, UiSchema } from "@effect/ui"
import { Html, HtmlSubscription } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { MAP_LAYERS, MAP_LAYER_ORDER } from "../data/maps.ts"
import { BADGE_LABELS } from "../data/tree.ts"
import type { MapLayerId } from "../data/types.ts"
import {
  ALISSE_ACCENT,
  ALISSE_DOCS,
  ALISSE_DOSSIERS,
  ALISSE_GEN_LABELS,
  ALISSE_LINEAGE_FILTERS,
  ALISSE_ONLINE_SOURCES,
  ALISSE_OPEN_QUESTIONS,
  ALISSE_PERSONS,
  ALISSE_PLACES,
  ALISSE_PLACE_BY_ID,
  ALISSE_PRESETS,
  ALISSE_TREE_NODES,
  ALISSE_TREE_PATHS,
  ALISSE_UNION_TAGS,
  MAERTEN_ACCENT,
  getAlissePersonsByPlace,
  type AlisseLineageKey,
  type AlissePerson,
  type AlissePlace
} from "../data/alisse.ts"
import {
  IgnLeafletMap,
  type LeafletMarkerSpec,
  type LeafletPathSpec,
  type LeafletViewTarget
} from "./IgnLeafletMap.ts"
import { Badge, RichText } from "./RichText.ts"
import { MapLayerIdSchema } from "./TerritoryView.ts"

const AlisseLineageSchema = Schema.Literals(["all", "alisse", "maerten"])

const ScrollToAlisseMap = Command.make(
  "ScrollToAlisseMap",
  { args: { elementId: Schema.String } },
  ({ elementId }) =>
    Effect.sync(() => {
      if (typeof document === "undefined") return
      const el = document.getElementById(elementId)
      if (el !== null) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
)

const SetAlisseFullscreenLock = Command.make(
  "SetAlisseFullscreenLock",
  { args: { locked: Schema.Boolean } },
  ({ locked }) =>
    Effect.sync(() => {
      if (typeof document === "undefined") return
      document.body.style.overflow = locked ? "hidden" : ""
    })
)

export const AlisseViewMessage = UiSchema.TaggedEnum({
  ClickedPerson: { personId: Schema.String },
  ClickedLineageFilter: { lineage: AlisseLineageSchema },
  ClickedPlaceFilter: { placeId: Schema.String },
  ClearedPlaceFilter: {},
  ClickedMiniMapLayer: { layerId: MapLayerIdSchema },
  ClickedJumpToBigMap: { placeId: Schema.String },
  ClickedBigMapLayer: { layerId: MapLayerIdSchema },
  ToggledCompareSatellite: {},
  UpdatedOverlayOpacity: { opacity: Schema.Number },
  ClickedBigMapPreset: { presetId: Schema.String },
  SelectedBigMapPlace: { placeId: Schema.String },
  ClickedPlaceCard: { placeId: Schema.String },
  ClickedDocCard: { docIdx: Schema.Number },
  ClickedToggleFullscreen: {},
  PressedEscape: {}
})

export const AlisseViewEvents = UiSchema.TaggedEnum({
  RequestedOpenAlisseDoc: {
    docIdx: Schema.Number,
    docList: Schema.Array(Schema.Number)
  }
})

const AlisseViewDef = Html.component({
  name: "AlisseView",
  model: Schema.Struct({
    selectedPersonId: Schema.String,
    lineageFilter: AlisseLineageSchema,
    placeFilter: Schema.NullOr(Schema.String),
    miniMapLayer: MapLayerIdSchema,
    bigMapLayer: MapLayerIdSchema,
    compareSatellite: Schema.Boolean,
    overlayOpacity: Schema.Number,
    selectedPlaceId: Schema.String,
    activePresetId: Schema.NullOr(Schema.String),
    viewTargetKind: Schema.Literals(["preset", "place"]),
    viewTargetKey: Schema.String,
    viewSeq: Schema.Number,
    isFullscreen: Schema.Boolean
  }),
  message: AlisseViewMessage,
  events: AlisseViewEvents
})

const categoryColor = (cat: AlissePlace["category"]): string => {
  if (cat === "torcy") return ALISSE_ACCENT
  if (cat === "hesdin") return "#6b8a5e"
  if (cat === "flandre") return MAERTEN_ACCENT
  return "#5a6872"
}

const buildMiniMapData = (
  person: AlissePerson,
  activePlaceFilter: string | null
): {
  readonly markers: ReadonlyArray<LeafletMarkerSpec>
  readonly paths: ReadonlyArray<LeafletPathSpec>
  readonly viewTarget: LeafletViewTarget
  readonly primaryPlaceId: string
  readonly accent: string
} => {
  const accent = person.lineage === "maerten" ? MAERTEN_ACCENT : ALISSE_ACCENT
  const points = person.places
    .map((pl, idx) => {
      const geo = ALISSE_PLACE_BY_ID.get(pl.placeId)
      return geo !== undefined
        ? {
            placeId: pl.placeId,
            label: pl.label,
            detail: pl.detail,
            lat: geo.lat,
            lon: geo.lon,
            zoom: geo.zoom,
            stepIndex: idx + 1
          }
        : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const markers: ReadonlyArray<LeafletMarkerSpec> = points.map((pt, idx) => {
    const isLast = idx === points.length - 1
    const base: LeafletMarkerSpec = {
      key: pt.placeId,
      lat: pt.lat,
      lon: pt.lon,
      label: pt.label,
      shape: "pin",
      radius: 8,
      fillColor: isLast || points.length === 1 ? accent : "#9a7b4f",
      fillOpacity: 1,
      strokeColor: "#fcf9f3",
      strokeWeight: 2,
      tooltip: `${pt.label} · ${pt.detail}`,
      selected: activePlaceFilter === pt.placeId,
      permanentLabel: true
    }
    return points.length > 1
      ? { ...base, stepText: String(pt.stepIndex) }
      : base
  })

  const paths: ReadonlyArray<LeafletPathSpec> =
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
      id: `ap:${person.id}`,
      kind: "center",
      lat: 50.53163,
      lon: 2.80466,
      zoom: 13
    }
  } else if (points.length === 1) {
    const pt = points[0]!
    viewTarget = {
      id: `ap:${person.id}`,
      kind: "center",
      lat: pt.lat,
      lon: pt.lon,
      zoom: Math.min(pt.zoom, 15)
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
      id: `ap:${person.id}`,
      kind: "bounds",
      bounds: [
        [minLat, minLon],
        [maxLat, maxLon]
      ],
      padding: 38,
      maxZoom: 14
    }
  }

  return {
    markers,
    paths,
    viewTarget,
    primaryPlaceId: activePlaceFilter ?? points[0]?.placeId ?? "la-bassee",
    accent
  }
}

const buildBigViewTarget = (
  kind: "preset" | "place",
  key: string,
  seq: number
): LeafletViewTarget => {
  if (kind === "place") {
    const place = ALISSE_PLACE_BY_ID.get(key)
    if (place !== undefined) {
      return {
        id: `aplace:${place.id}:${seq}`,
        kind: "center",
        lat: place.lat,
        lon: place.lon,
        zoom: place.zoom
      }
    }
  }
  const preset =
    ALISSE_PRESETS.find((p) => p.id === key) ?? ALISSE_PRESETS[0]!
  if (preset.kind === "bounds") {
    return {
      id: `apreset:${preset.id}:${seq}`,
      kind: "bounds",
      bounds: preset.bounds,
      padding: 32,
      maxZoom: preset.maxZoom
    }
  }
  return {
    id: `apreset:${preset.id}:${seq}`,
    kind: "center",
    lat: preset.lat,
    lon: preset.lon,
    zoom: preset.zoom
  }
}

const buildBigMapMarkers = (
  selectedPlaceId: string
): ReadonlyArray<LeafletMarkerSpec> =>
  ALISSE_PLACES.map((place): LeafletMarkerSpec => {
    const isSelected = place.id === selectedPlaceId
    const color = categoryColor(place.category)
    const isSeat =
      place.id === "torcy" ||
      place.id === "steenvoorde" ||
      place.id === "la-bassee"

    if (isSeat) {
      return {
        key: place.id,
        lat: place.lat,
        lon: place.lon,
        label: place.shortLabel,
        shape: "pin",
        radius: 9,
        fillColor: color,
        fillOpacity: 1,
        strokeColor: "#fcf9f3",
        strokeWeight: 2,
        tooltip: `${place.label} (${place.period})`,
        selected: isSelected,
        permanentLabel: isSelected
      }
    }

    if (place.category === "hesdin" || place.category === "metropole") {
      return {
        key: place.id,
        lat: place.lat,
        lon: place.lon,
        label: place.shortLabel,
        shape: "diamond",
        radius: 8,
        fillColor: color,
        fillOpacity: 0.96,
        strokeColor: "#fcf9f3",
        strokeWeight: 2,
        tooltip: `${place.label} · ${place.period}`,
        selected: isSelected
      }
    }

    return {
      key: place.id,
      lat: place.lat,
      lon: place.lon,
      label: place.shortLabel,
      shape: "circle",
      radius: 8,
      fillColor: color,
      fillOpacity: 0.9,
      strokeColor: "#fcf9f3",
      strokeWeight: 2,
      tooltip: `${place.label} · ${place.period}`,
      selected: isSelected
    }
  })

const ALISSE_TRAJECTORY: ReadonlyArray<LeafletPathSpec> = [
  // Steenvoorde → La Bassée (Pierre-Jean Maerten)
  {
    fromLat: 50.81013,
    fromLon: 2.58164,
    toLat: 50.53163,
    toLon: 2.80466,
    curveSign: 1
  }
]

const renderAlisseDossier = AlisseViewDef.fragment(
  (
    h,
    person: AlissePerson,
    activePlaceFilter: string | null,
    miniMapLayer: MapLayerId
  ) => {
    const mm = buildMiniMapData(person, activePlaceFilter)

    return h.aside
      .class("dossier")
      .attrs({
        "aria-live": "polite",
        "aria-label": "Fiche de l'ancêtre Alisse ou Maerten"
      })
      .children(
        h.div
          .class(
            "dossier-block",
            "portrait-block",
            person.lineage === "maerten" && "is-maerten"
          )
          .children(
            h.div.class("dossier-top").children(
              h.span.class("dossier-gen").children(person.gen),
              Badge(h, person.status, BADGE_LABELS[person.status])
            ),
            h.h3.class("dossier-name").children(person.name),
            h.p.class("dossier-dates").children(person.dates),
            h.ul.class("dossier-list").children(
              ...person.rows.map((r) =>
                h.li.children(
                  h.div.class("dossier-row-head").children(
                    h.span.class("dossier-k").children(r.k),
                    Badge(h, r.s, BADGE_LABELS[r.s])
                  ),
                  h.div.class("dossier-v").children(RichText(h, r.v))
                )
              )
            ),
            person.note !== undefined &&
              h.p.class("dossier-note").children(person.note),
            h.p.class("dossier-miss").children(
              h.strong.children("À vérifier / suite : "),
              person.missing
            )
          ),
        h.div.class("dossier-block", "minimap-block").children(
          h.div.class("dossier-block-head").children(
            h.h3.class("dossier-block-title").children("Maisons & lieux de vie"),
            h.button
              .class("minimap-expand-btn")
              .attrs({
                type: "button",
                "aria-label": "Voir sur la grande carte des familles Alisse et Maerten"
              })
              .on(
                "click",
                AlisseViewMessage.ClickedJumpToBigMap({
                  placeId: mm.primaryPlaceId
                })
              )
              .children("Grande carte ↗")
          ),
          h.div
            .class("minimap-layers")
            .attrs({ role: "group", "aria-label": "Fond de carte IGN" })
            .children(
              ...MAP_LAYER_ORDER.map((item) => {
                const active = miniMapLayer === item.id
                return h.button
                  .class("minimap-layer-btn", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-pressed": active ? "true" : "false"
                  })
                  .on(
                    "click",
                    AlisseViewMessage.ClickedMiniMapLayer({
                      layerId: item.id
                    })
                  )
                  .children(item.shortLabel)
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
              .accentColor(mm.accent)
              .on("place-select", ({ key }) =>
                AlisseViewMessage.ClickedPlaceFilter({ placeId: key })
              )
          ),
          person.places.length > 0 &&
            h.div.class("place-pills").children(
              ...person.places.map((pl, idx) => {
                const active = activePlaceFilter === pl.placeId
                const count = getAlissePersonsByPlace(pl.placeId).length
                return h.button
                  .class("place-pill", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-pressed": active ? "true" : "false"
                  })
                  .on(
                    "click",
                    AlisseViewMessage.ClickedPlaceFilter({
                      placeId: pl.placeId
                    })
                  )
                  .children(
                    person.places.length > 1 &&
                      h.span.class("place-step").children(String(idx + 1)),
                    h.span.class("place-pill-main").children(
                      h.b.children(pl.label),
                      " — ",
                      pl.detail
                    ),
                    h.span
                      .class("place-pill-count")
                      .children(`${count} ${count > 1 ? "fiches" : "fiche"}`)
                  )
              })
            ),
          h.p.class("place-pills-hint").children(
            "Cliquer un lieu met en valeur tous les membres liés dans l'arbre ; « Grande carte » zoome jusqu'à la maison."
          )
        )
      )
  }
)

export const AlisseView = AlisseViewDef.make({
  init: () => ({
    selectedPersonId: "norbert-1968",
    lineageFilter: "all" as AlisseLineageKey,
    placeFilter: null,
    miniMapLayer: "planign" as MapLayerId,
    bigMapLayer: "planign" as MapLayerId,
    compareSatellite: false,
    overlayOpacity: 65,
    selectedPlaceId: "la-bassee",
    activePresetId: "nord",
    viewTargetKind: "preset" as const,
    viewTargetKey: "nord",
    viewSeq: 1,
    isFullscreen: false
  }),
  update: {
    ClickedPerson: ($, { personId }) =>
      ALISSE_PERSONS[personId] !== undefined
        ? $.evolve({ selectedPersonId: personId })
        : $.model,
    ClickedLineageFilter: ($, { lineage }) =>
      $.evolve({ lineageFilter: lineage, placeFilter: null }),
    ClickedPlaceFilter: ($, { placeId }) =>
      $.evolve({
        placeFilter: $.model.placeFilter === placeId ? null : placeId,
        lineageFilter: "all" as AlisseLineageKey
      }),
    ClearedPlaceFilter: ($) => $.evolve({ placeFilter: null }),
    ClickedMiniMapLayer: ($, { layerId }) =>
      $.evolve({ miniMapLayer: layerId }),
    ClickedJumpToBigMap: ($, { placeId }) =>
      $.evolve({
        selectedPlaceId: placeId,
        activePresetId: null,
        viewTargetKind: "place" as const,
        viewTargetKey: placeId,
        viewSeq: (n) => n + 1
      }).run(
        ScrollToAlisseMap.make({ elementId: "alisse-carte" }).pipe(
          Command.asNoop
        )
      ),
    ClickedBigMapLayer: ($, { layerId }) =>
      $.evolve({
        bigMapLayer: layerId,
        compareSatellite:
          layerId === "satellite" ? false : $.model.compareSatellite
      }),
    ToggledCompareSatellite: ($) => {
      const next = !$.model.compareSatellite
      return $.evolve({
        compareSatellite: next,
        bigMapLayer:
          next && $.model.bigMapLayer === "satellite"
            ? ("ign1950" as MapLayerId)
            : $.model.bigMapLayer
      })
    },
    UpdatedOverlayOpacity: ($, { opacity }) =>
      $.evolve({ overlayOpacity: Math.max(0, Math.min(100, opacity)) }),
    ClickedBigMapPreset: ($, { presetId }) =>
      $.evolve({
        activePresetId: presetId,
        viewTargetKind: "preset" as const,
        viewTargetKey: presetId,
        viewSeq: (n) => n + 1
      }),
    SelectedBigMapPlace: ($, { placeId }) =>
      ALISSE_PLACE_BY_ID.has(placeId)
        ? $.evolve({ selectedPlaceId: placeId })
        : $.model,
    ClickedPlaceCard: ($, { placeId }) =>
      ALISSE_PLACE_BY_ID.has(placeId)
        ? $.evolve({
            selectedPlaceId: placeId,
            activePresetId: null,
            viewTargetKind: "place" as const,
            viewTargetKey: placeId,
            viewSeq: (n) => n + 1
          })
        : $.model,
    ClickedDocCard: ($, { docIdx }) =>
      $.emit(
        AlisseViewEvents.RequestedOpenAlisseDoc({
          docIdx,
          docList: ALISSE_DOCS.map((d) => d.idx)
        })
      ),
    ClickedToggleFullscreen: ($) => {
      const next = !$.model.isFullscreen
      return $.evolve({ isFullscreen: next }).run(
        SetAlisseFullscreenLock.make({ locked: next }).pipe(Command.asNoop)
      )
    },
    PressedEscape: ($) =>
      $.model.isFullscreen
        ? $.evolve({ isFullscreen: false }).run(
            SetAlisseFullscreenLock.make({ locked: false }).pipe(
              Command.asNoop
            )
          )
        : $.model
  },
  subscriptions: ($) =>
    $.model.isFullscreen
      ? [
          HtmlSubscription.shortcuts([
            {
              key: "Escape",
              message: AlisseViewMessage.PressedEscape(),
              whileTyping: true
            }
          ])
        ]
      : [],
  view: (h, model) => {
    const selectedPerson =
      ALISSE_PERSONS[model.selectedPersonId] ?? ALISSE_PERSONS["norbert-1968"]!
    const selectedPlace =
      ALISSE_PLACE_BY_ID.get(model.selectedPlaceId) ?? ALISSE_PLACES[0]!
    const placeAncestors = getAlissePersonsByPlace(selectedPlace.id)

    const matchingByPlace: ReadonlySet<string> =
      model.placeFilter !== null
        ? new Set(getAlissePersonsByPlace(model.placeFilter).map((p) => p.id))
        : new Set()

    const bigBaseLayer: MapLayerId = model.compareSatellite
      ? "satellite"
      : model.bigMapLayer
    const bigOverlayLayer = model.compareSatellite
      ? model.bigMapLayer === "satellite"
        ? "ign1950"
        : model.bigMapLayer
      : ""

    const showBigPaths =
      model.viewTargetKind === "preset" &&
      (model.activePresetId === "nord" ||
        model.activePresetId === "flandre" ||
        model.activePresetId === "la-bassee")
    const bigMarkersJson = JSON.stringify(
      buildBigMapMarkers(model.selectedPlaceId)
    )
    const bigPathsJson = JSON.stringify(
      showBigPaths ? ALISSE_TRAJECTORY : []
    )
    const bigViewTargetJson = JSON.stringify(
      buildBigViewTarget(model.viewTargetKind, model.viewTargetKey, model.viewSeq)
    )
    const activeBigLayerCfg = MAP_LAYERS[model.bigMapLayer]

    const placeGroups: ReadonlyArray<{
      readonly title: string
      readonly cat: AlissePlace["category"]
      readonly items: ReadonlyArray<AlissePlace>
    }> = [
      {
        title: "Vallée de la Créquoise — Torcy & les 7 Vallées (62)",
        cat: "torcy",
        items: ALISSE_PLACES.filter(
          (p) => p.category === "torcy" || p.category === "hesdin"
        )
      },
      {
        title: "Flandre — Steenvoorde, Terdeghem & La Bassée (59)",
        cat: "flandre",
        items: ALISSE_PLACES.filter((p) => p.category === "flandre")
      },
      {
        title: "Métropole lilloise — Nieppe, Armentières, Lille",
        cat: "metropole",
        items: ALISSE_PLACES.filter((p) => p.category === "metropole")
      }
    ]

    return h.div.class("view-alisse", "theme-alisse").children(
      // HERO
      h.header.class("wrap", "hero-header", "alisse-hero").children(
        h.div.class("alisse-banner-pill").children(
          h.span.class("alisse-pill-dot"),
          "Troisième branche · 7 Vallées & Flandre (1788–2021)"
        ),
        h.h1.children("Alisse & Maerten"),
        h.p.class("lede").children(
          "Ascendance de Norbert Alisse (né en 1968) et de Laurence Maerten (née en 1968) : quatre maires cultivateurs à Torcy, dans la vallée de la Créquoise, et une famille d'agriculteurs flamands de Steenvoorde à La Bassée. Deux lignées que les archives du Nord permettent déjà de lire, et que celles du Pas-de-Calais rouvriront."
        ),
        h.div.class("name-note", "alisse-note").children(
          h.p.children(
            h.b.children("Code de preuve & vie privée — "),
            "Aucune donnée privée (date de naissance exacte, adresse personnelle ou descendance vivante) n'est publiée. Seuls les noms de Norbert Alisse et Laurence Maerten, déjà publics au BODACC/RNE (SCI Le Wuit, 2021), et de Marie-Paule Desmont, nommée dans la presse locale, figurent pour matérialiser les souches ; les années de naissance (1968) sont issues du même registre public. Les actes de Torcy ne sont pas encore consultables en ligne : le portail AD62 est fermé depuis octobre 2026, et les générations Alisse sont balisées ",
            h.b.children("[Indexé]"),
            " tant que les registres ne sont pas rouverts."
          )
        ),
        h.div.class("header-metrics").children(
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("6 générations"),
            h.span.class("metric-lbl").children("1788–2001 · Alisse de Torcy")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("4 maires"),
            h.span.class("metric-lbl").children("Torcy (62) · 1848–2001")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("14 lieux IGN"),
            h.span.class("metric-lbl").children("7 Vallées · Flandre · métropole")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("1934–2017"),
            h.span.class("metric-lbl").children("Pierre-Jean Maerten · Steenvoorde → La Bassée")
          )
        )
      ),

      // SECTION 1 — ARBRE INTERACTIF + FICHE + MINI-CARTE
      h.section
        .class("wrap", "tree-section")
        .attrs({ "aria-labelledby": "alisse-arbre-titre" })
        .children(
          h.h2.attrs({ id: "alisse-arbre-titre" }).children(
            "Arbre ascendant Alisse & Maerten"
          ),
          h.p.class("sub").children(
            "Cliquer un individu affiche sa fiche sourcée et ses lieux sur la carte IGN. Les bordures pleines vertes sont appuyées sur des sources officielles ou des relevés ; les pointillés signalent une transmission familiale confirmée mais non encore vérifiée sur acte ; le doré identifie la branche Maerten."
          ),
          h.div.class("tree-toolbar").children(
            h.div
              .class("filter-pills")
              .attrs({
                role: "group",
                "aria-label": "Filtrer par lignée Alisse ou Maerten"
              })
              .children(
                ...ALISSE_LINEAGE_FILTERS.map((f) => {
                  const active =
                    model.placeFilter === null && model.lineageFilter === f.key
                  return h.button
                    .class("filter-btn", active && "is-active")
                    .attrs({
                      type: "button",
                      "aria-pressed": active ? "true" : "false"
                    })
                    .on(
                      "click",
                      AlisseViewMessage.ClickedLineageFilter({
                        lineage: f.key
                      })
                    )
                    .children(f.label)
                })
              ),
            model.placeFilter !== null &&
              h.div.class("active-place-banner").children(
                h.span.children(
                  "Filtre lieu actif : ",
                  h.b.children(
                    ALISSE_PLACE_BY_ID.get(model.placeFilter)?.label ??
                      model.placeFilter
                  ),
                  ` (${matchingByPlace.size} ${matchingByPlace.size > 1 ? "fiches" : "fiche"})`
                ),
                h.button
                  .class("btn-link", "secondary", "btn-sm")
                  .attrs({ type: "button" })
                  .on("click", AlisseViewMessage.ClearedPlaceFilter())
                  .children("Tout afficher")
              )
          ),
          h.div.class("tree-layout").children(
            h.div.class("tree-frame").children(
              h.div.class("tree-scroll").children(
                h.svg
                  .class("tree")
                  .attrs({
                    viewBox: "0 0 1200 720",
                    role: "img",
                    "aria-label":
                      "Arbre généalogique interactif des familles Alisse de Torcy et Maerten de Flandre, de 1788 à 2021"
                  })
                  .children(
                    ...ALISSE_GEN_LABELS.map((g) =>
                      h.svgText
                        .class("gen-lbl")
                        .attrs({ x: "8", y: String(g.y) })
                        .children(g.label)
                    ),
                    h.svgText
                      .class("branch-group-alisse-lbl")
                      .attrs({ x: "256", y: "14", "text-anchor": "middle" })
                      .children("Famille Alisse · Torcy (62)"),
                    h.rect.class("branch-group-maerten").attrs({
                      x: "690",
                      y: "20",
                      width: "450",
                      height: "700",
                      rx: "10"
                    }),
                    h.svgText
                      .class("branch-group-maerten-lbl")
                      .attrs({ x: "915", y: "14", "text-anchor": "middle" })
                      .children("Famille Maerten · Flandre (59)"),
                    ...ALISSE_TREE_PATHS.map((p) =>
                      h.path.class(p.cls).attrs({ d: p.d })
                    ),
                    ...ALISSE_UNION_TAGS.map((t) =>
                      h.svgText
                        .class("tag")
                        .attrs({
                          x: String(t.x),
                          y: String(t.y),
                          "text-anchor": "middle"
                        })
                        .children(t.label ?? "×")
                    ),
                    ...ALISSE_TREE_NODES.map((node) => {
                      const person = ALISSE_PERSONS[node.id]
                      const isSelected = model.selectedPersonId === node.id
                      const isPlaceMatch =
                        model.placeFilter !== null &&
                        matchingByPlace.has(node.id)
                      const isDimmed =
                        model.placeFilter !== null
                          ? !isPlaceMatch
                          : model.lineageFilter !== "all" &&
                            person !== undefined &&
                            person.lineage !== model.lineageFilter

                      return h.g
                        .class(
                          "tree-node",
                          isSelected && "is-selected",
                          isPlaceMatch && "is-place-match",
                          isDimmed && "is-dimmed"
                        )
                        .attrs({
                          "data-id": node.id,
                          role: "button",
                          tabindex: "0",
                          "aria-label": node.ariaLabel,
                          "aria-pressed": isSelected ? "true" : "false"
                        })
                        .on(
                          "click",
                          AlisseViewMessage.ClickedPerson({
                            personId: node.id
                          })
                        )
                        .children(
                          h.rect.class(node.boxClass).attrs({
                            x: String(node.x),
                            y: String(node.y),
                            width: String(node.width),
                            height: String(node.height),
                            rx: "4"
                          }),
                          h.rect.class("accent-bar").attrs({
                            x: String(node.x),
                            y: String(node.y),
                            width: "4",
                            height: String(node.height),
                            rx: "2"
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
                  "Source officielle"
                ),
                h.span.children(
                  h.i.class("swatch-box", "indexe"),
                  "Indexé (relevé / INSEE)"
                ),
                h.span.children(
                  h.i.class("swatch-box", "famille"),
                  "Transmission familiale (acte à obtenir)"
                ),
                h.span.children(
                  h.i.class("swatch-box", "maerten"),
                  "Branche Maerten · Flandre"
                ),
                h.span.children(
                  h.i.class("swatch-box", "inconnu"),
                  "À identifier"
                )
              )
            ),
            renderAlisseDossier(
              h,
              selectedPerson,
              model.placeFilter,
              model.miniMapLayer
            )
          )
        ),

      // SECTION 2 — GRANDE CARTE INTERACTIVE
      h.section
        .class("wrap", "territory-section", "alisse-map-section")
        .attrs({ id: "alisse-carte", "aria-labelledby": "alisse-carte-titre" })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children(
              "Cartographie IGN interactive · 7 Vallées & Flandre (1788–2017)"
            ),
            h.h2.attrs({ id: "alisse-carte-titre" }).children(
              "Carte des maisons et des lieux de vie"
            ),
            h.p.class("sub").children(
              "Torcy et la vallée de la Créquoise, Hesdin et Marconne, Steenvoorde et Terdeghem, La Bassée et la métropole lilloise. Les deux branches se rejoignent à La Bassée, où Norbert Alisse et Laurence Maerten ont fondé leur foyer."
            )
          ),
          h.div.class("viz-card", "map-card-wide").children(
            h.div
              .class("map-stage-wrap", model.isFullscreen && "is-fullscreen")
              .children(
                h.div.class("map-head").children(
                  h.h3.children(
                    "7 Vallées · Flandre · métropole (14 repères)"
                  ),
                  h.button
                    .class("btn-link", "secondary", "btn-sm")
                    .attrs({
                      type: "button",
                      "aria-pressed": model.isFullscreen ? "true" : "false"
                    })
                    .on("click", AlisseViewMessage.ClickedToggleFullscreen())
                    .children(
                      model.isFullscreen ? "Quitter (Échap)" : "Plein écran"
                    )
                ),
                h.div.class("map-controls-bar").children(
                  h.div
                    .class("map-layers")
                    .attrs({ role: "group", "aria-label": "Fond de carte IGN" })
                    .children(
                      ...MAP_LAYER_ORDER.map((item) => {
                        const active = model.bigMapLayer === item.id
                        return h.button
                          .class("map-layer-btn", active && "is-active")
                          .attrs({
                            type: "button",
                            "aria-pressed": active ? "true" : "false"
                          })
                          .on(
                            "click",
                            AlisseViewMessage.ClickedBigMapLayer({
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
                        "aria-pressed": model.compareSatellite
                          ? "true"
                          : "false"
                      })
                      .on("click", AlisseViewMessage.ToggledCompareSatellite())
                      .children(
                        model.compareSatellite
                          ? "Superposition satellite : active"
                          : "Comparer avec vue aérienne"
                      ),
                    model.compareSatellite &&
                      h.label.class("map-opacity-control").children(
                        h.span.class("map-opacity-lbl").children(
                          `Opacité ${activeBigLayerCfg.shortLabel} : ${model.overlayOpacity} %`
                        ),
                        h.input
                          .class("map-opacity-slider")
                          .attrs({
                            type: "range",
                            min: "0",
                            max: "100",
                            step: "5",
                            "aria-label": `Opacité du fond ${activeBigLayerCfg.label}`
                          })
                          .value(String(model.overlayOpacity))
                          .on("input", ({ value }) => {
                            const parsed = Number.parseInt(value, 10)
                            return AlisseViewMessage.UpdatedOverlayOpacity({
                              opacity: Number.isNaN(parsed) ? 65 : parsed
                            })
                          })
                      )
                  )
                ),
                h.div.class("map-presets").children(
                  h.span.class("map-presets-lbl").children("Zooms rapides :"),
                  ...ALISSE_PRESETS.map((preset) => {
                    const active = model.activePresetId === preset.id
                    return h.button
                      .class("map-preset-btn", active && "is-active")
                      .attrs({
                        type: "button",
                        "aria-pressed": active ? "true" : "false"
                      })
                      .on(
                        "click",
                        AlisseViewMessage.ClickedBigMapPreset({
                          presetId: preset.id
                        })
                      )
                      .children(preset.label)
                  })
                ),
                h.div.class("map-leaflet-shell").children(
                  IgnLeafletMap(h)
                    .class("ign-map-el", "ign-map-big")
                    .attrs({
                      role: "region",
                      "aria-label":
                        "Carte interactive IGN des maisons et lieux des familles Alisse et Maerten"
                    })
                    .layer(bigBaseLayer)
                    .overlayLayer(bigOverlayLayer)
                    .overlayOpacity(model.overlayOpacity)
                    .markersJson(bigMarkersJson)
                    .pathsJson(bigPathsJson)
                    .viewTargetJson(bigViewTargetJson)
                    .showScale(true)
                    .accentColor(ALISSE_ACCENT)
                    .on("place-select", ({ key }) =>
                      AlisseViewMessage.SelectedBigMapPlace({ placeId: key })
                    )
                )
              ),
            h.div.class("map-legend").children(
              h.span.children(
                h.i.class("leg-dot", "ali-torcy"),
                "Torcy & la Créquoise (Alisse)"
              ),
              h.span.children(
                h.i.class("leg-dot", "ali-hesdin"),
                "Hesdin · Marconne · 7 Vallées"
              ),
              h.span.children(
                h.i.class("leg-dot", "ali-flandre"),
                "Steenvoorde · La Bassée (Maerten)"
              ),
              h.span.children(
                h.i.class("leg-dot", "ali-metropole"),
                "Métropole lilloise (Nieppe · Lille)"
              )
            ),
            h.div.class("map-panel").attrs({ "aria-live": "polite" }).children(
              h.div.class("map-panel-head").children(
                h.div.children(
                  h.h4.children(selectedPlace.label),
                  h.span.class("map-panel-dept").children(
                    `${selectedPlace.dept} · ${selectedPlace.period}`
                  )
                ),
                Badge(
                  h,
                  selectedPlace.status,
                  BADGE_LABELS[selectedPlace.status]
                )
              ),
              selectedPlace.address !== undefined &&
                h.p.class("map-panel-address").children(
                  h.b.children("Adresse exacte : "),
                  selectedPlace.address,
                  ` (${selectedPlace.lat.toFixed(5)}° N, ${selectedPlace.lon.toFixed(5)}° E)`
                ),
              h.p.class("map-panel-note").children(selectedPlace.summary),
              selectedPlace.cotes !== undefined &&
                h.p.class("map-panel-meta").children(
                  h.b.children("Sources & cotes : "),
                  selectedPlace.cotes
                ),
              placeAncestors.length > 0 &&
                h.div.class("map-panel-ancestors").children(
                  h.div.class("map-panel-ancestors-head").children(
                    h.b.children(
                      `Personnes de l'arbre liées à ce lieu (${placeAncestors.length})`
                    ),
                    h.span.children("Cliquer pour ouvrir la fiche dans l'arbre")
                  ),
                  h.div.class("ancestor-chips").children(
                    ...placeAncestors.map((p) => {
                      const plInfo = p.places.find(
                        (pl) => pl.placeId === selectedPlace.id
                      )
                      return h.button
                        .class("ancestor-chip")
                        .attrs({ type: "button" })
                        .on(
                          "click",
                          AlisseViewMessage.ClickedPerson({ personId: p.id })
                        )
                        .children(
                          h.span.class("ancestor-chip-name").children(p.name),
                          plInfo !== undefined &&
                            h.span
                              .class("ancestor-chip-detail")
                              .children(plInfo.detail)
                        )
                    })
                  )
                )
            ),
            h.div.class("vasseur-places-grid").children(
              ...placeGroups.map((grp) =>
                h.div.class("vasseur-place-group").children(
                  h.h4.class("vasseur-place-group-title").children(grp.title),
                  h.div.class("vasseur-place-list").children(
                    ...grp.items.map((pl) => {
                      const active = model.selectedPlaceId === pl.id
                      return h.button
                        .class(
                          "vasseur-place-item",
                          `cat-${pl.category}`,
                          active && "is-active"
                        )
                        .attrs({
                          type: "button",
                          "aria-pressed": active ? "true" : "false"
                        })
                        .on(
                          "click",
                          AlisseViewMessage.ClickedPlaceCard({
                            placeId: pl.id
                          })
                        )
                        .children(
                          h.span
                            .class("vasseur-place-item-name")
                            .children(pl.shortLabel),
                          h.span
                            .class("vasseur-place-item-period")
                            .children(pl.period)
                        )
                    })
                  )
                )
              )
            )
          )
        ),

      // SECTION 3 — DOCUMENTS ORIGINAUX AD59 + SOURCES EN LIGNE
      h.section
        .class("wrap", "docs-section", "alisse-docs-section")
        .attrs({
          id: "alisse-docs",
          "aria-labelledby": "alisse-docs-titre"
        })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children(
              "Archives départementales du Nord (AD59) · Steenvoorde"
            ),
            h.h2.attrs({ id: "alisse-docs-titre" }).children(
              "Documents originaux à lire (2 actes)"
            ),
            h.p.class("sub").children(
              "Deux tables décennales numérisées aux AD59 : la naissance de Pierre-Jean Maerten (24 janvier 1934) et les mariages Maerten de 1928–1929. Les registres de Torcy (AD62) sont conservés mais leur visualiseur est fermé depuis octobre 2026 ; les cotes sont citées pour la réouverture."
            )
          ),
          h.div.class("docs-grid").children(
            ...ALISSE_DOCS.map((doc) =>
              h.article.class("doc-card").children(
                h.button
                  .class("doc-card-media")
                  .attrs({
                    type: "button",
                    "aria-label": `Ouvrir et zoomer : ${doc.titreCourt}`
                  })
                  .on(
                    "click",
                    AlisseViewMessage.ClickedDocCard({ docIdx: doc.idx })
                  )
                  .children(
                    h.img.attrs({
                      src: doc.thumb,
                      alt: doc.alt,
                      loading: "lazy",
                      decoding: "async"
                    }),
                    h.span.class("doc-card-zoom-hint").children("Lire / zoomer")
                  ),
                h.div.class("doc-card-body").children(
                  h.div.class("doc-card-meta").children(
                    h.span.class("doc-card-title").children(doc.titreCourt)
                  ),
                  h.div.class("doc-card-cote-row").children(
                    h.code.children(doc.cote),
                    Badge(h, "acte", "Lu sur acte")
                  ),
                  h.p.class("doc-card-cap").children(RichText(h, doc.legende)),
                  h.div.class("doc-card-actions").children(
                    h.button
                      .class("btn-link", "btn-sm")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        AlisseViewMessage.ClickedDocCard({ docIdx: doc.idx })
                      )
                      .children("Ouvrir en grand"),
                    h.a
                      .class("doc-ext-link")
                      .attrs({
                        href: doc.lien,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Source AD59 ↗")
                  )
                )
              )
            )
          ),
          h.div.class("vasseur-online-block").children(
            h.h3.class("vasseur-online-title").children(
              "Sources officielles consultables en ligne (7 Vallées & Flandre)"
            ),
            h.div.class("vasseur-online-grid").children(
              ...ALISSE_ONLINE_SOURCES.map((src) =>
                h.a
                  .class("vasseur-online-card")
                  .attrs({
                    href: src.href,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children(
                    h.div.class("vasseur-online-head").children(
                      h.span.class("vasseur-online-label").children(src.label),
                      h.code.children(src.cote)
                    ),
                    h.p.class("vasseur-online-desc").children(src.desc)
                  )
              )
            )
          )
        ),

      // SECTION 4 — DOSSIERS DE SYNTHÈSE
      h.section
        .class("wrap", "vasseur-dossiers-section")
        .attrs({ "aria-labelledby": "alisse-dossiers-titre" })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children("Synthèse historique & méthodologie"),
            h.h2.attrs({ id: "alisse-dossiers-titre" }).children(
              "Ce que les archives établissent — et ce qui reste à débloquer"
            )
          ),
          h.div.class("vasseur-dossiers-grid").children(
            ...ALISSE_DOSSIERS.map((card) =>
              h.article
                .class("vasseur-dossier-card", `accent-${card.accent}`)
                .children(
                  h.div.class("vasseur-dossier-head").children(
                    h.span.class("vasseur-dossier-period").children(card.period),
                    Badge(h, card.badgeStatus, card.badgeLabel)
                  ),
                  h.h3.children(card.title),
                  ...card.paragraphs.map((p) => h.p.children(p)),
                  card.bullets !== undefined &&
                    h.ul.class("vasseur-dossier-bullets").children(
                      ...card.bullets.map((b) => h.li.children(b))
                    ),
                  card.caution !== undefined &&
                    h.div.class("vasseur-caution-box").children(card.caution)
                )
            )
          )
        ),

      // SECTION 5 — QUESTIONS OUVERTES
      h.section
        .class("wrap", "alisse-questions-section")
        .attrs({ "aria-labelledby": "alisse-questions-titre" })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children("Ce qui manque, et où le chercher"),
            h.h2.attrs({ id: "alisse-questions-titre" }).children(
              "Questions ouvertes"
            )
          ),
          h.div.class("alisse-questions-grid").children(
            ...ALISSE_OPEN_QUESTIONS.map((q) =>
              h.article.class("alisse-question-card").children(
                h.div.class("vasseur-dossier-head").children(
                  h.h3.children(q.title),
                  Badge(h, q.badgeStatus, q.badgeLabel)
                ),
                h.p.children(RichText(h, q.bodyHtml))
              )
            )
          )
        )
    )
  }
})
