import { UiSchema } from "@effect/ui"
import { Html, HtmlSubscription } from "@effect/ui/html"
import { Schema } from "effect"
import { ALISSE_DOCS } from "../data/alisse.ts"
import { DOCS } from "../data/docs.ts"
import { VILLAGE_PHOTOS } from "../data/maps.ts"
import { VASSEUR_DOCS } from "../data/vasseur.ts"
import { RichText } from "./RichText.ts"

export const LightboxCollection = Schema.Literals([
  "dussarps",
  "vasseur",
  "alisse",
  "lieux"
])

export const LightboxMode = Schema.Struct({
  kind: Schema.Literal("doc"),
  collection: LightboxCollection,
  docIdx: Schema.Number,
  docList: Schema.Array(Schema.Number)
})

export type LightboxMode = typeof LightboxMode.Type

const ZOOM_STEPS = [100, 150, 225] as const

export const LightboxMessage = UiSchema.TaggedEnum({
  ClickedBackdrop: {},
  ClickedClose: {},
  ClickedPrev: {},
  ClickedNext: {},
  ClickedZoomIn: {},
  ClickedZoomOut: {},
  ClickedZoomReset: {},
  PressedEscape: {},
  PressedArrowLeft: {},
  PressedArrowRight: {}
})

export const LightboxEvents = UiSchema.TaggedEnum({
  RequestedClose: {},
  RequestedDocChange: { docIdx: Schema.Number }
})

const LightboxDef = Html.component({
  name: "Lightbox",
  props: Schema.Struct({
    mode: LightboxMode
  }),
  model: Schema.Struct({
    zoomIndex: Schema.Number
  }),
  message: LightboxMessage,
  events: LightboxEvents
})

const stepDoc = (mode: LightboxMode, delta: number): number | undefined => {
  if (mode.kind !== "doc" || mode.docList.length <= 1) return undefined
  const currentPos = mode.docList.indexOf(mode.docIdx)
  const pos = currentPos === -1 ? 0 : currentPos
  const nextPos = (pos + delta + mode.docList.length) % mode.docList.length
  return mode.docList[nextPos]
}

export const Lightbox = LightboxDef.make({
  init: () => ({ zoomIndex: 0 }),
  update: {
    ClickedBackdrop: ($) => $.emit(LightboxEvents.RequestedClose()),
    ClickedClose: ($) => $.emit(LightboxEvents.RequestedClose()),
    PressedEscape: ($) => $.emit(LightboxEvents.RequestedClose()),
    ClickedPrev: ($) => {
      const next = stepDoc($.props.mode, -1)
      return next === undefined
        ? $.model
        : $.evolve({ zoomIndex: 0 }).emit(
            LightboxEvents.RequestedDocChange({ docIdx: next })
          )
    },
    PressedArrowLeft: ($) => {
      const next = stepDoc($.props.mode, -1)
      return next === undefined
        ? $.model
        : $.evolve({ zoomIndex: 0 }).emit(
            LightboxEvents.RequestedDocChange({ docIdx: next })
          )
    },
    ClickedNext: ($) => {
      const next = stepDoc($.props.mode, 1)
      return next === undefined
        ? $.model
        : $.evolve({ zoomIndex: 0 }).emit(
            LightboxEvents.RequestedDocChange({ docIdx: next })
          )
    },
    PressedArrowRight: ($) => {
      const next = stepDoc($.props.mode, 1)
      return next === undefined
        ? $.model
        : $.evolve({ zoomIndex: 0 }).emit(
            LightboxEvents.RequestedDocChange({ docIdx: next })
          )
    },
    ClickedZoomIn: ($) =>
      $.evolve({
        zoomIndex: (i) => Math.min(i + 1, ZOOM_STEPS.length - 1)
      }),
    ClickedZoomOut: ($) =>
      $.evolve({
        zoomIndex: (i) => Math.max(i - 1, 0)
      }),
    ClickedZoomReset: ($) => $.evolve({ zoomIndex: 0 })
  },
  subscriptions: () => [
    HtmlSubscription.shortcuts([
      {
        key: "Escape",
        message: LightboxMessage.PressedEscape(),
        whileTyping: true,
        whileModal: true
      },
      {
        key: "ArrowLeft",
        message: LightboxMessage.PressedArrowLeft(),
        whileModal: true
      },
      {
        key: "ArrowRight",
        message: LightboxMessage.PressedArrowRight(),
        whileModal: true
      },
      {
        key: "+",
        message: LightboxMessage.ClickedZoomIn(),
        whileModal: true
      },
      {
        key: "=",
        message: LightboxMessage.ClickedZoomIn(),
        whileModal: true
      },
      {
        key: "-",
        message: LightboxMessage.ClickedZoomOut(),
        whileModal: true
      },
      {
        key: "0",
        message: LightboxMessage.ClickedZoomReset(),
        whileModal: true
      }
    ])
  ],
  view: (h, model) => {
    const mode = h.props.mode
    const zoomPct = ZOOM_STEPS[model.zoomIndex] ?? 100
    const isZoomed = zoomPct > 100

    let imgSrc = ""
    let imgAlt = ""
    let titleCote = ""
    let captionHtml = ""
    let noteText: string | undefined
    let sourceHref: string | undefined
    let sourceLabel = "Voir à la source"
    let regHref: string | undefined
    let regLabel: string | undefined
    let reg2Href: string | undefined
    let reg2Label: string | undefined
    let counterText = ""
    let canNavigate = false

    if (mode.collection === "lieux") {
      const photo = VILLAGE_PHOTOS[mode.docIdx] ?? VILLAGE_PHOTOS[0]
      if (photo) {
        imgSrc = photo.src
        imgAlt = photo.alt
        titleCote = `${photo.commune} · ${photo.license}`
        captionHtml = photo.caption
        noteText = `Photographie : <b>${photo.author}</b> — Licence : <b>${photo.license}</b> (Wikimedia Commons).`
        sourceHref = photo.commonsUrl
        sourceLabel = "Page Wikimedia Commons"
      }
    } else {
      const docsSource =
        mode.collection === "vasseur"
          ? VASSEUR_DOCS
          : mode.collection === "alisse"
            ? ALISSE_DOCS
            : DOCS
      const doc = docsSource[mode.docIdx] ?? docsSource[0]
      if (doc) {
        imgSrc = doc.src
        imgAlt = doc.alt
        titleCote = doc.cote
        captionHtml = doc.legende
        noteText = doc.note
        sourceHref = doc.lien
        regHref =
          doc.registre !== undefined ? `registres.html#${doc.registre}` : undefined
        regLabel = doc.registre !== undefined ? "Ouvrir le registre" : undefined
        reg2Href =
          doc.autreRegistre !== undefined
            ? `registres.html#${doc.autreRegistre}`
            : undefined
        reg2Label =
          doc.autreRegistre !== undefined ? "Registre des mariages" : undefined
      }
    }
    const pos = mode.docList.indexOf(mode.docIdx)
    const displayPos = pos === -1 ? mode.docIdx + 1 : pos + 1
    counterText = `${displayPos} / ${mode.docList.length}`
    canNavigate = mode.docList.length > 1

    return h.div
      .class("lb-overlay")
      .attrs({
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Salle de lecture : ${imgAlt}`
      })
      .children(
        h.div
          .class("lb-backdrop")
          .on("click", LightboxMessage.ClickedBackdrop()),
        h.div.class("lb-shell").children(
          h.div.class("lb-toolbar").children(
            h.div.class("lb-toolbar-left").children(
              h.span.class("lb-counter").children(counterText),
              h.code.class("lb-cote").children(titleCote)
            ),
            h.div.class("lb-toolbar-controls").children(
              h.div
                .class("lb-zoom-group")
                .attrs({ role: "group", "aria-label": "Zoom sur le document" })
                .children(
                  h.button
                    .class("lb-tool-btn")
                    .attrs({ type: "button", "aria-label": "Réduire le zoom" })
                    .disabled(model.zoomIndex <= 0)
                    .on("click", LightboxMessage.ClickedZoomOut())
                    .children("−"),
                  h.button
                    .class("lb-tool-btn", "lb-zoom-pct")
                    .attrs({
                      type: "button",
                      "aria-label": "Réinitialiser le zoom à 100 %"
                    })
                    .on("click", LightboxMessage.ClickedZoomReset())
                    .children(`${zoomPct} %`),
                  h.button
                    .class("lb-tool-btn")
                    .attrs({ type: "button", "aria-label": "Agrandir le zoom" })
                    .disabled(model.zoomIndex >= ZOOM_STEPS.length - 1)
                    .on("click", LightboxMessage.ClickedZoomIn())
                    .children("+")
                ),
              h.button
                .class("lb-close-btn")
                .attrs({ type: "button", "aria-label": "Fermer la visionneuse (Échap)" })
                .on("click", LightboxMessage.ClickedClose())
                .children("Fermer ×")
            )
          ),
          h.div.class("lb-stage-wrap").children(
            canNavigate &&
              h.button
                .class("lb-nav", "lb-prev")
                .attrs({ type: "button", "aria-label": "Document précédent" })
                .on("click", LightboxMessage.ClickedPrev())
                .children("‹"),
            h.div.class("lb-viewport", isZoomed && "is-zoomed").children(
              h.img
                .class("lb-img")
                .attrs({
                  src: imgSrc,
                  alt: imgAlt,
                  decoding: "async"
                })
                .style(
                  isZoomed
                    ? {
                        width: `${zoomPct}%`,
                        maxWidth: "none",
                        maxHeight: "none"
                      }
                    : {}
                )
            ),
            canNavigate &&
              h.button
                .class("lb-nav", "lb-next")
                .attrs({ type: "button", "aria-label": "Document suivant" })
                .on("click", LightboxMessage.ClickedNext())
                .children("›")
          ),
          h.div.class("lb-footer").children(
            h.div.class("lb-caption-block").children(
              h.p.class("lb-caption").children(RichText(h, captionHtml)),
              noteText !== undefined &&
                h.p.class("lb-note").children(RichText(h, noteText))
            ),
            h.div.class("lb-links").children(
              sourceHref !== undefined &&
                h.a
                  .class("btn-link", "lb-action")
                  .attrs({
                    href: sourceHref,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  })
                  .children(sourceLabel),
              regHref !== undefined &&
                h.a
                  .class("btn-link", "secondary", "lb-action")
                  .attrs({ href: regHref })
                  .children(regLabel ?? "Ouvrir le registre"),
              reg2Href !== undefined &&
                h.a
                  .class("btn-link", "secondary", "lb-action")
                  .attrs({ href: reg2Href })
                  .children(reg2Label ?? "Second registre")
            )
          )
        )
      )
  }
})
