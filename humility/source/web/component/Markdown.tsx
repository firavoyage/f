// render github flavored markdown, latex, and highlighted code.

import { marked } from 'marked'
import marked_katex from 'marked-katex-extension'
import hljs from 'highlight.js'

import 'katex/dist/katex.min.css'
import 'highlight.js/styles/base16/solarized-light.css'

marked.use(marked_katex({ throwOnError: false }))

function slug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, '')
    .replace(/[^\w]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function each_token(tokens: any[], visit: (token: any) => void) {
  for (let token of tokens) {
    visit(token)
    if (token.tokens) each_token(token.tokens, visit)
    if (token.items) each_token(token.items, visit)
  }
}

function assign_ids(tokens: any[]) {
  let counts = new Map<string, number>()

  each_token(tokens, (token) => {
    if (token.type != 'heading') return

    let base = slug(token.text) || 'section'
    let count = counts.get(base) ?? 0
    counts.set(base, count + 1)
    token.id = count == 0 ? base : `${base}-${count}`
  })

  return tokens
}

marked.use({
  hooks: {
    processAllTokens(tokens: any) {
      return assign_ids(tokens)
    },
  },
})

let renderer: any = {
  heading({ tokens, depth, id }: any) {
    let inner = this.parser.parseInline(tokens)

    return `<h${depth} id="${id}">${inner}</h${depth}>`
  },
  code({ text, lang }: any) {
    let language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
    let highlighted = hljs.highlight(text, { language }).value

    return `<pre><code class="hljs language-${language}">${highlighted}</code></pre>`
  },
}

marked.use({ renderer })

export type heading = {
  depth: number
  text: string
  id: string
}

export function extract_headings(markdown: string): heading[] {
  let tokens = assign_ids(marked.lexer(markdown))

  return tokens
    .filter((token: any) => token.type == 'heading')
    .map((token: any) => ({
      depth: token.depth,
      text: token.text,
      id: token.id,
    }))
}

export function Markdown({ content }: { content: string }) {
  let html = marked.parse(content) as string

  return (
    <article
      className="prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
