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

let renderer: any = {
  heading({ tokens, depth }: any) {
    let inner = this.parser.parseInline(tokens)
    let id = slug(inner)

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
  let tokens = marked.lexer(markdown)

  return tokens
    .filter((token: any) => token.type == 'heading')
    .map((token: any) => ({
      depth: token.depth,
      text: token.text,
      id: slug(token.text),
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
