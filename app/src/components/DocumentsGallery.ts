import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { DOCS, DOC_GROUP_COUNTS, plainText } from "../data/docs.ts"
import { PERSON_LIST } from "../data/tree.ts"
import type { DocEntry } from "../data/types.ts"
import { RichText } from "./RichText.ts"

const DocFilterSchema = Schema.Literals([
  "all",
  "direct",
  "tilh",
  "bearn",
  "riviere"
])

type DocFilter = typeof DocFilterSchema.Type

const DIRECT_DOC_SET = new Set<number>(
  PERSON_LIST.flatMap((p) => p.docs.map((d) => d.idx))
)

const GROUP_LABELS: Readonly<Record<DocEntry["groupe"], string>> = {
  tilh: "Tilh (40)",
  bearn: "Béarn (64)",
  riviere: "Rivière (40)"
}

const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

export const DocumentsGalleryMessage = UiSchema.TaggedEnum({
  ClickedFilter: { filter: DocFilterSchema },
  UpdatedQuery: { query: Schema.String },
  ClickedClearQuery: {},
  ClickedCard: { docIdx: Schema.Number }
})

export const DocumentsGalleryEvents = UiSchema.TaggedEnum({
  RequestedOpenDoc: {
    docIdx: Schema.Number,
    docList: Schema.Array(Schema.Number)
  }
})

const DocumentsGalleryDef = Html.component({
  name: "DocumentsGallery",
  model: Schema.Struct({
    filter: DocFilterSchema,
    query: Schema.String
  }),
  message: DocumentsGalleryMessage,
  events: DocumentsGalleryEvents
})

const filterDocs = (
  filter: DocFilter,
  query: string
): ReadonlyArray<DocEntry> => {
  const q = normalize(query.trim())
  return DOCS.filter((doc) => {
    if (filter === "direct" && !DIRECT_DOC_SET.has(doc.idx)) return false
    if (
      (filter === "tilh" || filter === "bearn" || filter === "riviere") &&
      doc.groupe !== filter
    ) {
      return false
    }
    if (q.length === 0) return true
    const haystack = normalize(
      `${doc.titreCourt} ${doc.cote} ${plainText(doc.legende)} ${doc.note ? plainText(doc.note) : ""} ${GROUP_LABELS[doc.groupe]}`
    )
    return haystack.includes(q)
  })
}

export const DocumentsGallery = DocumentsGalleryDef.make({
  init: () => ({
    filter: "all" as DocFilter,
    query: ""
  }),
  update: {
    ClickedFilter: ($, { filter }) => $.evolve({ filter }),
    UpdatedQuery: ($, { query }) => $.evolve({ query }),
    ClickedClearQuery: ($) => $.evolve({ query: "" }),
    ClickedCard: ($, { docIdx }) => {
      const visible = filterDocs($.model.filter, $.model.query)
      const docList =
        visible.length > 0 ? visible.map((d) => d.idx) : DOCS.map((d) => d.idx)
      return $.emit(DocumentsGalleryEvents.RequestedOpenDoc({ docIdx, docList }))
    }
  },
  view: (h, model) => {
    const visible = filterDocs(model.filter, model.query)

    const filterDefs: ReadonlyArray<{ readonly key: DocFilter; readonly label: string }> = [
      { key: "all", label: `Tous (${DOC_GROUP_COUNTS.all})` },
      { key: "direct", label: `Lignée directe (${DIRECT_DOC_SET.size})` },
      { key: "tilh", label: `Tilh (${DOC_GROUP_COUNTS.tilh})` },
      { key: "bearn", label: `Béarn (${DOC_GROUP_COUNTS.bearn})` },
      { key: "riviere", label: `Rivière (${DOC_GROUP_COUNTS.riviere})` }
    ]

    return h.section.class("wrap", "docs-section").children(
      h.div.class("view-intro").children(
        h.div.class("kicker").children("Salle de lecture · 1729–2014"),
        h.h2.children("Documents originaux (29)"),
        h.p.class("sub").children(
          "Les vingt-neuf pièces commentées de l'enquête, classées par lieu ou filtrables par nom, année ou cote. Cliquer une pièce ouvre la visionneuse plein écran avec zoom."
        )
      ),
      h.div.class("registers-banner").children(
        h.div.class("registers-banner-text").children(
          h.b.children("Registres complets numérisés (8 collections · 837 vues)"),
          h.span.children(
            "Naissances, mariages, décès et recensements de Tilh et Rivière consultables page par page."
          )
        ),
        h.a
          .class("btn-link")
          .attrs({ href: "registres.html" })
          .children("Feuilleter les 8 registres")
      ),
      h.div.class("docs-controls").children(
        h.div
          .class("filter-pills")
          .attrs({ role: "group", "aria-label": "Filtrer les documents par ensemble" })
          .children(
            ...filterDefs.map((f) => {
              const active = model.filter === f.key
              return h.button
                .class("filter-btn", active && "is-active")
                .attrs({
                  type: "button",
                  "aria-pressed": active ? "true" : "false"
                })
                .on(
                  "click",
                  DocumentsGalleryMessage.ClickedFilter({ filter: f.key })
                )
                .children(f.label)
            })
          ),
        h.div.class("docs-search-wrap").children(
          h.label
            .class("sr-only")
            .attrs({ for: "docs-search-input" })
            .children("Rechercher un document par nom, année, cote ou commune"),
          h.input
            .class("docs-search-input")
            .attrs({
              id: "docs-search-input",
              type: "search",
              placeholder: "Rechercher nom, année, cote (ex. 1892, Victor, 4 E 316)…"
            })
            .value(model.query)
            .on("input", ({ value }) =>
              DocumentsGalleryMessage.UpdatedQuery({ query: value })
            ),
          model.query.length > 0 &&
            h.button
              .class("docs-search-clear")
              .attrs({ type: "button", "aria-label": "Effacer la recherche" })
              .on("click", DocumentsGalleryMessage.ClickedClearQuery())
              .children("×")
        )
      ),
      h.p.class("docs-count-line").children(
        h.b.children(String(visible.length)),
        visible.length > 1
          ? " pièces affichées sur 29"
          : " pièce affichée sur 29"
      ),
      visible.length === 0
        ? h.div.class("docs-empty").children(
            h.p.children("Aucun document ne correspond à ce filtre."),
            h.button
              .class("btn-link", "secondary")
              .attrs({ type: "button" })
              .on("click", DocumentsGalleryMessage.ClickedClearQuery())
              .children("Effacer la recherche")
          )
        : h.div.class("docs-grid").children(
            ...visible.map((doc) =>
              h.article.class("doc-card").children(
                h.button
                  .class("doc-card-media")
                  .attrs({
                    type: "button",
                    "aria-label": `Agrandir : ${doc.titreCourt} — ${doc.cote}`
                  })
                  .on(
                    "click",
                    DocumentsGalleryMessage.ClickedCard({ docIdx: doc.idx })
                  )
                  .children(
                    h.img.attrs({
                      src: doc.thumb,
                      alt: doc.alt,
                      loading: "lazy",
                      decoding: "async"
                    }),
                    h.span.class("doc-card-zoom-hint").children("Agrandir")
                  ),
                h.div.class("doc-card-body").children(
                  h.div.class("doc-card-meta").children(
                    h.span.class("doc-card-title").children(doc.titreCourt),
                    h.span.class("doc-card-group").children(GROUP_LABELS[doc.groupe])
                  ),
                  h.div.class("doc-card-cote-row").children(
                    h.code.children(doc.cote),
                    DIRECT_DOC_SET.has(doc.idx) &&
                      h.span.class("badge", "acte").children("Lignée")
                  ),
                  h.p.class("doc-card-cap").children(RichText(h, doc.legende)),
                  h.div.class("doc-card-actions").children(
                    h.button
                      .class("btn-link", "btn-sm")
                      .attrs({ type: "button" })
                      .on(
                        "click",
                        DocumentsGalleryMessage.ClickedCard({ docIdx: doc.idx })
                      )
                      .children("Lire l'acte"),
                    doc.registre !== undefined &&
                      h.a
                        .class("btn-link", "secondary", "btn-sm")
                        .attrs({ href: `registres.html#${doc.registre}` })
                        .children("Registre"),
                    h.a
                      .class("doc-ext-link")
                      .attrs({
                        href: doc.lien,
                        target: "_blank",
                        rel: "noopener noreferrer"
                      })
                      .children("Source ↗")
                  )
                )
              )
            )
          )
    )
  }
})
