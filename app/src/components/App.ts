import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import type { MapLayerId } from "../data/types.ts"
import { DocumentsGallery } from "./DocumentsGallery.ts"
import { InquiriesView } from "./InquiriesView.ts"
import {
  Lightbox,
  LightboxCollection,
  LightboxMode
} from "./Lightbox.ts"
import { MapLayerIdSchema, TerritoryView } from "./TerritoryView.ts"
import { TreeExplorer } from "./TreeExplorer.ts"
import { AlisseView } from "./AlisseView.ts"
import { VasseurView } from "./VasseurView.ts"

export const TabId = Schema.Literals([
  "arbre",
  "documents",
  "territoire",
  "enquetes",
  "vasseur",
  "alisse"
])

export type TabId = typeof TabId.Type

export const parseHashToTab = (rawHash: string): TabId => {
  const h = rawHash.replace(/^#/, "").toLowerCase().trim()
  if (h === "documents" || h === "liseuse") return "documents"
  if (h === "territoire" || h === "cartographie" || h === "chronologie") {
    return "territoire"
  }
  if (
    h === "enquetes" ||
    h === "branches" ||
    h === "manque" ||
    h === "bibliographie"
  ) {
    return "enquetes"
  }
  if (h === "vasseur" || h === "sedes" || h === "vasseur-carte") {
    return "vasseur"
  }
  if (
    h === "alisse" ||
    h === "maerten" ||
    h === "desmont" ||
    h === "norbert" ||
    h === "laurence" ||
    h === "alisse-carte"
  ) {
    return "alisse"
  }
  return "arbre"
}

const SyncHash = Command.make(
  "SyncHash",
  { args: { tab: TabId, scrollTop: Schema.Boolean } },
  ({ tab, scrollTop }) =>
    Effect.sync(() => {
      if (typeof window === "undefined") return
      const target = `#${tab}`
      if (window.location.hash !== target) {
        window.history.replaceState(null, "", target)
      }
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: "instant" })
      }
    })
)

const LockBodyScroll = Command.make(
  "LockBodyScroll",
  { args: { locked: Schema.Boolean } },
  ({ locked }) =>
    Effect.sync(() => {
      if (typeof document === "undefined") return
      document.body.style.overflow = locked ? "hidden" : ""
    })
)

const ScrollToSection = Command.make(
  "ScrollToSection",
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

export const AppMessage = UiSchema.TaggedEnum({
  ClickedTab: { tab: TabId },
  ClickedSectionAnchor: { elementId: Schema.String },
  ChangedHash: { tab: TabId },
  SelectedTreePerson: { personId: Schema.String },
  JumpedTerritoryPerson: { personId: Schema.String },
  JumpedTreePlaceToTerritory: {
    placeId: Schema.String,
    layerId: MapLayerIdSchema
  },
  OpenedDocLightbox: {
    collection: LightboxCollection,
    docIdx: Schema.Number,
    docList: Schema.Array(Schema.Number)
  },
  ChangedLightboxDoc: { docIdx: Schema.Number },
  ClosedLightbox: {}
})

const AppDef = Html.component({
  name: "App",
  props: Schema.Struct({
    initialTab: TabId
  }),
  model: Schema.Struct({
    tab: TabId,
    selectedPersonId: Schema.String,
    territoryInitialPlaceId: Schema.String,
    territoryInitialLayerId: MapLayerIdSchema,
    territoryFocusPlace: Schema.Boolean,
    lightbox: Schema.NullOr(LightboxMode)
  }),
  message: AppMessage
})

const DUSSARPS_TABS: ReadonlyArray<{
  readonly id: TabId
  readonly label: string
  readonly shortLabel: string
}> = [
  { id: "arbre", label: "L'arbre & les lieux", shortLabel: "Arbre & lieux" },
  { id: "documents", label: "Documents originaux (29)", shortLabel: "Documents (29)" },
  { id: "territoire", label: "Cartes & graphies", shortLabel: "Cartes & graphies" },
  { id: "enquetes", label: "Enquêtes & sources", shortLabel: "Enquêtes" }
]

const VASSEUR_ANCHORS: ReadonlyArray<{
  readonly id: string
  readonly label: string
  readonly shortLabel: string
}> = [
  { id: "vasseur-arbre-titre", label: "Arbre (1550–2021)", shortLabel: "Arbre" },
  { id: "vasseur-carte", label: "Carte des maisons (17)", shortLabel: "Maisons" },
  { id: "vasseur-docs", label: "Originaux à lire (12)", shortLabel: "Originaux (12)" },
  { id: "vasseur-dossiers-titre", label: "Dossiers & sources", shortLabel: "Dossiers" }
]

const ALISSE_ANCHORS: ReadonlyArray<{
  readonly id: string
  readonly label: string
  readonly shortLabel: string
}> = [
  { id: "alisse-arbre-titre", label: "Arbre (1788–2021)", shortLabel: "Arbre" },
  { id: "alisse-carte", label: "Carte des lieux (14)", shortLabel: "Carte" },
  { id: "alisse-docs", label: "Originaux à lire (2)", shortLabel: "Originaux (2)" },
  { id: "alisse-dossiers-titre", label: "Dossiers & sources", shortLabel: "Dossiers" },
  { id: "alisse-questions-titre", label: "Questions ouvertes", shortLabel: "Questions" }
]

export const App = AppDef.make({
  init: ($) => ({
    tab: $.props.initialTab,
    selectedPersonId: "georges-1926",
    territoryInitialPlaceId: "Tilh",
    territoryInitialLayerId: "etatmajor" as MapLayerId,
    territoryFocusPlace: false,
    lightbox: null
  }),
  update: {
    ClickedTab: ($, { tab }) =>
      $.evolve({
        tab,
        territoryFocusPlace:
          tab === "territoire" ? false : $.model.territoryFocusPlace
      }).run(SyncHash.make({ tab, scrollTop: true }).pipe(Command.asNoop)),
    ClickedSectionAnchor: ($, { elementId }) =>
      $.evolve({}).run(ScrollToSection.make({ elementId }).pipe(Command.asNoop)),
    ChangedHash: ($, { tab }) =>
      tab === $.model.tab ? $.model : $.evolve({ tab }),
    SelectedTreePerson: ($, { personId }) =>
      $.evolve({ selectedPersonId: personId }),
    JumpedTerritoryPerson: ($, { personId }) =>
      $.evolve({
        tab: "arbre" as TabId,
        selectedPersonId: personId
      }).run(
        SyncHash.make({ tab: "arbre", scrollTop: true }).pipe(Command.asNoop)
      ),
    JumpedTreePlaceToTerritory: ($, { placeId, layerId }) =>
      $.evolve({
        tab: "territoire" as TabId,
        territoryInitialPlaceId: placeId,
        territoryInitialLayerId: layerId,
        territoryFocusPlace: true
      }).run(
        SyncHash.make({ tab: "territoire", scrollTop: true }).pipe(
          Command.asNoop
        )
      ),
    OpenedDocLightbox: ($, { collection, docIdx, docList }) =>
      $.evolve({
        lightbox: { kind: "doc" as const, collection, docIdx, docList }
      }).run(LockBodyScroll.make({ locked: true }).pipe(Command.asNoop)),
    ChangedLightboxDoc: ($, { docIdx }) => {
      const lb = $.model.lightbox
      if (lb === null) return $.model
      return $.evolve({
        lightbox: {
          kind: "doc" as const,
          collection: lb.collection,
          docIdx,
          docList: lb.docList
        }
      })
    },
    ClosedLightbox: ($) =>
      $.evolve({ lightbox: null }).run(
        LockBodyScroll.make({ locked: false }).pipe(Command.asNoop)
      )
  },
  subscriptions: () => [
    Subscription.direct<undefined, typeof AppMessage.Type>(
      "HashChange",
      undefined,
      undefined,
      (_ctx, controls) => {
        if (typeof window === "undefined") return () => {}
        const onHashChange = () => {
          controls.emit(
            AppMessage.ChangedHash({ tab: parseHashToTab(window.location.hash) })
          )
        }
        window.addEventListener("hashchange", onHashChange)
        return () => window.removeEventListener("hashchange", onHashChange)
      }
    )
  ],
  view: (h, model) => {
    const isDussarps = model.tab !== "vasseur" && model.tab !== "alisse"
    return h.div
      .class(
        "app-shell",
        model.tab === "vasseur" && "theme-vasseur",
        model.tab === "alisse" && "theme-alisse"
      )
      .children(
        h.a
          .class("skip")
          .attrs({ href: "#contenu" })
          .children("Aller au contenu"),
        h.nav
          .class("topbar")
          .attrs({ "aria-label": "Navigation principale" })
          .children(
            h.div.class("topbar-inner").children(
              h.div
                .class("branch-switcher")
                .attrs({
                  role: "group",
                  "aria-label": "Changer de branche familiale"
                })
                .children(
                  h.button
                    .class(
                      "branch-pill",
                      "branch-pill-dussarps",
                      isDussarps && "is-active"
                    )
                    .attrs({
                      type: "button",
                      "aria-pressed": isDussarps ? "true" : "false"
                    })
                    .on("click", AppMessage.ClickedTab({ tab: "arbre" }))
                    .children(
                      h.span.class("branch-dot", "dot-dussarps"),
                      "Dussarps"
                    ),
                  h.button
                    .class(
                      "branch-pill",
                      "branch-pill-vasseur",
                      model.tab === "vasseur" && "is-active"
                    )
                    .attrs({
                      type: "button",
                      "aria-pressed": model.tab === "vasseur" ? "true" : "false"
                    })
                    .on("click", AppMessage.ClickedTab({ tab: "vasseur" }))
                    .children(
                      h.span.class("branch-dot", "dot-vasseur"),
                      h.span.class("branch-lbl-full").children("Vasseur & Sèdes"),
                      h.span.class("branch-lbl-short").children("Vasseur")
                    ),
                  h.button
                    .class(
                      "branch-pill",
                      "branch-pill-alisse",
                      model.tab === "alisse" && "is-active"
                    )
                    .attrs({
                      type: "button",
                      "aria-pressed": model.tab === "alisse" ? "true" : "false"
                    })
                    .on("click", AppMessage.ClickedTab({ tab: "alisse" }))
                    .children(
                      h.span.class("branch-dot", "dot-alisse"),
                      h.span.class("branch-lbl-full").children("Alisse & Maerten"),
                      h.span.class("branch-lbl-short").children("Alisse")
                    )
                ),
              isDussarps
                ? h.div
                    .class("nav-tabs")
                    .attrs({
                      role: "tablist",
                      "aria-label": "Vues de la branche Dussarps"
                    })
                    .children(
                      ...DUSSARPS_TABS.map((t) => {
                        const active = model.tab === t.id
                        return h.button
                          .class("nav-tab", active && "is-active")
                          .attrs({
                            type: "button",
                            role: "tab",
                            "aria-selected": active ? "true" : "false",
                            "data-tab": t.id
                          })
                          .on("click", AppMessage.ClickedTab({ tab: t.id }))
                          .children(
                            h.span.class("nav-tab-full").children(t.label),
                            h.span.class("nav-tab-short").children(t.shortLabel)
                          )
                      }),
                      h.a
                        .class("nav-ext")
                        .attrs({ href: "registres.html" })
                        .children("Registres (837)")
                    )
                : model.tab === "vasseur"
                  ? h.div
                      .class("nav-tabs")
                      .attrs({
                        role: "navigation",
                        "aria-label": "Sections de la branche Vasseur & Sèdes"
                      })
                      .children(
                        ...VASSEUR_ANCHORS.map((a) =>
                          h.button
                            .class("nav-tab")
                            .attrs({ type: "button" })
                            .on(
                              "click",
                              AppMessage.ClickedSectionAnchor({
                                elementId: a.id
                              })
                            )
                            .children(
                              h.span.class("nav-tab-full").children(a.label),
                              h.span.class("nav-tab-short").children(a.shortLabel)
                            )
                        )
                      )
                  : h.div
                      .class("nav-tabs")
                      .attrs({
                        role: "navigation",
                        "aria-label": "Sections de la branche Alisse & Maerten"
                      })
                      .children(
                        ...ALISSE_ANCHORS.map((a) =>
                          h.button
                            .class("nav-tab")
                            .attrs({ type: "button" })
                            .on(
                              "click",
                              AppMessage.ClickedSectionAnchor({
                                elementId: a.id
                              })
                            )
                            .children(
                              h.span.class("nav-tab-full").children(a.label),
                              h.span.class("nav-tab-short").children(a.shortLabel)
                            )
                        )
                      )
            )
          ),
        h.main.attrs({ id: "contenu" }).children(
          model.tab === "arbre" &&
            TreeExplorer(h, {
              props: { selectedPersonId: model.selectedPersonId },
              onEmit: {
                SelectedPerson: ({ personId }) =>
                  AppMessage.SelectedTreePerson({ personId }),
                RequestedOpenDoc: ({ docIdx, docList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "dussarps",
                    docIdx,
                    docList
                  }),
                RequestedOpenDocumentsTab: () =>
                  AppMessage.ClickedTab({ tab: "documents" }),
                RequestedOpenTerritoryPlace: ({ placeId, layerId }) =>
                  AppMessage.JumpedTreePlaceToTerritory({ placeId, layerId })
              }
            }),
          model.tab === "documents" &&
            DocumentsGallery(h, {
              onEmit: {
                RequestedOpenDoc: ({ docIdx, docList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "dussarps",
                    docIdx,
                    docList
                  })
              }
            }),
          model.tab === "territoire" &&
            TerritoryView(h, {
              props: {
                initialPlaceId: model.territoryInitialPlaceId,
                initialLayerId: model.territoryInitialLayerId,
                initialFocusPlace: model.territoryFocusPlace
              },
              onEmit: {
                RequestedJumpPerson: ({ personId }) =>
                  AppMessage.JumpedTerritoryPerson({ personId }),
                RequestedOpenDoc: ({ docIdx, docList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "dussarps",
                    docIdx,
                    docList
                  }),
                RequestedOpenVillagePhoto: ({ photoIdx, photoList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "lieux",
                    docIdx: photoIdx,
                    docList: photoList
                  })
              }
            }),
          model.tab === "enquetes" &&
            InquiriesView(h, {
              onEmit: {
                RequestedOpenDoc: ({ docIdx, docList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "dussarps",
                    docIdx,
                    docList
                  })
              }
            }),
          model.tab === "vasseur" &&
            VasseurView(h, {
              onEmit: {
                RequestedOpenVasseurDoc: ({ docIdx, docList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "vasseur",
                    docIdx,
                    docList
                  })
              }
            }),
          model.tab === "alisse" &&
            AlisseView(h, {
              onEmit: {
                RequestedOpenAlisseDoc: ({ docIdx, docList }) =>
                  AppMessage.OpenedDocLightbox({
                    collection: "alisse",
                    docIdx,
                    docList
                  })
              }
            })
        ),
        model.tab !== "enquetes" &&
          h.footer.class("wrap", "compact-footer").children(
            h.div.class("compact-footer-inner").children(
              h.span.children(
                model.tab === "vasseur"
                  ? "Branche Vasseur & Sèdes · Artois, Picardie & Roussillon (1550–2021) · Aucune personne vivante n'est nommée."
                  : model.tab === "alisse"
                    ? "Branche Alisse & Maerten · 7 Vallées & Flandre (1788–2021) · Souche publique uniquement, aucune descendance vivante."
                    : "Inventaire généalogique Dussarps · Landes & Béarn (1633–2022) · Aucune personne vivante n'est nommée."
              ),
              h.div.class("compact-footer-links").children(
                h.button
                  .class("footer-link-btn")
                  .attrs({ type: "button" })
                  .on(
                    "click",
                    model.tab === "alisse"
                      ? AppMessage.ClickedSectionAnchor({
                          elementId: "alisse-docs"
                        })
                      : model.tab === "vasseur"
                        ? AppMessage.ClickedSectionAnchor({
                            elementId: "vasseur-docs"
                          })
                        : AppMessage.ClickedTab({ tab: "enquetes" })
                  )
                  .children("Sources & cotes d'archives"),
                h.a.attrs({ href: "registres.html" }).children(
                  "Registres complets (837 vues)"
                )
              )
            )
          ),
        model.lightbox !== null &&
          Lightbox(h, {
            props: { mode: model.lightbox },
            onEmit: {
              RequestedClose: () => AppMessage.ClosedLightbox(),
              RequestedDocChange: ({ docIdx }) =>
                AppMessage.ChangedLightboxDoc({ docIdx })
            }
          })
      )
  }
})
