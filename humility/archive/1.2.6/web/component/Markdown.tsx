import { useMemo } from 'react'
import { text } from 'utility/text'
import { Marked, type Tokens } from 'marked'
import katex from 'katex'
import marked_katex from 'marked-katex-extension'
import hljs from 'highlight.js/lib/common'
import 'katex/dist/katex.min.css'

let marked = new Marked({ gfm: true, breaks: true })

marked.use(marked_katex({ throwOnError: false, nonStandard: true, output: 'html' }))
marked.use(bracket_math())
marked.use({
  renderer: {
    heading({ tokens, depth }: Tokens.Heading) {
      let text = this.parser.parseInline(tokens)
      return `<h${depth} id="${slug(text)}">${text}</h${depth}>\n`
    },
    link({ href, tokens }: Tokens.Link) {
      let text = this.parser.parseInline(tokens)
      return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`
    },
    code({ text, lang }: Tokens.Code) {
      let language = (lang ?? '').trim().split(/\s+/)[0]
      let highlighted = language && hljs.getLanguage(language)
        ? hljs.highlight(text, { language }).value
        : hljs.highlight(text, { language: 'plaintext' }).value
      let label = language || 'text'

      return `<div class="code_block"><div class="code_block_bar"><span class="code_block_lang">${label}</span><button class="code_block_copy" type="button">${text('copy')}</button></div><pre class="hljs"><code class="language-${label}">${highlighted}</code></pre></div>`
    },
  },
})

export function Markdown({ children, className }: { children: string; className?: string }) {
  let html = useMemo(() => marked.parse(children, { async: false }) as string, [children])

  return (
    <div
      className={className ? `markdown ${className}` : 'markdown'}
      onClick={(event) => {
        let copy = (event.target as HTMLElement).closest('.code_block_copy')
        if (!copy) return
        let code = copy.closest('.code_block')?.querySelector('code')
        if (code) navigator.clipboard?.writeText(code.textContent ?? '')
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

// support the openai style \( \) and \[ \] delimiters in addition to $ and $$
function bracket_math() {
  return {
    extensions: [
      {
        name: 'inline_bracket_math',
        level: 'inline' as const,
        start(src: string) {
          return src.indexOf('\\(')
        },
        tokenizer(src: string) {
          let match = /^\\\(([\s\S]+?)\\\)/.exec(src)
          if (!match) return
          return { type: 'inline_bracket_math', raw: match[0], text: match[1].trim() }
        },
        renderer(token: any) {
          return katex.renderToString(token.text, { throwOnError: false, output: 'html' })
        },
      },
      {
        name: 'block_bracket_math',
        level: 'block' as const,
        start(src: string) {
          return src.indexOf('\\[')
        },
        tokenizer(src: string) {
          let match = /^\\\[([\s\S]+?)\\\]/.exec(src)
          if (!match) return
          return { type: 'block_bracket_math', raw: match[0], text: match[1].trim() }
        },
        renderer(token: any) {
          return (
            katex.renderToString(token.text, { throwOnError: false, displayMode: true, output: 'html' }) +
            '\n'
          )
        },
      },
    ],
  }
}

function slug(value: string) {
  return (
    value
      .replace(/<[^>]+>/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'section'
  )
}
