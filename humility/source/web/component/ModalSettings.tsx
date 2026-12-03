import { go } from 'fuzzysort'
import { Input } from '@base-ui/react/input'
import { Checkbox } from '@base-ui/react/checkbox'
import { CheckboxGroup } from '@base-ui/react/checkbox-group'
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
  enabled_tools: string[]
  set_enabled_tools: (tools: string[]) => void
}
export function ModalSettings({
  open,
  set_open,
  model,
  set_model,
  pinned,
  set_pinned,
  enabled_tools,
  set_enabled_tools,

}: ModalSettingsProps) {
  let [models, set_models] = use_state<model_info[]>([])
  let [is_loading, set_is_loading] = use_state(true)
  let [query, set_query] = use_state('')
  let [tools_open, set_tools_open] = use_state(false)
  let tools_field = use_ref()

  let [tool_names, set_tool_names] = use_state<string[]>([])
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
    perform('list_tools').then((names) => set_tool_names(names ?? []))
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

  let filtered_models = query.trim()
    ? go(
        query,
        sorted_models.map((item) => ({ ...item, target: `${item.name} ${item.id}` })),
        { key: 'target', limit: 1000 },
      ).map((result) => result.obj)
    : sorted_models

  function toggle_pin(id: string) {
    set_pinned(
      pinned.includes(id) ? pinned.filter((item) => item != id) : [...pinned, id],
    )
  }


  use_keyboard('escape', () => set_tools_open(false), { when: () => tools_open })

  use_effect(() => {
    if (!tools_open) return
    listen('click', (event) => {
      if (!tools_field.current?.contains?.(event.target)) set_tools_open(false)
    })
  }, [tools_open])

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
        <div className="model_list_search">
          <Input
            className="input"
            value={query}
            onValueChange={set_query}
            placeholder={text('search_models')}
          />
        </div>
        <div className="model_list_header model_list_row">
          <div>current</div>
          <div>pinned</div>
          <div>name</div>
          <div>cost</div>
          <div>speed</div>
          <div>capabilities</div>
        </div>
        <div className="model_list">
          <Scroll>
            {is_loading ? (
              <div className="model_list_empty">loading models…</div>
            ) : filtered_models.length == 0 ? (
              <div className="model_list_empty">no matching models</div>
            ) : (
              filtered_models.map((item) => (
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
                  <div className="model_list_name" title={`${item.name} (${item.id})`}>
                    {item.name}
                  </div>
                  <div className="model_list_cost" title={format_cost_detail(item)}>
                    {format_cost(item)}
                  </div>
                  <div className="model_list_speed" title={format_speed_detail(item)}>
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
        <div className="modal_settings_section">{text('tools')}</div>
        <div className="multiselect" ref={tools_field}>
          <button
            className="multiselect_control"
            {...{ focus: flag(tools_open) }}
            onClick={() => set_tools_open()}
          >
            <div className="multiselect_value">
              {enabled_tools.length ? (
                enabled_tools.map((name) => (
                  <span className="multiselect_chip" key={name}>
                    {name}
                  </span>
                ))
              ) : (
                <span className="multiselect_placeholder">{text('none')}</span>
              )}
            </div>
            <span className="multiselect_arrow">{tools_open ? '▲' : '▼'}</span>
          </button>
          {tools_open && (
            <CheckboxGroup
              className="multiselect_popup"
              value={enabled_tools}
              onValueChange={set_enabled_tools}
            >
              {(tool_names.length ? tool_names : enabled_tools).map((name) => (
                <label className="multiselect_option" key={name}>
                  <Checkbox.Root className="multiselect_checkbox" value={name}>
                    <Checkbox.Indicator className="multiselect_checkbox_indicator">
                      ✓
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  {name}
                </label>
              ))}
            </CheckboxGroup>
          )}
        </div>

        </div>
    </Modal>
  )
}

function format_cost(model: model_info) {
  let input = model.price.prompt * 1_000_000
  let output = model.price.completion * 1_000_000
  let category = categorize_price((input + output) / 2)
  return `${category} · $${format_number(input)} / $${format_number(output)}`
}

function format_cost_detail(model: model_info) {
  return `input $${format_number(model.price.prompt * 1_000_000)} per million tokens; output $${format_number(model.price.completion * 1_000_000)} per million tokens`
}

function format_speed(model: model_info) {
  let ttft = categorize_speed(model.speed.ttft, 'ttft')
  let tps = categorize_speed(model.speed.tps, 'tps')
  return `${ttft} / ${tps}`
}

function format_speed_detail(model: model_info) {
  let ttft = model.speed.ttft == null ? 'unknown' : `${format_number(model.speed.ttft)}s TTFT`
  let tps = model.speed.tps == null ? 'unknown' : `${format_number(model.speed.tps)} tokens/s`
  return `${ttft} · ${tps}`
}

function categorize_price(price: number) {
  if (!Number.isFinite(price)) return 'unknown'
  if (price <= 1) return 'cheap'
  if (price <= 10) return 'moderate'
  return 'expensive'
}

function categorize_speed(speed: number | null, metric: 'ttft' | 'tps') {
  if (speed == null || !Number.isFinite(speed)) return 'unknown'

  if (metric == 'ttft') {
    if (speed <= 1) return 'fast'
    if (speed <= 3) return 'moderate'
    return 'slow'
  }

  if (speed >= 80) return 'fast'
  if (speed >= 30) return 'moderate'
  return 'slow'
}

function format_number(value: number) {
  if (value < 0.01 && value != 0) return value.toFixed(3)
  if (value < 1) return value.toFixed(2)
  return value.toFixed(1)
}
