import { useEffect, useMemo, useRef, useState } from 'react'
import { text } from 'utility/text'
import { navigate, route_path, use_store } from 'web/store'
import { Markdown } from 'web/component/Markdown'
import { Scroll } from 'web/component/Scroll'

type heading = { id: string; text: string; level: number }

let markdown_extensions = ['.md', '.mdx', '.markdown']

export function Files() {
  let files = use_store((state) => state.files)
  let file_root = use_store((state) => state.file_root)
  let file_path = use_store((state) => state.file_path)
  let file_content = use_store((state) => state.file_content)
  let [query, set_query] = useState('')
  let [headings, set_headings] = useState<heading[]>([])
  let preview = useRef<HTMLDivElement>(null)

  let filtered = useMemo(() => {
    let term = query.trim().toLowerCase()
    let result = term ? files.filter((path) => path.toLowerCase().includes(term)) : files
    return result.slice(0, 300)
  }, [files, query])

  let is_markdown = Boolean(file_path && markdown_extensions.some((ext) => file_path!.endsWith(ext)))

  useEffect(() => {
    if (!preview.current) return
    let elements = preview.current.querySelectorAll('h1, h2, h3, h4')
    set_headings(
      [...elements].map((element) => ({
        id: element.id,
        text: element.textContent ?? '',
        level: Number(element.tagName[1]),
      })),
    )
  }, [file_content])

  return (
    <div className="files">
      <div className="files_list">
        <input
          className="input files_search"
          value={query}
          placeholder={text('search_files')}
          onChange={(event) => set_query(event.target.value)}
        />
        <div className="files_entries scroll">
          {filtered.map((path) => (
            <button
              className="files_entry"
              key={path}
              {...{ focus: path == file_path ? '' : undefined }}
              onClick={() => navigate(route_path({ view: 'files', path }))}
            >
              {path}
            </button>
          ))}
        </div>
        <div className="files_root" title={file_root}>
          {file_root}
        </div>
      </div>

      <div className="files_preview">
        <Scroll>
          <div className="files_preview_inner" ref={preview}>
            {!file_path && <div className="files_empty">{text('select_file')}</div>}
            {file_path && file_content == undefined && <div className="files_empty">loading…</div>}
            {file_path && file_content != undefined && is_markdown && <Markdown>{file_content}</Markdown>}
            {file_path && file_content != undefined && !is_markdown && (
              <pre className="code_preview">
                <code>{file_content}</code>
              </pre>
            )}
          </div>
        </Scroll>

        {is_markdown && headings.length > 0 && (
          <div className="toc">
            {headings.map((heading) => (
              <a
                className="toc_item"
                key={heading.id}
                href={`#${heading.id}`}
                style={{ paddingLeft: (heading.level - 1) * 12 }}
              >
                {heading.text}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
