import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ARCHIVE_COTES, BIB_GROUPS } from "../data/bibliography.ts"
import { BRANCHES, OPEN_QUESTIONS } from "../data/branches.ts"
import { DOCS } from "../data/docs.ts"
import { Badge, RichText } from "./RichText.ts"

export const InquiriesViewMessage = UiSchema.TaggedEnum({
  ToggledBranch: { id: Schema.String },
  ClickedDocJump: { docIdx: Schema.Number }
})

export const InquiriesViewEvents = UiSchema.TaggedEnum({
  RequestedOpenDoc: { docIdx: Schema.Number, docList: Schema.Array(Schema.Number) }
})

const InquiriesViewDef = Html.component({
  name: "InquiriesView",
  model: Schema.Struct({
    openIds: Schema.Array(Schema.String)
  }),
  message: InquiriesViewMessage,
  events: InquiriesViewEvents
})

export const InquiriesView = InquiriesViewDef.make({
  init: () => ({
    openIds: BRANCHES.filter((b) => b.defaultOpen).map((b) => b.id)
  }),
  update: {
    ToggledBranch: ($, { id }) =>
      $.evolve({
        openIds: (ids) =>
          ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
      }),
    ClickedDocJump: ($, { docIdx }) =>
      $.emit(
        InquiriesViewEvents.RequestedOpenDoc({
          docIdx,
          docList: DOCS.map((d) => d.idx)
        })
      )
  },
  view: (h, model) =>
    h.div.class("view-inquiries").children(
      h.section.class("wrap", "inquiries-section").children(
        h.div.class("view-intro").children(
          h.div.class("kicker").children("Dossiers thématiques · Archives & bibliographie"),
          h.h2.children("Branches parallèles et figures documentées"),
          h.p.class("sub").children(
            "Foyers et individus repérés au cours de l'enquête, présentés à part de l'arbre direct."
          )
        ),
        h.p.class("separation-notice").children(
          h.b.children("Séparation des dossiers : "),
          "ces six dossiers (cinq foyers parallèles et le test médiéval de 1385) sont tenus distincts de la lignée directe ; seul le rameau des métayers d'Ossages (Petit Lahitte / Pierre Dessarps) est rattaché par cousinage germain grâce à l'indexation croisée (1781)."
        ),
        h.div.class("branches-grid").children(
          ...BRANCHES.map((branch) => {
            const isOpen = model.openIds.includes(branch.id)
            return h.article.class("branch-card", isOpen && "is-open").children(
              h.button
                .class("branch-summary")
                .attrs({
                  type: "button",
                  "aria-expanded": isOpen ? "true" : "false"
                })
                .on("click", InquiriesViewMessage.ToggledBranch({ id: branch.id }))
                .children(
                  h.span.class("branch-title-wrap").children(
                    h.span
                      .class("branch-title")
                      .children(RichText(h, branch.titleHtml)),
                    h.span.class("branch-period").children(branch.period)
                  ),
                  h.span.class("branch-right").children(
                    ...branch.badges.map((b) => Badge(h, b.status, b.label)),
                    h.span
                      .class("branch-chev")
                      .attrs({ "aria-hidden": "true" })
                      .children(isOpen ? "▴" : "▾")
                  )
                ),
              isOpen &&
                h.div.class("branch-body").children(
                  ...branch.blocks.map((block) => {
                    if (block.type === "p") {
                      return h.p.children(RichText(h, block.html))
                    }
                    if (block.type === "ul") {
                      return h.ul.children(
                        ...block.items.map((item) =>
                          h.li.children(RichText(h, item))
                        )
                      )
                    }
                    return h.ol.children(
                      ...block.items.map((item) =>
                        h.li.children(RichText(h, item))
                      )
                    )
                  }),
                  branch.hypothesisBox !== undefined &&
                    h.div.class("dossier-note", "branch-hyp-box").children(
                      ...branch.hypothesisBox.map((p) =>
                        h.p.children(RichText(h, p))
                      )
                    ),
                  branch.links.length > 0 &&
                    h.div.class("branch-links").children(
                      ...branch.links.map((link) =>
                        link.docIdx !== undefined
                          ? h.button
                              .class("btn-link")
                              .attrs({ type: "button" })
                              .on(
                                "click",
                                InquiriesViewMessage.ClickedDocJump({
                                  docIdx: link.docIdx
                                })
                              )
                              .children(link.label)
                          : h.a
                              .class("btn-link", "secondary")
                              .attrs(
                                link.external
                                  ? {
                                      href: link.href ?? "#",
                                      target: "_blank",
                                      rel: "noopener noreferrer"
                                    }
                                  : { href: link.href ?? "#" }
                              )
                              .children(link.label)
                      )
                    )
                )
            )
          })
        )
      ),
      h.section.class("wrap", "questions-section").children(
        h.h2.children("Questions ouvertes"),
        h.p.class("sub").children(
          "Trois points non tranchés, et les cotes exactes qui permettraient de les vérifier."
        ),
        h.div.class("cards").children(
          ...OPEN_QUESTIONS.map((q) =>
            h.article.class("miss").children(
              h.div.class("miss-head").children(
                h.h3.children(q.title),
                Badge(h, q.badgeStatus, q.badgeLabel)
              ),
              h.p.children(RichText(h, q.bodyHtml))
            )
          )
        )
      ),
      h.section.class("wrap", "bib-section").children(
        h.h2.children("Bibliographie et contexte historique"),
        h.p.class("sub").children(
          "Études d'histoire rurale, sources imprimées sur le Béarn, la Chalosse et les Landes (XIV",
          h.sup.children("e"),
          "–XX",
          h.sup.children("e"),
          " siècles) et documents sur le parcours de Georges Dussarps."
        ),
        h.div.class("bib-groups").children(
          ...BIB_GROUPS.map((group) =>
            h.div
              .class("bib-card", group.wide === true && "bib-wide")
              .children(
                h.h3.children(group.title),
                h.ul.class("bib-list").children(
                  ...group.items.map((item) =>
                    h.li.children(
                      RichText(h, item.html),
                      item.subitems !== undefined &&
                        h.ul.class("bib-sublist").children(
                          ...item.subitems.map((sub) =>
                            h.li.children(RichText(h, sub))
                          )
                        )
                    )
                  )
                )
              )
          )
        )
      ),
      h.footer.class("wrap", "cotes-footer").children(
        h.h3.class("cotes-title").children("Récapitulatif des cotes d'archives"),
        h.dl.class("cotes-dl").children(
          ...ARCHIVE_COTES.flatMap((c) => [
            h.dt.children(c.cote),
            h.dd.children(RichText(h, c.descHtml))
          ])
        ),
        h.p.class("footer-note").children(
          "Bases d'index consultées : Généalogie du Bas Adour, CGPA64, Gen&O, FamilySearch, fichier INSEE des décès, Inventaire Condorcet, Gallica / BnF, ÖNB Digital (relevés d'index distingués des actes lus sur image)."
        ),
        h.p.class("footer-note").children(
          "Règle de publication : aucune personne vivante n'est nommée. Enquête conduite en novembre 2026 ; les actes cités sont librement communicables."
        )
      )
    )
})
