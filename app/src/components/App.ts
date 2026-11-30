import { Command, Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import type { MapLayerId } from "../data/types.ts"
import { DocumentsGallery } from "./DocumentsGallery.ts"
import { InquiriesView } from "./InquiriesView.ts"
import { Lightbox, LightboxMode } from "./Lightbox.ts"
import { MapLayerIdSchema, TerritoryView } from "./TerritoryView.ts"
import { TreeExplorer } from "./TreeExplorer.ts"

export const TabId = Schema.Literals([
  "arbre",
  "documents",
  "territoire",
  "enquetes"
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

export const AppMessage = UiSchema.TaggedEnum({
  ClickedTab: { tab: TabId },
  ChangedHash: { tab: TabId },
  SelectedTreePerson: { personId: Schema.String },
  JumpedTerritoryPerson: { personId: Schema.String },
  JumpedTreePlaceToTerritory: {
    placeId: Schema.String,
    layerId: MapLayerIdSchema
  },
  OpenedDocLightbox: {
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

const TABS: ReadonlyArray<{
  readonly id: TabId
  readonly label: string
  readonly shortLabel: string
}> = [
  { id: "arbre", label: "L'arbre & les lieux", shortLabel: "Arbre & lieux" },
  { id: "documents", label: "Documents originaux (29)", shortLabel: "Documents (29)" },
  { id: "territoire", label: "Cartes & graphies", shortLabel: "Cartes & graphies" },
  { id: "enquetes", label: "Enquêtes & sources", shortLabel: "Enquêtes" }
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
    OpenedDocLightbox: ($, { docIdx, docList }) =>
      $.evolve({
        lightbox: { kind: "doc" as const, docIdx, docList }
      }).run(LockBodyScroll.make({ locked: true }).pipe(Command.asNoop)),
    ChangedLightboxDoc: ($, { docIdx }) => {
      const lb = $.model.lightbox
      if (lb === null) return $.model
      return $.evolve({
        lightbox: { kind: "doc" as const, docIdx, docList: lb.docList }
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
  view: (h, model) =>
    h.div.class("app-shell").children(
      h.a.class("skip").attrs({ href: "#contenu" }).children("Aller au contenu"),
      h.nav
        .class("topbar")
        .attrs({ "aria-label": "Navigation principale" })
        .children(
          h.div.class("topbar-inner").children(
            h.button
              .class("brand")
              .attrs({ type: "button" })
              .on("click", AppMessage.ClickedTab({ tab: "arbre" }))
              .children("Dussarps"),
            h.div
              .class("nav-tabs")
              .attrs({ role: "tablist", "aria-label": "Vues de l'inventaire" })
              .children(
                ...TABS.map((t) => {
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
                AppMessage.OpenedDocLightbox({ docIdx, docList }),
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
                AppMessage.OpenedDocLightbox({ docIdx, docList })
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
                AppMessage.OpenedDocLightbox({ docIdx, docList })
            }
          }),
        model.tab === "enquetes" &&
          InquiriesView(h, {
            onEmit: {
              RequestedOpenDoc: ({ docIdx, docList }) =>
                AppMessage.OpenedDocLightbox({ docIdx, docList })
            }
          })
      ),
      model.tab !== "enquetes" &&
        h.footer.class("wrap", "compact-footer").children(
          h.div.class("compact-footer-inner").children(
            h.span.children(
              "Inventaire généalogique Dussarps · Landes & Béarn (1633–2022) · Aucune personne vivante n'est nommée."
            ),
            h.div.class("compact-footer-links").children(
              h.button
                .class("footer-link-btn")
                .attrs({ type: "button" })
                .on("click", AppMessage.ClickedTab({ tab: "enquetes" }))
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
})
