import { perform } from 'utility/web/websocket'
import { text } from 'utility/text'
import { Modal } from 'web/component/Modal'
import { Scroll } from 'web/component/Scroll'

type model_info = {
  id: string
  name: string
  popularity: number | null
  price: { prompt: number; completion: number }
  speed: { ttft: number | null; tps: number | null }
  capabilities: string[]
}

type ModalSettingsProps = {
  open: boolean
  set_open: (open: boolean) => void
  model: string
  set_model: (model: string) => void
  pinned: string[]
  set_pinned: (pinned: string[]) => void
}

export function ModalSettings({
  open,
  set_open,
  model,
  set_model,
  pinned,
  set_pinned,
}: ModalSettingsProps) {
  let [models, set_models] = use_state<model_info[]>([])
  let [is_loading, set_is_loading] = use_state(true)

  use_effect(() => {
    if (!open) return
    set_is_loading(true)
    perform('models', undefined, 30000).then(
      (models) => {
        set_models(models ?? [])
        set_is_loading(false)
      },
      () => set_is_loading(false),
    )
  }, [open])

  let sorted_models = [...models].sort((a, b) => {
    let a_pinned = pinned.includes(a.id)
    let b_pinned = pinned.includes(b.id)
    if (a_pinned != b_pinned) return a_pinned ? -1 : 1
    if (a.popularity != null && b.popularity != null && a.popularity != b.popularity) {
      return b.popularity - a.popularity
    }
    return a.name.localeCompare(b.name)
  })

  function toggle_pin(id: string) {
    set_pinned(
      pinned.includes(id) ? pinned.filter((item) => item != id) : [...pinned, id],
    )
  }

  if (!open) return null

  return (
    <Modal set_open={set_open} position="center">
      <div className="modal_settings">
        <div className="modal_settings_header">
          <div className="modal_settings_title">{text('settings')}</div>
          <button className="button" onClick={() => set_open(false)}>
            close
          </button>
        </div>
        <div className="modal_settings_section">{text('model')}</div>
        <div className="model_list_header model_list_row">
          <div>current</div>
          <div>pinned</div>
          <div>name</div>
          <div>cost / 1M tokens</div>
          <div>speed (ttft / tps)</div>
          <div>capabilities</div>
        </div>
        <div className="model_list">
          <Scroll>
            {is_loading ? (
              <div className="model_list_empty">loading models…</div>
            ) : sorted_models.length == 0 ? (
              <div className="model_list_empty">model list unavailable</div>
            ) : (
              sorted_models.map((item) => (
                <div className="model_list_row" key={item.id}>
                  <button
                    className="model_list_current"
                    {...{ focus: model == item.id }}
                    title={item.id}
                    onClick={() => set_model(item.id)}
                  >
                    {model == item.id ? 'current' : 'select'}
                  </button>
                  <button
                    className="model_list_pin"
                    {...{ focus: pinned.includes(item.id) }}
                    title={pinned.includes(item.id) ? 'unpin model' : 'pin model'}
                    onClick={() => toggle_pin(item.id)}
                  >
                    {pinned.includes(item.id) ? 'pinned' : 'pin'}
                  </button>
                  <div className="model_list_name" title={item.name}>
                    {item.name}
                  </div>
                  <div className="model_list_cost" title={format_cost(item)}>
                    {format_cost(item)}
                  </div>
                  <div className="model_list_speed" title={format_speed(item)}>
                    {format_speed(item)}
                  </div>
                  <div
                    className="model_list_capabilities"
                    title={item.capabilities.join(', ')}
                  >
                    {item.capabilities.join(' · ') || '—'}
                  </div>
                </div>
              ))
            )}
          </Scroll>
        </div>
      </div>
    </Modal>
  )
}

function format_cost(model: model_info) {
  let input = model.price.prompt * 1_000_000
  let output = model.price.completion * 1_000_000
  return `$${format_number(input)} / $${format_number(output)}`
}

function format_speed(model: model_info) {
  let ttft = model.speed.ttft == null ? '—' : `${format_number(model.speed.ttft)}s`
  let tps = model.speed.tps == null ? '—' : `${format_number(model.speed.tps)} t/s`
  return `${ttft} / ${tps}`
}

function format_number(value: number) {
  if (value < 0.01 && value != 0) return value.toFixed(3)
  if (value < 1) return value.toFixed(2)
  return value.toFixed(1)
}
