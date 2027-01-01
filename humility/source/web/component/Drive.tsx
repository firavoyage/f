// drive app, a file list over the index and a preview pane.

import { useEffect } from 'react'
import { auto_rerender } from 'web/render'
import { perform } from 'web/websocket'
import { states } from 'web/component/App'
import type { folder_entry } from 'web/component/Files'
import { Markdown } from 'web/component/Markdown'
import { text } from 'utility/text'
import { format } from 'utility/time'
import type { drive_file, drive_import } from 'shared/drive'

export let view = {
  query: '',
  sort: { field: 'label', reverse: false },
  files: [] as drive_file[],
  selected: '',
  file: undefined as drive_file | undefined,
  content: '',
  children: [] as drive_file[],
  imports: [] as drive_import[],
  importing: false,
  picker: { path: '', entries: [] as folder_entry[] },
  origin: '',
  crawl: { url: '', depth: 0, prefix: '' },
}

export function object_url(file: drive_file) {
  return `/api/object/${file.hash}?type=${encodeURIComponent(file.type)}`
}

function parent_path(path: string) {
  if (!path || path == '/') return ''
  return path.replace(/\/[^/]+\/?$/, '') || '/'
}

function path_label(path: string) {
  return path || '~'
}

function is_image(file: drive_file) {
  return file.type.startsWith('image/')
}

function is_text(file: drive_file) {
  if (file.type.startsWith('text/')) return true
  return ['md', 'markdown', 'txt', 'json', 'html', 'htm', 'js', 'ts', 'css'].includes(
    file.ext,
  )
}

export let controls = {
  async read() {
    let result = await perform('drive.list', {
      query: view.query,
      sort: view.sort,
    })
    view.files = result.files
  },

  set_query(query: string) {
    view.query = query
    controls.read()
  },

  set_sort(field: string) {
    view.sort = { ...view.sort, field }
    controls.read()
  },

  toggle_reverse() {
    view.sort = { ...view.sort, reverse: !view.sort.reverse }
    controls.read()
  },

  async open(id: string) {
    let result = await perform('drive.get', { id })
    view.selected = id
    view.file = result.file
    view.content = result.content ?? ''
    view.children = []

    if (result.file?.type == 'folder') {
      let listing = await perform('drive.list', {
        query: `parent='${id}'`,
        sort: view.sort,
      })
      view.children = listing.files
    }
  },

  set_origin(origin: string) {
    view.origin = origin
  },

  set_crawl(patch: Partial<typeof view.crawl>) {
    view.crawl = { ...view.crawl, ...patch }
  },

  async open_picker(path: string) {
    let entries = await perform('files.list_folder', { path: path || undefined })
    view.picker = {
      path,
      entries: entries.filter((entry: folder_entry) => entry.is_directory),
    }
  },

  async upload() {
    if (view.importing) return
    view.importing = true

    try {
      await perform('drive.import_folder', {
        path: view.picker.path,
        origin: view.origin,
      })
      await controls.read_imports()
      await controls.read()
    } finally {
      view.importing = false
    }
  },

  async crawl() {
    if (view.importing || !view.crawl.url) return
    view.importing = true

    try {
      await perform('drive.crawl', {
        url: view.crawl.url,
        depth: view.crawl.depth,
        prefix: view.crawl.prefix,
        origin: view.origin,
      })
      await controls.read_imports()
      await controls.read()
    } finally {
      view.importing = false
    }
  },

  async read_imports() {
    let result = await perform('drive.imports')
    view.imports = result.imports
  },
}

controls = auto_rerender(controls)

export let broadcasts = {
  async 'drive.import'(item: drive_import) {
    view.imports = [item, ...view.imports.filter((entry) => entry.id != item.id)]
    if (item.status == 'done') await controls.read()
  },
}

broadcasts = auto_rerender(broadcasts)

export function Drive() {
  // states -> content
  useEffect(() => {
    controls.read()
    controls.read_imports()
    controls.open_picker('')
  }, [states.page])

  return (
    <div className="drive">
      <aside className="drive_sidebar">
        <ImportControls />
        <SearchControls />
        <FileList />
      </aside>
      <section className="drive_preview">
        <Preview />
      </section>
    </div>
  )
}

function SearchControls() {
  return (
    <div className="drive_search">
      <input
        className="input drive_search_input"
        placeholder={text('search')}
        value={view.query}
        onChange={(event) => controls.set_query(event.target.value)}
      />
      <div className="drive_controls">
        <select
          className="select"
          value={view.sort.field}
          onChange={(event) => controls.set_sort(event.target.value)}
        >
          {['label', 'updated_at', 'created_at', 'size', 'ext', 'type'].map(
            (field) => (
              <option key={field} value={field}>
                {text(field)}
              </option>
            ),
          )}
        </select>
        <button className="button" onClick={() => controls.toggle_reverse()}>
          {view.sort.reverse ? '↓' : '↑'}
        </button>
      </div>
    </div>
  )
}

function ImportControls() {
  return (
    <div className="imports">
      <details className="disclosure">
        <summary className="disclosure_summary">{text('upload from disk')}</summary>
        <div className="disclosure_body">
          <div className="drive_controls">
            <span className="file_meta">{path_label(view.picker.path)}</span>
            <button className="button" onClick={() => controls.open_picker(parent_path(view.picker.path))}>
              ..
            </button>
            <button
              className="button"
              disabled={view.importing}
              onClick={() => controls.upload()}
            >
              {text('upload')}
            </button>
          </div>
          <div className="picker">
            {view.picker.entries.map((entry) => (
              <button
                className="list_item"
                key={entry.path}
                onClick={() => controls.open_picker(entry.path)}
              >
                {entry.name}/
              </button>
            ))}
          </div>
          <label className="drive_field">
            <span className="file_meta">{text('origin')}</span>
            <input
              className="input"
              value={view.origin}
              onChange={(event) => controls.set_origin(event.target.value)}
            />
          </label>
        </div>
      </details>

      <details className="disclosure">
        <summary className="disclosure_summary">{text('crawl the internet')}</summary>
        <div className="disclosure_body">
          <label className="drive_field">
            <span className="file_meta">{text('url')}</span>
            <input
              className="input"
              value={view.crawl.url}
              onChange={(event) => controls.set_crawl({ url: event.target.value })}
            />
          </label>
          <label className="drive_field">
            <span className="file_meta">{text('depth')}</span>
            <input
              className="input"
              value={view.crawl.depth}
              onChange={(event) =>
                controls.set_crawl({ depth: Number(event.target.value) || 0 })
              }
            />
          </label>
          <label className="drive_field">
            <span className="file_meta">{text('url prefix')}</span>
            <input
              className="input"
              value={view.crawl.prefix}
              onChange={(event) => controls.set_crawl({ prefix: event.target.value })}
            />
          </label>
          <button
            className="button"
            disabled={view.importing || !view.crawl.url}
            onClick={() => controls.crawl()}
          >
            {text('crawl')}
          </button>
        </div>
      </details>

      <ImportsList />
    </div>
  )
}

function ImportsList() {
  if (!view.imports.length) return null

  return (
    <details className="disclosure">
      <summary className="disclosure_summary">{text('imports')}</summary>
      <div className="disclosure_body">
        {view.imports.map((item) => (
          <div className="import_item" key={item.id}>
            <span className="file_meta">
              {item.kind} · {item.status} · {item.info}
            </span>
            <span className="import_source">{item.source}</span>
          </div>
        ))}
      </div>
    </details>
  )
}

function FileList() {
  if (!view.files.length) return <div className="drive_empty">{text('no files')}</div>

  return (
    <div className="file_list">
      {view.files.map((file) => (
        <button
          className="list_item file_row"
          key={file.id}
          {...({ selected: file.id == view.selected ? '' : null } as any)}
          onClick={() => controls.open(file.id)}
        >
          <span className="file_name">{file.label || file.id}</span>
          {file.ext ? <span className="file_ext">{file.ext}</span> : null}
          {file.type == 'folder' ? <span className="file_ext">/</span> : null}
        </button>
      ))}
    </div>
  )
}

function Preview() {
  let file = view.file

  if (!file) {
    return <div className="drive_empty">{text('select a file')}</div>
  }

  return (
    <div className="preview">
      <div className="preview_head">
        {file.hash ? (
          <a className="file_name" href={object_url(file)} target="_blank" rel="noreferrer">
            {file.label}
            {file.ext ? `.${file.ext}` : ''}
          </a>
        ) : (
          <span className="file_name">
            {file.label}
            {file.ext ? `.${file.ext}` : ''}
          </span>
        )}
        <span className="file_meta">
          {file.path || file.url || file.id}
        </span>
        <span className="file_meta">
          {format(file.updated_at)} · {file.origin || 'local'}
        </span>
      </div>
      <PreviewBody file={file} />
    </div>
  )
}

function PreviewBody({ file }: { file: drive_file }) {
  if (file.type == 'folder') {
    return (
      <div className="folder_view">
        {file.parent ? (
          <button className="list_item file_row" onClick={() => controls.open(file.parent)}>
            ..
          </button>
        ) : null}
        {view.children.length ? (
          view.children.map((child) => (
            <button
              className="list_item file_row"
              key={child.id}
              onClick={() => controls.open(child.id)}
            >
              <span className="file_name">{child.label || child.id}</span>
              {child.ext ? <span className="file_ext">{child.ext}</span> : null}
              {child.type == 'folder' ? <span className="file_ext">/</span> : null}
            </button>
          ))
        ) : (
          <div className="drive_empty">{text('no files')}</div>
        )}
      </div>
    )
  }

  if (file.ext == 'md' || file.ext == 'markdown') {
    return (
      <article className="preview_body article">
        <Markdown content={view.content} />
      </article>
    )
  }

  if (is_image(file)) {
    return <img className="preview_image" src={object_url(file)} alt={file.label} />
  }

  if (file.type.startsWith('video/')) {
    return <video className="preview_media" src={object_url(file)} controls />
  }

  if (file.type.startsWith('audio/')) {
    return <audio className="preview_media" src={object_url(file)} controls />
  }

  if (file.type == 'application/pdf') {
    return <iframe className="preview_frame" src={object_url(file)} />
  }

  if (is_text(file) && view.content) {
    return <pre className="file_text">{view.content}</pre>
  }

  return (
    <div className="drive_empty">
      <a className="button" href={object_url(file)} download={`${file.label}.${file.ext}`}>
        {text('download')}
      </a>
    </div>
  )
}
