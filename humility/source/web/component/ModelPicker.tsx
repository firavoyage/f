import { useState } from 'react'
import { models } from 'web/models'
import { set_model, use_store } from 'web/store'

export function ModelPicker() {
  let default_model = use_store((state) => state.model)
  let thread = use_store((state) => state.thread)
  let [open, set_open] = useState(false)
  let [query, set_query] = useState('')

  let current = thread?.options?.model ?? default_model
  let filtered = models.filter((model) => model.includes(query.toLowerCase()))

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
                  className="model_picker_item"
                  key={model}
                  {...{ focus: model == current ? '' : undefined }}
                  onClick={() => {
                    set_model(model)
                    set_open(false)
                  }}
                >
                  {model}
                </button>
              ))}
              {query && !models.includes(query) && (
                <button
                  className="model_picker_item"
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
