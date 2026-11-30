import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { BadgeStatus } from "../data/types.ts"

const decodeEntities = (text: string): string =>
  text
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&#8209;/g, "\u2011")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")

interface Token {
  readonly kind: "text" | "open" | "close"
  readonly value: string
  readonly tag?: string
  readonly attrs?: Readonly<Record<string, string>>
}

const parseAttrs = (raw: string): Record<string, string> => {
  const attrs: Record<string, string> = {}
  const re = /([a-zA-Z0-9_-]+)\s*=\s*"([^"]*)"/g
  let m: RegExpExecArray | null
  while ((m = re.exec(raw)) !== null) {
    const key = m[1]
    const val = m[2]
    if (key !== undefined && val !== undefined) {
      attrs[key.toLowerCase()] = decodeEntities(val)
    }
  }
  return attrs
}

const tokenize = (input: string): Array<Token> => {
  const tokens: Array<Token> = []
  const re = /<(\/?)([a-zA-Z0-9]+)([^>]*)>/g
  let lastIndex = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(input)) !== null) {
    if (m.index > lastIndex) {
      tokens.push({
        kind: "text",
        value: decodeEntities(input.slice(lastIndex, m.index))
      })
    }
    const closing = m[1] === "/"
    const tag = (m[2] ?? "").toLowerCase()
    const rawAttrs = m[3] ?? ""
    if (closing) {
      tokens.push({ kind: "close", value: m[0], tag })
    } else {
      tokens.push({
        kind: "open",
        value: m[0],
        tag,
        attrs: parseAttrs(rawAttrs)
      })
    }
    lastIndex = re.lastIndex
  }
  if (lastIndex < input.length) {
    tokens.push({
      kind: "text",
      value: decodeEntities(input.slice(lastIndex))
    })
  }
  return tokens
}

type RichChild<M> = View.Content<M, never> | string | false | null | undefined

export const RichText = <M>(
  h: Html.H<M>,
  html: string
): View.Children<M, never> => {
  const tokens = tokenize(html)
  let cursor = 0

  const parseUntil = (stopTag?: string): Array<RichChild<M>> => {
    const out: Array<RichChild<M>> = []
    while (cursor < tokens.length) {
      const tok = tokens[cursor]
      if (!tok) break
      if (tok.kind === "close") {
        if (stopTag !== undefined && tok.tag === stopTag) {
          cursor += 1
          return out
        }
        cursor += 1
        continue
      }
      if (tok.kind === "text") {
        if (tok.value.length > 0) out.push(tok.value)
        cursor += 1
        continue
      }
      cursor += 1
      const tag = tok.tag ?? ""
      const attrs = tok.attrs ?? {}
      const children = parseUntil(tag)

      switch (tag) {
        case "b":
        case "strong":
          out.push(h.b.children(children))
          break
        case "i":
        case "em":
          out.push(h.i.children(children))
          break
        case "sup":
          out.push(h.sup.children(children))
          break
        case "code":
          out.push(h.code.children(children))
          break
        case "a": {
          const href = attrs["href"] ?? "#"
          const isExternal = href.startsWith("http")
          out.push(
            h.a
              .attrs(
                isExternal
                  ? { href, target: "_blank", rel: "noopener noreferrer" }
                  : { href }
              )
              .children(children)
          )
          break
        }
        case "span": {
          const cls = attrs["class"]
          out.push(
            cls !== undefined
              ? h.span.class(cls).children(children)
              : h.span.children(children)
          )
          break
        }
        default:
          out.push(...children)
          break
      }
    }
    return out
  }

  return parseUntil()
}

export const Badge = <M>(
  h: Html.H<M>,
  status: BadgeStatus,
  label: string
) => h.span.class("badge", status).children(label)
