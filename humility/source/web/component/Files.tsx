// files app, browse folders and read markdown.

import { useEffect } from 'react'
import { auto_rerender } from 'web/render'
import { perform } from 'web/websocket'
import { push_url } from 'web/routing'
import { states } from 'web/component/App'
import { Markdown, extract_headings } from 'web/component/Markdown'
import { restore_focus } from 'web/focus'

export type folder_entry = {
  name: string
  path: string
  is_directory: boolean
}

type view_kind = 'folder' | 'markdown' | 'file'

export let view: {
  path: string
  kind: view_kind
  entries: folder_entry[]
  content: string
} = { path: '', kind: 'folder', entries: [], content: '' }

function is_markdown(path: string) {
  return /\.(md|markdown)$/i.test(path)
}

export function files_url(path: string) {
  return path ? `/files?path=${encodeURIComponent(path)}` : '/files'
}

function parent_path(path: string) {
  if (!path || path == '/') return ''
  return path.replace(/\/[^/]+\/?$/, '') || '/'
}

function file_name(path: string) {
  return path.split('/').filter(Boolean).pop() ?? path
}

export let controls = {
  async open(path: string) {
    if (is_markdown(path)) {
      let content = await perform('files.read_file', { path })
      view = { path, kind: 'markdown', entries: [], content }
      return
    }

    try {
      let entries = await perform('files.list_folder', { path })
      view = { path, kind: 'folder', entries, content: '' }
    } catch {
      view = { path, kind: 'file', entries: [], content: '' }
    }
  },
}

controls = auto_rerender(controls)

export function Files() {
  // states -> content
  useEffect(() => {
    controls.open(states.path)
  }, [states.path])

  // states -> url
  useEffect(() => {
    push_url(files_url(states.path))
  }, [states.path])

  // view -> focus
  useEffect(() => {
    restore_focus()
  }, [view])

  if (view.kind == 'markdown') return <MarkdownPage />
  if (view.kind == 'file')
    return <div className="page">{file_name(view.path)}</div>

  return <FolderListing />
}

function FolderListing() {
  return (
    <div className="page">
      <a className="list_item" href={files_url(parent_path(view.path))}>
        ..
      </a>
      {view.entries.map((entry) => (
        <a className="list_item" key={entry.path} href={files_url(entry.path)}>
          {entry.name}
          {entry.is_directory ? '/' : ''}
        </a>
      ))}
    </div>
  )
}

function MarkdownPage() {
  let headings = extract_headings(view.content)

  return (
    <div className="page">
      <div className="page_body">
        <article className="article">
          <Markdown content={view.content} />
        </article>
        <aside className="toc">
          {headings.map((heading, index) => (
            <a
              className="toc_item"
              key={index}
              href={`#${heading.id}`}
              style={{ paddingLeft: `${(heading.depth - 1) * 0.75}rem` }}
            >
              {heading.text}
            </a>
          ))}
        </aside>
      </div>
    </div>
  )
}
