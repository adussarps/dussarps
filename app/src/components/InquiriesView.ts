import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ARCHIVE_COTES, BIB_GROUPS } from "../data/bibliography.ts"
import {
  BRANCHES,
  FIGURES_ANECDOTES,
  OPEN_QUESTIONS,
  SOCIAL_ANALYSIS,
  type BranchItem
} from "../data/branches.ts"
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

const renderBranchCard = InquiriesViewDef.fragment(
  (h, branch: BranchItem, isOpen: boolean) =>
    h.article.class("branch-card", isOpen && "is-open").children(
      h.button
        .class("branch-summary")
        .attrs({
          type: "button",
          "data-branch-id": branch.id,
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
                ...block.items.map((item) => h.li.children(RichText(h, item)))
              )
            }
            return h.ol.children(
              ...block.items.map((item) => h.li.children(RichText(h, item)))
            )
          }),
          branch.hypothesisBox !== undefined &&
            h.div.class("dossier-note", "branch-hyp-box").children(
              ...branch.hypothesisBox.map((p) => h.p.children(RichText(h, p)))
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
)

export const InquiriesView = InquiriesViewDef.make({
  init: () => ({
    openIds: [...BRANCHES, ...FIGURES_ANECDOTES]
      .filter((b) => b.defaultOpen)
      .map((b) => b.id)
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
      h.section.class("wrap", "social-section").children(
        h.div.class("view-intro").children(
          h.div.class("kicker").children("Histoire sociale · Dossiers thématiques · Archives & bibliographie"),
          h.h2.children("Analyse sociale : métayers, laboureurs et trajectoires (1690–2014)"),
          h.p.class("sub").children(
            "Position du métayage dans les Landes et le Béarn, lecture critique du vocabulaire des registres et gradation sociale observée dans l'arbre."
          )
        ),
        h.div.class("social-grid").children(
          h.article.class("social-card", "social-wide").children(
            h.div.class("social-card-head").children(
              h.span.class("social-num").children("1"),
              h.h3.children(
                "Un groupe social à part entière dans les Landes (ni journaliers, ni artisans)"
              )
            ),
            h.p.class("social-lead").children(
              RichText(h, SOCIAL_ANALYSIS.strataIntroHtml)
            ),
            h.ol.class("social-strata").children(
              ...SOCIAL_ANALYSIS.strata.map((st) =>
                h.li
                  .class("social-stratum", st.highlight === true && "is-highlight")
                  .children(
                    h.div.class("social-stratum-label").children(
                      h.span.class("social-stratum-rank").children(`${st.rank}.`),
                      h.span.children(RichText(h, st.labelHtml))
                    ),
                    h.p.class("social-stratum-detail").children(
                      RichText(h, st.detailHtml)
                    )
                  )
              )
            ),
            h.p.class("social-sources").children(
              RichText(h, SOCIAL_ANALYSIS.strataSourcesHtml)
            )
          ),
          h.article.class("social-card").children(
            h.div.class("social-card-head").children(
              h.span.class("social-num").children("2"),
              h.h3.children(
                RichText(
                  h,
                  "Critique du vocabulaire des archives (<code>colon</code>, <code>laboureur</code>, <code>cultivateur</code>, <code>patron</code>)"
                )
              )
            ),
            h.p.class("social-lead").children(
              RichText(h, SOCIAL_ANALYSIS.termsIntroHtml)
            ),
            h.dl.class("social-terms").children(
              ...SOCIAL_ANALYSIS.terms.flatMap((entry) => [
                h.dt.class("social-term-dt").children(
                  h.span.class("social-term-word").children(
                    RichText(h, entry.termHtml)
                  ),
                  h.span.class("social-term-cote").children(
                    RichText(h, entry.coteHtml)
                  )
                ),
                h.dd.class("social-term-dd").children(
                  RichText(h, entry.detailHtml)
                )
              ])
            )
          ),
          h.article.class("social-card").children(
            h.div.class("social-card-head").children(
              h.span.class("social-num").children("3"),
              h.h3.children("Gradation sociale observée dans l'arbre (1690–2014)")
            ),
            h.p.class("social-lead").children(
              RichText(h, SOCIAL_ANALYSIS.trajectoryIntroHtml)
            ),
            h.ul.class("social-trajectory").children(
              ...SOCIAL_ANALYSIS.trajectory.map((step) =>
                h.li.class("social-step").children(
                  h.div.class("social-step-head").children(
                    h.span.class("social-step-title").children(
                      RichText(h, step.headingHtml)
                    ),
                    Badge(h, step.badgeStatus, step.badgeLabel)
                  ),
                  h.p.class("social-step-detail").children(
                    RichText(h, step.detailHtml)
                  )
                )
              )
            )
          )
        )
      ),
      h.section.class("wrap", "inquiries-section").children(
        h.h2.children("Branches parallèles et figures documentées"),
        h.p.class("sub").children(
          "Foyers et individus repérés au cours de l'enquête, présentés à part de l'arbre direct."
        ),
        h.p.class("separation-notice").children(
          h.b.children("Séparation des dossiers : "),
          "ces six dossiers (cinq foyers parallèles et le test médiéval de 1385) sont tenus distincts de la lignée directe ; seul le rameau des métayers d'Ossages (Petit Lahitte / Pierre Dessarps) est rattaché par cousinage germain grâce à l'indexation croisée (1781)."
        ),
        h.div.class("branches-grid").children(
          ...BRANCHES.map((branch) =>
            renderBranchCard(h, branch, model.openIds.includes(branch.id))
          )
        )
      ),
      h.section.class("wrap", "inquiries-section", "anecdotes-section").children(
        h.h2.children("Figures et anecdotes du patronyme"),
        h.p.class("sub").children(
          "Parcours historiques, décorations et destins portant le nom Dussarps, Dessarps ou Desarps (1701–1968), sourcés dans les archives publiques et la presse ancienne."
        ),
        h.p.class("separation-notice").children(
          h.b.children("Distinction de lignée : "),
          "ces quatre dossiers concernent exclusivement des branches parallèles ou des homonymes distincts de la lignée directe ; tout rapprochement familial non prouvé sur acte d'état civil porte explicitement le badge « Hypothèse »."
        ),
        h.div.class("branches-grid").children(
          ...FIGURES_ANECDOTES.map((branch) =>
            renderBranchCard(h, branch, model.openIds.includes(branch.id))
          )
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
