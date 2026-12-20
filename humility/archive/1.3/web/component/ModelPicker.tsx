import { search } from 'utility/search'
import { text } from 'utility/text'
import { models } from 'web/models'
import {
  close_model_picker,
  open_model_picker,
  set_model,
  set_model_picker_query,
  use_store,
} from 'web/store'

export function ModelPicker() {
  let default_model = use_store((state) => state.model)
  let model_index = use_store((state) => state.model_index)
  let thread = use_store((state) => state.thread)
  let open = use_store((state) => state.model_picker_open)
  let query = use_store((state) => state.model_picker_query)

  let current = thread?.options?.model ?? default_model
  let all = model_index.length
    ? model_index.map((info) => ({ id: info.id, name: info.name, info }))
    : models.map((id) => ({ id, name: id, info: undefined as any }))

  let filtered = search(
    all.map((model) => ({ target: `${model.id} ${model.name}`, result: model })),
    query.toLowerCase(),
  )

  function choose(id: string) {
    set_model(id)
    close_model_picker()
  }

  return (
    <div className="model_picker">
      <button className="model_picker_button button" onClick={() => (open ? close_model_picker() : open_model_picker())}>
        {current || text('model')}
      </button>

      {open && (
        <>
          <div className="menu_backdrop" onClick={close_model_picker} />
          <div className="model_picker_menu">
            <input
              className="input"
              value={query}
              placeholder={text('model_filter')}
              autoFocus
              onChange={(event) => set_model_picker_query(event.target.value)}
              onKeyDown={(event) => {
                if (event.key == 'Enter' && query) choose(query)
                if (event.key == 'Escape') close_model_picker()
              }}
            />
            <div className="model_picker_list scroll">
              {filtered.map((model) => (
                <button
                  className="model_picker_item link"
                  key={model.id}
                  {...{ focus: model.id == current ? '' : undefined }}
                  onClick={() => choose(model.id)}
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
                <button className="model_picker_item link" onClick={() => choose(query)}>
                  {`use “${query}”`}
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
