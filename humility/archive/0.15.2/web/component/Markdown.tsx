import { marked } from 'marked'

type MarkdownProps = {
  markdown: string
  ref?: any
}

export function Markdown({ markdown: value, ref: forwarded_ref }: MarkdownProps) {
  const markdown_ref = use_ref<HTMLElement>()

  use_effect(() => {
    if (!markdown_ref.current) {
      return
    }

    const template = document.createElement('template')
    template.innerHTML = render(value)
    markdown_ref.current.replaceChildren(template.content.cloneNode(true))
  }, [value])

  use_effect(() => {
    if (forwarded_ref) {
      forwarded_ref.current = markdown_ref.current
    }
  }, [])

  return <div className="markdown" ref={markdown_ref} />
}

function render(value: string) {
  return marked.parse(value, {
    gfm: true,
    breaks: true,
  })
}

render = memoize(render)
