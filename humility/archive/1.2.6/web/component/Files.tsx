import { useEffect, useRef } from 'react'
import { text } from 'utility/text'
import { navigate, open_file, route_path, set_file_headings, use_store } from 'web/store'
import { Markdown } from 'web/component/Markdown'
import { Scroll } from 'web/component/Scroll'

let markdown_extensions = ['.md', '.mdx', '.markdown']

export function Files() {
  let dir_path = use_store((state) => state.dir_path)
  let dir_entries = use_store((state) => state.dir_entries)
  let file_path = use_store((state) => state.file_path)
  let file_content = use_store((state) => state.file_content)
  let headings = use_store((state) => state.file_headings)
  let preview = useRef<HTMLDivElement>(null)

  let is_markdown = Boolean(file_path && markdown_extensions.some((ext) => file_path!.endsWith(ext)))

  useEffect(() => {
    if (!preview.current) {
      set_file_headings([])
      return
    }

    let elements = preview.current.querySelectorAll('h1, h2, h3, h4')
    set_file_headings(
      [...elements].map((element) => ({
        id: element.id,
        text: element.textContent ?? '',
        level: Number(element.tagName[1]),
      })),
    )
  }, [file_content])

  let parent = dir_path.replace(/\/[^/]+\/?$/, '') || '/'

  return (
    <div className="files">
      <div className="files_list">
        <div className="files_entries scroll">
          <button
            className="files_entry link"
            onClick={() => navigate(route_path({ view: 'files', path: parent }))}
          >
            ..
          </button>

          {dir_entries.map((entry) => (
            <button
              className="files_entry link"
              key={entry.path}
              {...{ focus: entry.path == file_path ? '' : undefined }}
              onClick={() => {
                if (entry.is_dir) navigate(route_path({ view: 'files', path: entry.path }))
                else open_file(entry.path)
              }}
            >
              {entry.name}
              {entry.is_dir ? '/' : ''}
            </button>
          ))}
        </div>

        <div className="files_root">{dir_path}</div>
      </div>

      <div className="files_preview">
        <Scroll>
          <div className="files_preview_inner" ref={preview}>
            {!file_path && <div className="files_empty">{text('select_file')}</div>}
            {file_path && file_content == undefined && <div className="files_empty">{text('loading')}</div>}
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
                className="toc_item link"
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
