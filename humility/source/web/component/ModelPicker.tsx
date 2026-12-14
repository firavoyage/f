import { useState } from 'react'
import { models } from 'web/models'
import { set_model, use_store } from 'web/store'

export function ModelPicker() {
  let default_model = use_store((state) => state.model)
  let model_index = use_store((state) => state.model_index)
  let thread = use_store((state) => state.thread)
  let [open, set_open] = useState(false)
  let [query, set_query] = useState('')

  let current = thread?.options?.model ?? default_model
  let all = model_index.length
    ? model_index.map((info) => ({ id: info.id, name: info.name, info }))
    : models.map((id) => ({ id, name: id, info: undefined }))

  let term = query.toLowerCase()
  let filtered = all.filter(
    (model) => model.id.toLowerCase().includes(term) || model.name.toLowerCase().includes(term),
  )

  return (
    <div className="model_picker">
      <button className="model_picker_button button" onClick={() => set_open(!open)}>
        {current || 'model'}
      </button>

      {open && (
        <>
          <div className="menu_backdrop" onClick={() => set_open(false)} />
          <div className="model_picker_menu">
            <input
              className="input"
              value={query}
              placeholder="filter or type a model id"
              autoFocus
              onChange={(event) => set_query(event.target.value)}
              onKeyDown={(event) => {
                if (event.key == 'Enter' && query) {
                  set_model(query)
                  set_open(false)
                }
                if (event.key == 'Escape') set_open(false)
              }}
            />
            <div className="model_picker_list scroll">
              {filtered.map((model) => (
                <button
                  className="model_picker_item link"
                  key={model.id}
                  {...{ focus: model.id == current ? '' : undefined }}
                  onClick={() => {
                    set_model(model.id)
                    set_open(false)
                  }}
                >
                  <span className="model_picker_name">{model.name}</span>
                  {model.info?.price && (
                    <span className="model_picker_price">
                      {model.info.price.input}/{model.info.price.output}
                    </span>
                  )}
                </button>
              ))}
              {query && !all.some((model) => model.id == query) && (
                <button
                  className="model_picker_item link"
                  onClick={() => {
                    set_model(query)
                    set_open(false)
                  }}
                >
                  use “{query}”
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
