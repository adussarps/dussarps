import { Command, UiSchema } from "@effect/ui"
import { Html, HtmlSubscription } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { MAP_LAYERS, MAP_LAYER_ORDER } from "../data/maps.ts"
import { BADGE_LABELS } from "../data/tree.ts"
import type { MapLayerId } from "../data/types.ts"
import {
  SEDES_ACCENT,
  VASSEUR_ACCENT,
  VASSEUR_DOCS,
  VASSEUR_DOSSIERS,
  VASSEUR_GEN_LABELS,
  VASSEUR_LINEAGE_FILTERS,
  VASSEUR_ONLINE_SOURCES,
  VASSEUR_PERSONS,
  VASSEUR_PLACES,
  VASSEUR_PLACE_BY_ID,
  VASSEUR_PRESETS,
  VASSEUR_TREE_NODES,
  VASSEUR_TREE_PATHS,
  VASSEUR_UNION_TAGS,
  getVasseurPersonsByPlace,
  type VasseurLineageKey,
  type VasseurPerson,
  type VasseurPlace
} from "../data/vasseur.ts"
import {
  IgnLeafletMap,
  type LeafletMarkerSpec,
  type LeafletPathSpec,
  type LeafletViewTarget
} from "./IgnLeafletMap.ts"
import { Badge, RichText } from "./RichText.ts"
import { MapLayerIdSchema } from "./TerritoryView.ts"

const VasseurLineageSchema = Schema.Literals([
  "all",
  "vasseur",
  "cavel",
  "charles",
  "sedes"
])

const ScrollToMap = Command.make(
  "ScrollToVasseurMap",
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

const SetVasseurFullscreenLock = Command.make(
  "SetVasseurFullscreenLock",
  { args: { locked: Schema.Boolean } },
  ({ locked }) =>
    Effect.sync(() => {
      if (typeof document === "undefined") return
      document.body.style.overflow = locked ? "hidden" : ""
    })
)

export const VasseurViewMessage = UiSchema.TaggedEnum({
  ClickedPerson: { personId: Schema.String },
  ClickedLineageFilter: { lineage: VasseurLineageSchema },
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

export const VasseurViewEvents = UiSchema.TaggedEnum({
  RequestedOpenVasseurDoc: {
    docIdx: Schema.Number,
    docList: Schema.Array(Schema.Number)
  }
})

const VasseurViewDef = Html.component({
  name: "VasseurView",
  model: Schema.Struct({
    selectedPersonId: Schema.String,
    lineageFilter: VasseurLineageSchema,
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
  message: VasseurViewMessage,
  events: VasseurViewEvents
})

const categoryColor = (cat: VasseurPlace["category"]): string => {
  if (cat === "abbeville") return VASSEUR_ACCENT
  if (cat === "roussillon") return SEDES_ACCENT
  if (cat === "santerre") return "#9a7b4f"
  if (cat === "artois") return "#3b5f82"
  return "#5a6872"
}

const buildMiniMapData = (
  person: VasseurPerson,
  activePlaceFilter: string | null
): {
  readonly markers: ReadonlyArray<LeafletMarkerSpec>
  readonly paths: ReadonlyArray<LeafletPathSpec>
  readonly viewTarget: LeafletViewTarget
  readonly primaryPlaceId: string
  readonly accent: string
} => {
  const accent = person.lineage === "sedes" ? SEDES_ACCENT : VASSEUR_ACCENT
  const points = person.places
    .map((pl, idx) => {
      const geo = VASSEUR_PLACE_BY_ID.get(pl.placeId)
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
      id: `vp:${person.id}`,
      kind: "center",
      lat: 50.107,
      lon: 1.832,
      zoom: 14
    }
  } else if (points.length === 1) {
    const pt = points[0]!
    viewTarget = {
      id: `vp:${person.id}`,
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
      id: `vp:${person.id}`,
      kind: "bounds",
      bounds: [
        [minLat, minLon],
        [maxLat, maxLon]
      ],
      padding: 38,
      maxZoom: 15
    }
  }

  return {
    markers,
    paths,
    viewTarget,
    primaryPlaceId: activePlaceFilter ?? points[0]?.placeId ?? "abbeville-capucins-9",
    accent
  }
}

const buildBigViewTarget = (
  kind: "preset" | "place",
  key: string,
  seq: number
): LeafletViewTarget => {
  if (kind === "place") {
    const place = VASSEUR_PLACE_BY_ID.get(key)
    if (place !== undefined) {
      return {
        id: `vplace:${place.id}:${seq}`,
        kind: "center",
        lat: place.lat,
        lon: place.lon,
        zoom: place.zoom
      }
    }
  }
  const preset =
    VASSEUR_PRESETS.find((p) => p.id === key) ?? VASSEUR_PRESETS[0]!
  if (preset.kind === "bounds") {
    return {
      id: `vpreset:${preset.id}:${seq}`,
      kind: "bounds",
      bounds: preset.bounds,
      padding: 32,
      maxZoom: preset.maxZoom
    }
  }
  return {
    id: `vpreset:${preset.id}:${seq}`,
    kind: "center",
    lat: preset.lat,
    lon: preset.lon,
    zoom: preset.zoom
  }
}

const buildBigMapMarkers = (
  selectedPlaceId: string
): ReadonlyArray<LeafletMarkerSpec> =>
  VASSEUR_PLACES.map((place): LeafletMarkerSpec => {
    const isSelected = place.id === selectedPlaceId
    const color = categoryColor(place.category)
    const isHouse = place.category === "abbeville"
    const isSedes = place.category === "roussillon"

    if (isHouse) {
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

    if (isSedes || place.category === "etape") {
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
      radius: place.id === "saint-pol" || place.id === "soyecourt" || place.id === "equirre" ? 10 : 8,
      fillColor: color,
      fillOpacity: 0.9,
      strokeColor: "#fcf9f3",
      strokeWeight: 2,
      tooltip: `${place.label} · ${place.period}`,
      selected: isSelected
    }
  })

const BIG_MAP_TRAJECTORY: ReadonlyArray<LeafletPathSpec> = [
  // Équirre → Saint-Pol → Abbeville (lignée Vasseur)
  { fromLat: 50.47284, fromLon: 2.23592, toLat: 50.38114, toLon: 2.33694, curveSign: 1 },
  { fromLat: 50.38114, fromLon: 2.33694, toLat: 50.1087, toLon: 1.83333, curveSign: -1 },
  // Soyécourt → Abbeville (Cavel)
  { fromLat: 49.86426, fromLon: 2.79434, toLat: 50.1087, toLon: 1.83333, curveSign: 1 },
  // Aire-sur-la-Lys → Abbeville (Charles)
  { fromLat: 50.64378, fromLon: 2.40336, toLat: 50.10412, toLon: 1.82996, curveSign: 1 },
  // Abbeville → Sorède/Céret (Jacques Vasseur)
  { fromLat: 50.10412, fromLon: 1.82996, toLat: 42.52719, toLon: 2.96559, curveSign: -1 },
  // Pia → Laroque-des-Albères (Cap. Michel Sèdes)
  { fromLat: 42.74701, fromLon: 2.91526, toLat: 42.52932, toLon: 2.93088, curveSign: 1 }
]

const renderVasseurDossier = VasseurViewDef.fragment(
  (
    h,
    person: VasseurPerson,
    activePlaceFilter: string | null,
    miniMapLayer: MapLayerId
  ) => {
    const mm = buildMiniMapData(person, activePlaceFilter)

    return h.aside
      .class("dossier")
      .attrs({ "aria-live": "polite", "aria-label": "Fiche de l'ancêtre Vasseur ou Sèdes" })
      .children(
        h.div.class("dossier-block", "portrait-block", person.lineage === "sedes" && "is-sedes").children(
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
                "aria-label": "Voir sur la grande carte des maisons Vasseur et Sèdes"
              })
              .on(
                "click",
                VasseurViewMessage.ClickedJumpToBigMap({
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
                    VasseurViewMessage.ClickedMiniMapLayer({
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
                VasseurViewMessage.ClickedPlaceFilter({ placeId: key })
              )
          ),
          person.places.length > 0 &&
            h.div.class("place-pills").children(
              ...person.places.map((pl, idx) => {
                const active = activePlaceFilter === pl.placeId
                const count = getVasseurPersonsByPlace(pl.placeId).length
                return h.button
                  .class("place-pill", active && "is-active")
                  .attrs({
                    type: "button",
                    "aria-pressed": active ? "true" : "false"
                  })
                  .on(
                    "click",
                    VasseurViewMessage.ClickedPlaceFilter({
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
                      .children(
                        `${count} ${count > 1 ? "fiches" : "fiche"}`
                      )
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

export const VasseurView = VasseurViewDef.make({
  init: () => ({
    selectedPersonId: "jacques-1933",
    lineageFilter: "all" as VasseurLineageKey,
    placeFilter: null,
    miniMapLayer: "planign" as MapLayerId,
    bigMapLayer: "planign" as MapLayerId,
    compareSatellite: false,
    overlayOpacity: 65,
    selectedPlaceId: "abbeville-capucins-9",
    activePresetId: "abbeville",
    viewTargetKind: "preset" as const,
    viewTargetKey: "abbeville",
    viewSeq: 1,
    isFullscreen: false
  }),
  update: {
    ClickedPerson: ($, { personId }) =>
      VASSEUR_PERSONS[personId] !== undefined
        ? $.evolve({ selectedPersonId: personId })
        : $.model,
    ClickedLineageFilter: ($, { lineage }) =>
      $.evolve({ lineageFilter: lineage, placeFilter: null }),
    ClickedPlaceFilter: ($, { placeId }) =>
      $.evolve({
        placeFilter: $.model.placeFilter === placeId ? null : placeId,
        lineageFilter: "all" as VasseurLineageKey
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
        ScrollToMap.make({ elementId: "vasseur-carte" }).pipe(Command.asNoop)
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
      VASSEUR_PLACE_BY_ID.has(placeId)
        ? $.evolve({ selectedPlaceId: placeId })
        : $.model,
    ClickedPlaceCard: ($, { placeId }) =>
      VASSEUR_PLACE_BY_ID.has(placeId)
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
        VasseurViewEvents.RequestedOpenVasseurDoc({
          docIdx,
          docList: VASSEUR_DOCS.map((d) => d.idx)
        })
      ),
    ClickedToggleFullscreen: ($) => {
      const next = !$.model.isFullscreen
      return $.evolve({ isFullscreen: next }).run(
        SetVasseurFullscreenLock.make({ locked: next }).pipe(Command.asNoop)
      )
    },
    PressedEscape: ($) =>
      $.model.isFullscreen
        ? $.evolve({ isFullscreen: false }).run(
            SetVasseurFullscreenLock.make({ locked: false }).pipe(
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
              message: VasseurViewMessage.PressedEscape(),
              whileTyping: true
            }
          ])
        ]
      : [],
  view: (h, model) => {
    const selectedPerson =
      VASSEUR_PERSONS[model.selectedPersonId] ??
      VASSEUR_PERSONS["jacques-1933"]!
    const selectedPlace =
      VASSEUR_PLACE_BY_ID.get(model.selectedPlaceId) ?? VASSEUR_PLACES[0]!
    const placeAncestors = getVasseurPersonsByPlace(selectedPlace.id)

    const matchingByPlace: ReadonlySet<string> =
      model.placeFilter !== null
        ? new Set(getVasseurPersonsByPlace(model.placeFilter).map((p) => p.id))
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
      (model.activePresetId === "france" ||
        model.activePresetId === "nord" ||
        model.activePresetId === "roussillon")
    const bigMarkersJson = JSON.stringify(
      buildBigMapMarkers(model.selectedPlaceId)
    )
    const bigPathsJson = JSON.stringify(showBigPaths ? BIG_MAP_TRAJECTORY : [])
    const bigViewTargetJson = JSON.stringify(
      buildBigViewTarget(model.viewTargetKind, model.viewTargetKey, model.viewSeq)
    )
    const activeBigLayerCfg = MAP_LAYERS[model.bigMapLayer]

    const placeGroups: ReadonlyArray<{
      readonly title: string
      readonly cat: VasseurPlace["category"]
      readonly items: ReadonlyArray<VasseurPlace>
    }> = [
      {
        title: "Abbeville — les 5 adresses (1896–1978)",
        cat: "abbeville",
        items: VASSEUR_PLACES.filter((p) => p.category === "abbeville")
      },
      {
        title: "Artois & Ternois (1550–1927)",
        cat: "artois",
        items: VASSEUR_PLACES.filter((p) => p.category === "artois")
      },
      {
        title: "Santerre & étapes (Soyécourt · Valence · Billère)",
        cat: "santerre",
        items: VASSEUR_PLACES.filter(
          (p) => p.category === "santerre" || p.category === "etape"
        )
      },
      {
        title: "Roussillon — branche Sèdes (Pia · Laroque · Sorède · Céret)",
        cat: "roussillon",
        items: VASSEUR_PLACES.filter((p) => p.category === "roussillon")
      }
    ]

    return h.div.class("view-vasseur", "theme-vasseur").children(
      // HERO
      h.header.class("wrap", "hero-header", "vasseur-hero").children(
        h.div.class("vasseur-banner-pill").children(
          h.span.class("vasseur-pill-dot"),
          "Seconde branche · Artois, Picardie & Roussillon (1550–2021)"
        ),
        h.h1.children("Vasseur & Sèdes"),
        h.p.class("lede").children(
          "Ascendance de Jacques Vasseur (1933–2018) et de la branche alliée Sèdes : dix générations patrilinéaires d'Équirre et Saint-Pol-sur-Ternoise à la dynastie médicale d'Abbeville (dont le P. Jean-Marie Vasseur, 7ᵉ Supérieur général des Pères Blancs), fermiers-notables Cavel × Lematte de Soyécourt, lignée Charles × Richard d'Aire-sur-la-Lys, et lignée catalane du Capitaine Michel Sèdes entre Pia et Laroque-des-Albères."
        ),
        h.div.class("name-note", "vasseur-note").children(
          h.p.children(
            h.b.children("Code de preuve & vie privée — "),
            "Aucune donnée privée (date de naissance, adresse personnelle ou descendance vivante) n'est publiée ; seul le nom de Michèle Sèdes, déjà publié dans l'avis de décès de Jacques Vasseur (2018), figure pour matérialiser l'union Vasseur × Sèdes. Les actes de la Somme (Abbeville et Soyécourt) sont lus sur originaux ",
            h.b.children("[Lu sur acte]"),
            " ; les portails AD62 (Pas-de-Calais) et AD66 (Pyrénées-Orientales) étant en maintenance HTTP 503 lors de l'enquête, la remontée artésienne 1550–1861 est balisée ",
            h.b.children("[Indexé]"),
            " (croisée avec l'arbre familial direct et le ",
            h.i.children("Bulletin administratif de l'instruction publique"),
            " de 1873) et les greffes nobiliaires non sourcées avant 1660 sont écartées."
          )
        ),
        h.div.class("header-metrics").children(
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("10–12 gén."),
            h.span.class("metric-lbl").children("1550–2021 · 4 lignées")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("5 adresses"),
            h.span.class("metric-lbl").children("Abbeville (Capucins · Hôtel-Dieu · St-Jacques)")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("17 lieux IGN"),
            h.span.class("metric-lbl").children("Artois · Santerre · Drôme · Roussillon")
          ),
          h.div.class("metric-item").children(
            h.span.class("metric-val").children("Légion d'honneur"),
            h.span.class("metric-lbl").children("Cap. Michel Sèdes (1911–1981 · décret 1963)")
          )
        )
      ),

      // SECTION 1 — ARBRE INTERACTIF + FICHE + MINI-CARTE
      h.section
        .class("wrap", "tree-section")
        .attrs({ "aria-labelledby": "vasseur-arbre-titre" })
        .children(
          h.h2.attrs({ id: "vasseur-arbre-titre" }).children(
            "Arbre ascendant Vasseur & Sèdes"
          ),
          h.p.class("sub").children(
            "Cliquer un individu affiche sa fiche sourcée et ses maisons sur la carte IGN. Les bordures pleines bleu indigo sont prouvées sur actes AD80 ou sources officielles ; les bordures ocres sont indexées en attente de relecture AD62 ; le vert sarcelle identifie la branche Sèdes (Roussillon)."
          ),
          h.div.class("tree-toolbar").children(
            h.div
              .class("filter-pills")
              .attrs({ role: "group", "aria-label": "Filtrer par lignée Vasseur ou Sèdes" })
              .children(
                ...VASSEUR_LINEAGE_FILTERS.map((f) => {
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
                      VasseurViewMessage.ClickedLineageFilter({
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
                    VASSEUR_PLACE_BY_ID.get(model.placeFilter)?.label ??
                      model.placeFilter
                  ),
                  ` (${matchingByPlace.size} ${matchingByPlace.size > 1 ? "fiches" : "fiche"})`
                ),
                h.button
                  .class("btn-link", "secondary", "btn-sm")
                  .attrs({ type: "button" })
                  .on("click", VasseurViewMessage.ClearedPlaceFilter())
                  .children("Tout afficher")
              )
          ),
          h.div.class("tree-layout").children(
            h.div.class("tree-frame").children(
              h.div.class("tree-scroll").children(
                h.svg
                  .class("tree")
                  .attrs({
                    viewBox: "0 0 1200 1054",
                    role: "img",
                    "aria-label":
                      "Arbre généalogique interactif des branches Vasseur, Cavel-Lematte, Charles-Richard et Sèdes, de 1550 à 2021"
                  })
                  .children(
                    ...VASSEUR_GEN_LABELS.map((g) =>
                      h.svgText
                        .class("gen-lbl")
                        .attrs({ x: "8", y: String(g.y) })
                        .children(g.label)
                    ),
                    // Encadré discret pour la branche Sèdes (Roussillon)
                    h.rect.class("branch-group-sedes").attrs({
                      x: "942",
                      y: "564",
                      width: "252",
                      height: "344",
                      rx: "8"
                    }),
                    h.svgText
                      .class("branch-group-sedes-lbl")
                      .attrs({ x: "1068", y: "582", "text-anchor": "middle" })
                      .children("Branche Sèdes · Roussillon (66)"),
                    ...VASSEUR_TREE_PATHS.map((p) =>
                      h.path.class(p.cls).attrs({ d: p.d })
                    ),
                    ...VASSEUR_UNION_TAGS.map((t) =>
                      h.svgText
                        .class("tag")
                        .attrs({
                          x: String(t.x),
                          y: String(t.y),
                          "text-anchor": "middle"
                        })
                        .children(t.label ?? "×")
                    ),
                    ...VASSEUR_TREE_NODES.map((node) => {
                      const person = VASSEUR_PERSONS[node.id]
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
                          VasseurViewMessage.ClickedPerson({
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
                  "Lu sur acte AD80 / officiel"
                ),
                h.span.children(
                  h.i.class("swatch-box", "indexe"),
                  "Indexé Artois (à relire AD62)"
                ),
                h.span.children(
                  h.i.class("swatch-box", "sedes"),
                  "Branche Sèdes · Roussillon (officiel)"
                ),
                h.span.children(
                  h.i.class("swatch-box", "inconnu"),
                  "À débloquer (mairies 66 / AD66)"
                )
              )
            ),
            renderVasseurDossier(
              h,
              selectedPerson,
              model.placeFilter,
              model.miniMapLayer
            )
          )
        ),

      // SECTION 2 — GRANDE CARTE INTERACTIVE DES MAISONS & LIEUX
      h.section
        .class("wrap", "territory-section", "vasseur-map-section")
        .attrs({ id: "vasseur-carte", "aria-labelledby": "vasseur-carte-titre" })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children(
              "Cartographie IGN interactive · Maisons & trajectoires (1550–2021)"
            ),
            h.h2.attrs({ id: "vasseur-carte-titre" }).children(
              "Carte des maisons et lieux de vie"
            ),
            h.p.class("sub").children(
              "Les cinq adresses d'Abbeville géolocalisées à la parcelle (9, 14 et 18 rue des Capucins, 32 rue de l'Hôtel-Dieu, 2 Grand-Rue Saint-Jacques), les villages d'Artois et du Santerre, Valence, Billère et le Roussillon (Pia, Laroque-des-Albères, Sorède, Céret). Changer de fond IGN ou activer la superposition aérienne pour comparer les maisons d'hier et d'aujourd'hui."
            )
          ),
          h.div.class("viz-card", "map-card-wide").children(
            h.div
              .class("map-stage-wrap", model.isFullscreen && "is-fullscreen")
              .children(
                h.div.class("map-head").children(
                  h.h3.children(
                    "Artois · Abbeville · Soyécourt · Roussillon (17 repères)"
                  ),
                  h.button
                    .class("btn-link", "secondary", "btn-sm")
                    .attrs({
                      type: "button",
                      "aria-pressed": model.isFullscreen ? "true" : "false"
                    })
                    .on("click", VasseurViewMessage.ClickedToggleFullscreen())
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
                            VasseurViewMessage.ClickedBigMapLayer({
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
                      .on("click", VasseurViewMessage.ToggledCompareSatellite())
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
                            return VasseurViewMessage.UpdatedOverlayOpacity({
                              opacity: Number.isNaN(parsed) ? 65 : parsed
                            })
                          })
                      )
                  )
                ),
                h.div.class("map-presets").children(
                  h.span.class("map-presets-lbl").children("Zooms rapides :"),
                  ...VASSEUR_PRESETS.map((preset) => {
                    const active = model.activePresetId === preset.id
                    return h.button
                      .class("map-preset-btn", active && "is-active")
                      .attrs({
                        type: "button",
                        "aria-pressed": active ? "true" : "false"
                      })
                      .on(
                        "click",
                        VasseurViewMessage.ClickedBigMapPreset({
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
                        "Carte interactive IGN des maisons et lieux des branches Vasseur et Sèdes"
                    })
                    .layer(bigBaseLayer)
                    .overlayLayer(bigOverlayLayer)
                    .overlayOpacity(model.overlayOpacity)
                    .markersJson(bigMarkersJson)
                    .pathsJson(bigPathsJson)
                    .viewTargetJson(bigViewTargetJson)
                    .showScale(true)
                    .accentColor(VASSEUR_ACCENT)
                    .on("place-select", ({ key }) =>
                      VasseurViewMessage.SelectedBigMapPlace({ placeId: key })
                    )
                )
              ),
            h.div.class("map-legend").children(
              h.span.children(
                h.i.class("leg-dot", "vas-abbeville"),
                "Maisons & Carmel d'Abbeville (zoom 17)"
              ),
              h.span.children(
                h.i.class("leg-dot", "vas-artois"),
                "Artois & Ternois (Équirre · Saint-Pol · Aire)"
              ),
              h.span.children(
                h.i.class("leg-dot", "des"),
                "Santerre (Soyécourt · Cavel × Lematte)"
              ),
              h.span.children(
                h.i.class("leg-dot", "vas-sedes"),
                "Roussillon · branche Sèdes (Pia · Laroque · Céret)"
              ),
              h.span.children(
                h.i.class("leg-dot", "ds"),
                "Étapes (Valence · Billère)"
              )
            ),
            // Panneau détail du lieu sélectionné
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
                          VasseurViewMessage.ClickedPerson({ personId: p.id })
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
            // Index cliquable des 17 maisons & communes par région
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
                          VasseurViewMessage.ClickedPlaceCard({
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

      // SECTION 3 — DOCUMENTS ORIGINAUX À LIRE (8 ACTES AD80 + SOURCES EN LIGNE)
      h.section
        .class("wrap", "docs-section", "vasseur-docs-section")
        .attrs({
          id: "vasseur-docs",
          "aria-labelledby": "vasseur-docs-titre"
        })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children(
              "Archives départementales de la Somme (AD80) · 1851–1945"
            ),
            h.h2.attrs({ id: "vasseur-docs-titre" }).children(
              "Documents originaux à lire (12 actes)"
            ),
            h.p.class("sub").children(
              "Cliquer n'importe quelle vue ouvre la salle de lecture plein écran avec zoom jusqu'à 225 %, repères exacts sur la page et lien vers la cote aux AD Somme."
            )
          ),
          h.div.class("docs-grid").children(
            ...VASSEUR_DOCS.map((doc) =>
              h.article.class("doc-card").children(
                h.button
                  .class("doc-card-media")
                  .attrs({
                    type: "button",
                    "aria-label": `Ouvrir et zoomer : ${doc.titreCourt}`
                  })
                  .on(
                    "click",
                    VasseurViewMessage.ClickedDocCard({ docIdx: doc.idx })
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
                        VasseurViewMessage.ClickedDocCard({ docIdx: doc.idx })
                      )
                      .children("Ouvrir en grand"),
                    h.a
                      .class("doc-ext-link")
                      .attrs({
                        href: doc.lien,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Source AD80 ↗")
                  )
                )
              )
            )
          ),
          h.div.class("vasseur-online-block").children(
            h.h3.class("vasseur-online-title").children(
              "Sources officielles consultables en ligne (Artois & Roussillon)"
            ),
            h.div.class("vasseur-online-grid").children(
              ...VASSEUR_ONLINE_SOURCES.map((src) =>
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

      // SECTION 4 — DOSSIERS DE SYNTHÈSE & SOURCES
      h.section
        .class("wrap", "vasseur-dossiers-section")
        .attrs({ "aria-labelledby": "vasseur-dossiers-titre" })
        .children(
          h.div.class("view-intro").children(
            h.div.class("kicker").children(
              "Synthèse historique & méthodologie"
            ),
            h.h2.attrs({ id: "vasseur-dossiers-titre" }).children(
              "Ce que les archives établissent — et ce qui reste à débloquer"
            )
          ),
          h.div.class("vasseur-dossiers-grid").children(
            ...VASSEUR_DOSSIERS.map((card) =>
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
        )
    )
  }
})
