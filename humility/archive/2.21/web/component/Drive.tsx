// drive app, a local database of imported objects.
//
// listing is a query. a path is a node, an item is an import occurrence.

import { useEffect, useState } from 'react'
import { auto_rerender } from 'web/render'
import { perform } from 'web/websocket'
import { states } from 'web/component/App'
import { Markdown } from 'web/component/Markdown'
import { restore_focus } from 'web/focus'
import { text } from 'utility/text'
import { format } from 'utility/time'

export type drive_object = {
  hash: string
  length: number
  media_type: string
  stored_at: number
}

export type drive_item = {
  id: string
  path: string
  hash: string
  role: string
  parent: string
  info: string
  imported_at: number
  created_at: number
  updated_at: number
  accessed_at: number
  object?: drive_object
  content: string
}

export type drive_row = {
  path: string
  title: string
  kind: string
  created_at: number
  updated_at: number
  last_checked_at: number
  item_id: string
  hash: string
  role: string
  media_type: string
  tags: string[]
}

export type drive_detail = {
  path: string
  title: string
  kind: string
  created_at: number
  updated_at: number
  last_checked_at: number
  tags: string[]
  items: drive_item[]
}

export type drive_rule = {
  prefix: string
  kind: string
  tags: string
  renderer: string
}

export let drive: {
  paths: drive_row[]
  detail?: drive_detail
  rules: drive_rule[]
  filters: { tag?: string; kind?: string; query?: string }
} = { paths: [], rules: [], filters: {} }

export function drive_url(path: string) {
  return path ? `/drive?path=${encodeURIComponent(path)}` : '/drive'
}

function object_url(hash: string) {
  return `/api/drive/object/${hash}`
}

function day_of(timestamp: number) {
  let date = new Date(timestamp || 0)
  let pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function group_by_day(paths: drive_row[]) {
  let groups: { day: string; paths: drive_row[] }[] = []

  for (let entry of paths) {
    let day = day_of(entry.updated_at)
    let last = groups[groups.length - 1]
    if (last && last.day == day) last.paths.push(entry)
    else groups.push({ day, paths: [entry] })
  }

  return groups
}

export let controls = {
  async list(filters: { tag?: string; kind?: string; query?: string } = {}) {
    let result = await perform('drive.list_paths', filters)
    drive = { ...drive, paths: result.paths, filters }
  },

  async open(path: string) {
    let result = await perform('drive.get_path', { path })
    drive = { ...drive, detail: result.detail }
  },

  refresh() {
    if (states.path) controls.open(states.path)
    else controls.list(drive.filters)
  },

  async import_folder(path: string) {
    await perform('drive.import_folder', { path })
    controls.refresh()
  },

  async fetch_url(url: string) {
    await perform('drive.fetch_url', { url })
    controls.refresh()
  },

  async browser_url(url: string) {
    await perform('drive.browser_url', { url })
    controls.refresh()
  },

  async load_rules() {
    let result = await perform('drive.list_rules')
    drive = { ...drive, rules: result.rules }
  },

  async set_rule(rule: drive_rule) {
    let result = await perform('drive.set_rule', rule)
    drive = { ...drive, rules: result.rules }
  },

  async remove_rule(prefix: string) {
    let result = await perform('drive.remove_rule', { prefix })
    drive = { ...drive, rules: result.rules }
  },

  async add_tag(path: string, name: string) {
    await perform('drive.add_tag', { path, name })
    controls.open(path)
  },

  async remove_tag(path: string, name: string) {
    await perform('drive.remove_tag', { path, name })
    controls.open(path)
  },
}

controls = auto_rerender(controls)

let refresh_timer: ReturnType<typeof setTimeout>

export let broadcasts = {
  'drive.imported'() {
    clearTimeout(refresh_timer)
    refresh_timer = setTimeout(() => controls.refresh(), 500)
  },
}

broadcasts = auto_rerender(broadcasts)

export function Drive() {
  useEffect(() => {
    if (states.path) controls.open(states.path)
    else
      controls.list({
        tag: states.tag || undefined,
        kind: states.kind || undefined,
        query: states.query || undefined,
      })
  }, [states.path, states.tag, states.kind, states.query])

  useEffect(() => {
    restore_focus()
  }, [drive])

  return (
    <div className="page">
      {states.path ? <PathView /> : <ListView />}
    </div>
  )
}

function ListView() {
  let is_gallery = states.kind == 'picture'

  return (
    <div>
      <DriveToolbar />
      {is_gallery ? <Gallery paths={drive.paths} /> : <PathList paths={drive.paths} />}
    </div>
  )
}

function DriveToolbar() {
  return (
    <div className="drive_toolbar">
      <div className="drive_actions">
        <a className="button" href="/drive">
          {text('all')}
        </a>
        <a className="button" href="/drive?kind=picture" {...({ selected: states.kind == 'picture' ? '' : null } as any)}>
          {text('pictures')}
        </a>
        <a className="button" href="/drive?kind=webpage" {...({ selected: states.kind == 'webpage' ? '' : null } as any)}>
          {text('webpages')}
        </a>
      </div>
      <ImportFolder />
      <FetchUrl />
      <RulesPanel />
    </div>
  )
}

function ImportFolder() {
  let [path, set_path] = useState('')

  return (
    <form
      className="drive_form"
      onSubmit={(event) => {
        event.preventDefault()
        if (!path) return
        controls.import_folder(path)
        set_path('')
      }}
    >
      <input
        className="input"
        value={path}
        placeholder={text('folder')}
        onChange={(event) => set_path(event.target.value)}
      />
      <button className="button" type="submit">
        {text('import folder')}
      </button>
    </form>
  )
}

function FetchUrl() {
  let [url, set_url] = useState('')

  return (
    <form
      className="drive_form"
      onSubmit={(event) => {
        event.preventDefault()
        if (!url) return
        controls.fetch_url(url)
        set_url('')
      }}
    >
      <input
        className="input"
        value={url}
        placeholder={text('url')}
        onChange={(event) => set_url(event.target.value)}
      />
      <button className="button" type="submit">
        {text('fetch')}
      </button>
      <button className="button" type="button" onClick={() => url && controls.browser_url(url)}>
        {text('browser')}
      </button>
    </form>
  )
}

function RulesPanel() {
  let [is_open, set_open] = useState(false)
  let [prefix, set_prefix] = useState('')
  let [kind, set_kind] = useState('')
  let [renderer, set_renderer] = useState('')
  let [tags, set_tags] = useState('')

  useEffect(() => {
    if (is_open) controls.load_rules()
  }, [is_open])

  return (
    <div className="drive_rules">
      <button className="button" onClick={() => set_open(!is_open)}>
        {text('rules')}
      </button>

      {is_open ? (
        <div className="rules_body">
          {drive.rules.map((rule) => (
            <div className="rule" key={rule.prefix}>
              <span className="rule_prefix">{rule.prefix}</span>
              <span className="rule_kind">{rule.kind}</span>
              <span className="rule_renderer">{rule.renderer}</span>
              <button className="button" onClick={() => controls.remove_rule(rule.prefix)}>
                {text('remove')}
              </button>
            </div>
          ))}

          <form
            className="rule_form"
            onSubmit={(event) => {
              event.preventDefault()
              if (!prefix) return
              controls.set_rule({
                prefix,
                kind,
                renderer,
                tags: JSON.stringify(
                  tags
                    .split(',')
                    .map((tag) => tag.trim())
                    .filter(Boolean),
                ),
              })
              set_prefix('')
              set_kind('')
              set_renderer('')
              set_tags('')
            }}
          >
            <input className="input" value={prefix} placeholder={text('prefix')} onChange={(event) => set_prefix(event.target.value)} />
            <input className="input" value={kind} placeholder={text('kind')} onChange={(event) => set_kind(event.target.value)} />
            <input className="input" value={renderer} placeholder={text('renderer')} onChange={(event) => set_renderer(event.target.value)} />
            <input className="input" value={tags} placeholder={text('tags')} onChange={(event) => set_tags(event.target.value)} />
            <button className="button" type="submit">
              {text('add rule')}
            </button>
          </form>
        </div>
      ) : null}
    </div>
  )
}

function PathList({ paths }: { paths: drive_row[] }) {
  let groups = group_by_day(paths)

  return (
    <div className="drive_list">
      {groups.map((group) => (
        <section className="drive_group" key={group.day}>
          <h2 className="drive_day">{group.day}</h2>
          {group.paths.map((entry) => (
            <PathRow entry={entry} key={entry.path} />
          ))}
        </section>
      ))}
    </div>
  )
}

function PathRow({ entry }: { entry: drive_row }) {
  return (
    <a className="list_item drive_row" href={drive_url(entry.path)}>
      <span className="drive_title">{entry.title || entry.path}</span>
      <span className="drive_meta">
        {[entry.kind, ...(entry.tags ?? [])].filter(Boolean).join(' · ')}
      </span>
    </a>
  )
}

function Gallery({ paths }: { paths: drive_row[] }) {
  let groups = group_by_day(paths)

  return (
    <div className="drive_gallery">
      {groups.map((group) => (
        <section className="drive_group" key={group.day}>
          <h2 className="drive_day">{group.day}</h2>
          <div className="gallery_grid">
            {group.paths.map((entry) => (
              <a className="gallery_item" key={entry.path} href={drive_url(entry.path)} title={entry.title}>
                <img className="gallery_image" src={object_url(entry.hash)} loading="lazy" alt={entry.title} />
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function PathView() {
  let detail = drive.detail
  if (!detail) return <div className="drive_loading">{text('loading')}</div>

  let latest = detail.items[0]
  let rendered = detail.items.find((item) => item.role == 'rendered')
  let original = detail.items.find((item) => item.role == 'original')
  let is_web = detail.path.startsWith('http')

  return (
    <div className="drive_detail">
      <div className="drive_header">
        <h1 className="drive_heading">{detail.title || detail.path}</h1>
        <div className="drive_meta">{detail.path}</div>
        <div className="drive_tags">
          <span className="tag">{detail.kind}</span>
          {detail.tags.map((tag) => (
            <a className="tag" key={tag} href={`/drive?tag=${encodeURIComponent(tag)}`}>
              {tag}
            </a>
          ))}
        </div>
        {is_web ? (
          <div className="drive_actions">
            <button className="button" onClick={() => controls.fetch_url(detail.path)}>
              {text('fetch')}
            </button>
            <button className="button" onClick={() => controls.browser_url(detail.path)}>
              {text('browser')}
            </button>
          </div>
        ) : null}
      </div>

      <DriveBody detail={detail} latest={latest} rendered={rendered} original={original} />
      <History detail={detail} />
    </div>
  )
}

function DriveBody({
  detail,
  latest,
  rendered,
  original,
}: {
  detail: drive_detail
  latest?: drive_item
  rendered?: drive_item
  original?: drive_item
}) {
  if (!latest) return null

  let media_type = latest.object?.media_type ?? ''

  if (media_type.startsWith('image/'))
    return <img className="drive_media" src={object_url(latest.hash)} alt={detail.title} />
  if (media_type.startsWith('video/'))
    return <video className="drive_media" controls src={object_url(latest.hash)} />
  if (media_type.startsWith('audio/'))
    return <audio className="drive_media" controls src={object_url(latest.hash)} />
  if (detail.kind == 'webpage' || media_type == 'text/html')
    return <WebpageBody rendered={rendered} original={original} />
  if (detail.kind == 'markdown' || media_type == 'text/markdown')
    return <Markdown content={latest.content} />
  if (media_type == 'application/json' || media_type.startsWith('text/'))
    return <pre className="drive_text">{latest.content}</pre>

  return (
    <a className="button" href={object_url(latest.hash)}>
      {text('download')} {media_type || text('file')}
    </a>
  )
}

function WebpageBody({ rendered, original }: { rendered?: drive_item; original?: drive_item }) {
  return (
    <div className="drive_webpage">
      {rendered ? <Markdown content={rendered.content} /> : null}
      {!rendered && original ? <pre className="drive_text">{original.content}</pre> : null}
    </div>
  )
}

function History({ detail }: { detail: drive_detail }) {
  return (
    <section className="drive_history">
      <h2 className="drive_day">{text('history')}</h2>
      {detail.items.map((item) => (
        <div className="list_item drive_history_item" key={item.id}>
          <span className="drive_meta">{format(item.imported_at)}</span>
          <span className="drive_role">{item.role || text('item')}</span>
          <span className="drive_meta">{item.object?.media_type}</span>
        </div>
      ))}
    </section>
  )
}
