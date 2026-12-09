import { use_sync_theme } from 'lib/web/use sync theme'
import { use_window_active } from 'lib/web/use window active'
import 'web/design/utilitarian.css'

import { random_id } from 'lib/random'

import { render_conversation, empty_thread } from 'utility/thread'
import { build_thread_hierarchy } from 'utility/thread_hierarchy'
import { text } from 'utility/text'
import { scroll_by, scroll_to_bottom } from 'utility/web/scroll'
import { trim } from 'utility/string'
import { connect, perform } from 'utility/web/websocket'
import { init_localstorage_prefix } from 'lib/web/state'

import { ModalPrompt } from 'web/component/ModalPrompt'
import { ModalSettings } from 'web/component/ModalSettings'
import { ModalSearch } from 'web/component/ModalSearch'
import { Markdown } from 'web/component/Markdown'
import { Scroll } from 'web/component/Scroll'
import { Textarea } from 'web/component/Textarea'
import { convert_thread_index_to_files } from 'utility/search'
import { bind, unbind } from 'lib/web/keyboard'
import { stringify as to_yaml } from 'yaml'

const max_title_length = 65 * 2

function accumulate_tool_calls(
  existing: native_tool_call[] = [],
  partials: any[] = [],
) {
  let calls = existing.map((call) => ({
    ...call,
    function: { ...call.function },
  }))

  for (let partial of partials) {
    let call = (calls[partial.index] ??= {
      id: '',
      type: 'function' as const,
      function: { name: '', arguments: '' },
    })
    if (partial.id) call.id += partial.id
    if (partial.function?.name) call.function.name += partial.function.name
    if (partial.function?.arguments) {
      call.function.arguments += partial.function.arguments
    }
  }

  return calls
}

function format_tool_arguments(args: string) {
  if (!args) return ''

  let parsed = handle(() => JSON.parse(args))
  if (is_error(parsed)) return args

  return to_yaml(parsed).trimEnd()
}

init_localstorage_prefix('humility')

export const use_sidebar_open = s(false, {
  localstorage: 'sidebar',
})

export const use_thread_id = s(nil as id | nil, {
  url_param: 'thread',
})

export const use_folder = s('', {
  localstorage: 'folder',
})

export const use_prompt_drafts = s({} as Record<id | nil, string>, {
  localstorage: 'prompt_drafts',
})

export const use_model = s('', {
  localstorage: 'model',
})

export const use_pinned_models = s<string[]>([], {
  localstorage: 'pinned_models',
})

export const use_enabled_tools = s<string[]>(['read', 'write', 'bash'], {
  localstorage: 'enabled_tools',
})

export function App({
  should_use_vimium = true,
  should_show_reasoning = false,
  scroll_behavior = 'auto' as 'auto' | 'instant' | 'smooth',
  scroll_block = 'nearest' as 'start' | 'nearest',
}) {
  use_sync_theme('system')
  use_window_active()

  const [thread_index, set_thread_index] = use_state<thread_index | nil>(nil)

  const [folder, set_folder] = use_folder()
  const [expanded_folders, set_expanded_folders] = use_state<string[]>([])

  let [thread_id, set_thread_id] = use_thread_id()

  const [thread, set_thread] = use_state<thread>(empty_thread())
  const [is_active, set_is_active] = use_state(false)

  const [prompt, set_prompt] = use_prompt_drafts.key(thread_id, '')

  const [currnet_edit_parent, set_current_edit_parent] = use_state(
    nil as id | nil,
  )
  const [current_edit_prompt, set_current_edit_prompt] = use_state('')

  const [sidebar_open, set_sidebar_open] = use_sidebar_open()

  let [model, set_model] = use_model()
  let [pinned_models, set_pinned_models] = use_pinned_models()
  let [modal_settings_open, set_modal_settings_open] = use_state(false)

  let [enabled_tools, set_enabled_tools] = use_enabled_tools()
  const [modal_prompt_open, set_modal_prompt_open] = use_state(false)
  const [modal_prompt_initial_value, set_modal_prompt_initial_value] =
    use_state()
  const [modal_prompt_set_value, set_modal_prompt_set_value] = use_state()
  const [modal_prompt_placeholder, set_modal_prompt_placeholder] = use_state()

  let is_new_thread = thread_id == nil

  const content = use_ref()
  const prompt_field = use_ref()
  const last_user_message = use_ref()
  const last_user_message_id = use_ref()

  function open_prompt_modal({ value, set_value, placeholder }) {
    set_modal_prompt_open(true)

    set_modal_prompt_initial_value(value)
    set_modal_prompt_set_value(() => set_value)
    set_modal_prompt_placeholder(placeholder)
  }

  function get_thread_url(id?: id) {
    let url = new URL(window.location.href)

    if (id) {
      url.searchParams.set('thread', JSON.stringify(id))
    } else {
      url.searchParams.delete('thread')
    }

    return url.href
  }

  let commands = {
    new_thread() {
      set_thread_id(nil)
    },
    new_thread_on_new_tab(id?: id) {
      window.open(get_thread_url(id), '_blank')
    },
    open_settings() {
      set_modal_settings_open(true)
    },
    set_folder() {
      open_prompt_modal({
        value: folder,
        set_value(new_folder: string) {
          new_folder = trim(trim(new_folder), '/')
          if (is_new_thread) {
            set_folder(new_folder)
            return
          }
          if (new_folder == folder) return
          perform('move_thread', { thread_id, folder: new_folder })
        },
        placeholder: text(
          is_new_thread
            ? 'set_folder_new_thread'
            : 'set_folder_existing_thread',
        ),
      })
    },
    toggle_sidebar() {
      set_sidebar_open()
    },
    abort() {
      if (thread_id) {
        perform('abort', { thread_id })
      }
    },
  }

  type shortcut = {
    command: keyof typeof commands
    key: string
    when?: fn
  }

  let shortcuts: shortcut[] = [
    {
      command: 'toggle_sidebar',
      key: 'ctrl+b',
    },
    {
      command: 'new_thread',
      key: 'alt+n',
    },
    {
      command: 'new_thread_on_new_tab',
      key: 'ctrl+alt+n',
    },
    {
      command: 'open_settings',
      key: 'ctrl+,',
    },
    {
      command: 'abort',
      key: 'ctrl+z',
      when: () => is_active,
    },
  ]

  let controls = {
    async send_prompt() {
      if (is_new_thread) {
        thread_id = random_id()
        set_thread_id(thread_id)

        await perform('init', {
          thread_id,
          title: prompt.slice(0, max_title_length),
          folder,
        })
      }

      await perform('append_message', {
        thread_id,
        message: {
          role: 'user',
          content: prompt,
        },
        options: {},
      })
      set_is_active(true)
      set_prompt('')

      await perform('generate', {
        thread_id,
        model: model,
        tools: enabled_tools,
      })
    },
    async edit(prompt = current_edit_prompt, parent = currnet_edit_parent) {
      set_current_edit_parent(nil)

      await perform('edit', {
        thread_id,
        parent,
        message: {
          role: 'user',
          content: prompt,
        },
        options: {},
      })

      set_is_active(true)
      await perform(
        'generate',
        { thread_id, tools: enabled_tools },
        10 * 60 * 1000,
      )
    },
    async set_focus(parent, focus) {
      set_thread((thread) => {
        thread.tree[parent].focus = focus
      })

      await perform('set_focus', { thread_id, parent, focus })
    },
    toggle_folder(folder) {
      let folders = set(expanded_folders)

      if (has(folders, folder)) {
        folders.delete(folder)
      } else {
        folders.add(folder)
      }

      set_expanded_folders(array(folders))
    },
    async hide_thread(current_thread_id: id) {
      perform('hide', { thread_id: current_thread_id })
      set_thread_index((index) => {
        index[current_thread_id].is_hidden = true
      })
      if (thread_id == current_thread_id) {
        commands.new_thread()
      }
    },
    async branch(prompt = current_edit_prompt, parent = currnet_edit_parent) {
      let prev_title = thread_index?.[thread_id]?.title

      thread_id = random_id()
      set_thread_id(thread_id)

      handle(() => {
        thread.tree[parent].children = []
        thread.tree[parent].focus = nil
      })

      await perform('init', {
        thread_id,
        title: branch_title(prev_title, prompt),
        folder,
        thread,
      })

      await perform('append_message', {
        thread_id,
        message: {
          role: 'user',
          content: prompt,
        },
        options: {},
      })

      set_is_active(true)
      await perform(
        'generate',
        {
          thread_id,
          model: model || undefined,
          tools: enabled_tools,
        },
        10 * 60 * 1000,
      )
    },
  }

  let broadcasts: Record<event, fn> = {
    set_thread_index({ thread_index }) {
      set_thread_index(thread_index)
    },
    set_thread({ thread, is_active }) {
      set_thread(thread)
      if (is(is_active, 'boolean')) set_is_active(is_active)
    },
    set_tree({ tree }) {
      set_thread((thread) => {
        thread.tree = tree
      })
    },
    set_message({ message_id, message }) {
      set_thread((thread) => {
        thread.messages[message_id] = message
      })
    },
    set_pending_tools({ pending_tools }) {
      set_thread((thread) => {
        thread.roots[0] ??= {}
        thread.roots[0].pending_tools = pending_tools
      })
    },
    set_active({ is_active }) {
      set_is_active(is_active)
    },
    append_message({ message_id, delta }) {
      const { content = '', reasoning = '', tool_calls } = delta

      set_thread((thread) => {
        let message = thread.messages[message_id]
        message.content += content
        message.reasoning += reasoning
        if (tool_calls?.length) {
          message.tool_calls = accumulate_tool_calls(
            message.tool_calls,
            tool_calls,
          )
        }
      })
    },
    finish_message({ message_id, message }) {
      set_thread((thread) => {
        thread.messages[message_id] = message
      })
    },
  }

  // open websocket
  use_mount(() => {
    connect(broadcasts)
  })

  // list threads on sidebar
  use_mount(() => {
    set_thread_index(perform('list'))
  })

  // subscribe current thread
  use_effect(() => {
    set_is_active(false)
    if (!thread_id) {
      set_thread(empty_thread())
      return
    }

    perform('subscribe', { thread_id })

    return () => perform('unsubscribe', { thread_id })
  }, [thread_id])

  // cleanup prev thread focus
  use_effect(() => {
    set_current_edit_parent(nil)
  }, [thread_id])

  // adopt the folder of the current thread
  use_effect(() => {
    if (!thread_id) return

    let thread_folder = thread_index?.[thread_id]?.folder
    if (thread_folder != nil) set_folder(thread_folder)
  }, [thread_id, thread_index])

  // expand all folders on path to current folder
  use_effect(() => {
    let folders = set(expanded_folders)

    let dirs = folder.split('/')

    for (const i of each(1, dirs.length)) {
      folders.add(dirs.slice(0, i).join('/'))
    }

    set_expanded_folders(array(folders))
  }, [folder])

  // enter to send prompt
  use_keyboard('enter', controls.send_prompt, {
    when: () => prompt && document.activeElement == prompt_field.current,
  })
  // ctrl enter to send
  use_keyboard('ctrl+enter', () => controls.branch(prompt), {
    when: () => prompt && document.activeElement == prompt_field.current,
  })
  // disable sending empty prompt
  use_keyboard('enter', identity, {
    when: () => !prompt && document.activeElement == prompt_field.current,
  })
  // enter to edit message
  use_keyboard('enter', () => controls.edit(), {
    when: () => is(currnet_edit_parent, 'present'),
  })
  // ctrl enter to branch message
  use_keyboard('ctrl+enter', () => controls.branch(), {
    when: () => is(currnet_edit_parent, 'present'),
  })

  // focus prompt
  use_effect(() => {
    prompt_field.current?.focus()
  }, [thread_id, is_new_thread])

  // scroll to bottom on new user message
  use_effect(() => {
    handle(() => scroll_to_bottom(content, last_user_message))
  }, [last_user_message_id?.current])

  // load extensions
  use_effect(() => {
    let cleanups = set()

    if (should_use_vimium) {
      cleanups.add(vimium())
    }

    return () => map(cleanups, call)
  }, [should_use_vimium])

  let thread_hierarchy = build_thread_hierarchy(
    thread_index ?? {},
    expanded_folders,
  )

  function sidebar() {
    if (!sidebar_open) {
      return null
    }

    return (
      <div className="sidebar">
        <div className="nav">
          <button
            className="link nav_new_thread"
            onClick={(event) => {
              if (event.ctrlKey) {
                commands.new_thread_on_new_tab()
                return
              }

              commands.new_thread()
            }}
          >
            {text('new_thread')}
          </button>
        </div>
        <div className="threads">
          <Scroll>
            {map(thread_hierarchy, ({ type, label, id }) => {
              if (type == 'file') {
                return (
                  <div
                    className="threads_thread"
                    focus={flag(thread_id == id)}
                    key={id}
                  >
                    <button
                      className="link threads_set_thread"
                      onClick={(event) => {
                        if (event.ctrlKey) {
                          commands.new_thread_on_new_tab(id)
                          return
                        }

                        set_thread_id(id)
                      }}
                    >
                      {label || 'Untitled'}
                    </button>
                    <button
                      className="link threads_delete_thread"
                      onClick={() => controls.hide_thread(id)}
                    >
                      delete
                    </button>
                  </div>
                )
              }

              if (type == 'folder') {
                return (
                  <div
                    className="threads_folder"
                    focus={flag(thread_id == id)}
                    key={id}
                  >
                    <button
                      className="threads_toggle_folder"
                      onClick={() => controls.toggle_folder(id)}
                    >
                      {label}
                    </button>
                  </div>
                )
              }

              return <div className="threads_whitespace" key={id} />
            })}
          </Scroll>
        </div>
      </div>
    )
  }

  function conversation() {
    return (
      <>
        {is_new_thread && (
          <div className="status">
            <div className="status_folder">{folder}</div>
          </div>
        )}
        <div className="page">
          <Scroll ref={content} noscrollbar>
            <div className="page_content">
              {!is_new_thread && (
                <div className="messages">{render_messages(thread)}</div>
              )}
            </div>
          </Scroll>
        </div>
        <div className="prompt">
          <div className="prompt_field" {...{ empty: !prompt }}>
            <Scroll>
              <div className="prompt_textarea">
                <Textarea
                  className="textarea"
                  value={prompt}
                  set_value={set_prompt}
                  ref={prompt_field}
                />
              </div>
            </Scroll>
          </div>
        </div>
      </>
    )
  }

  function render_messages(thread: thread) {
    let conversation = render_conversation(thread)

    let tool_results: Record<string, conversation_message> = {}
    for (const message of conversation) {
      if (message.role == 'tool' && message.tool_call_id) {
        tool_results[message.tool_call_id] = message
      }
    }

    let rendered = conversation.filter(({ role }) => role != 'tool')
    let last_index = rendered.length - 1

    return map(rendered, (message: conversation_message, index) => {
      const {
        role,
        content = '',
        reasoning = '',
        tool_calls = [],
        id,
        parent,
        siblings,
      } = message
      let last = index == last_index
      if (role == 'user' && last) {
        last_user_message_id.current = id
      }

      return (
        <div
          className="message"
          {...{ role, id }}
          last={flag(last)}
          ref={role == 'user' ? last_user_message : nil}
          key={index}
        >
          {role == 'user' ? (
            <div className="message_content">
              <Textarea
                className="message_prose"
                value={content}
                set_value={(content) => {
                  set_thread((thread) => {
                    thread.messages[id].content = content
                  })
                  set_current_edit_prompt(content)
                }}
                onFocus={() => {
                  document.getElementById(id)?.scrollIntoView({
                    behavior: scroll_behavior,
                    block: scroll_block,
                  })
                  set_current_edit_parent(parent)
                  set_current_edit_prompt(content)
                }}
                onBlur={() => set_current_edit_parent(nil)}
              />
              <div className="message_controls">
                {versions(siblings, id, parent)}
              </div>
            </div>
          ) : (
            <div className="message_content">
              {reasoning && should_show_reasoning && (
                <div className="message_prose_reasoning">
                  <details>
                    <summary>Reasoning</summary>
                    <div className="message_prose_reasoning_details">
                      <Markdown markdown={reasoning ?? ''} />
                    </div>
                  </details>
                </div>
              )}
              {tool_calls.length > 0 && (
                <div className="message_tool_calls">
                  <details>
                    <summary>Tool calls</summary>
                    {map(tool_calls, (tool_call, index) => (
                      <div
                        className="message_tool_call"
                        key={tool_call.id || index}
                      >
                        <div className="message_tool_call_name">
                          {tool_call.function.name}
                        </div>
                        <pre className="message_tool_call_arguments">
                          <code>
                            {format_tool_arguments(tool_call.function.arguments)}
                          </code>
                        </pre>
                        {tool_results[tool_call.id] && (
                          <pre className="message_tool_call_result">
                            <code>{tool_results[tool_call.id].content}</code>
                          </pre>
                        )}
                      </div>
                    ))}
                  </details>
                </div>
              )}
              <div className="message_prose">
                <Markdown markdown={content} />
              </div>
              <div className="message_controls">
                {versions(siblings, id, parent)}
              </div>
            </div>
          )}
        </div>
      )
    })
  }

  function versions(
    siblings: conversation_message['siblings'],
    id: id,
    parent: id,
  ) {
    return (
      siblings.length >= 2 &&
      map(siblings, (sibling, index) => (
        <button
          className="button message_set_focus"
          focus={flag(id == sibling)}
          onClick={() => controls.set_focus(parent, sibling)}
          key={sibling}
        >
          {index + 1}
        </button>
      ))
    )
  }

  function branch_title(prev_title: string, prompt: string) {
    let title_parts = prev_title.split(' - ')
    let main_title = title_parts[title_parts.length - 1]

    return `${prompt} - ${main_title}`.slice(0, max_title_length)
  }
  // function branch_title(prev_title: string, prompt: string) {
  //   return `${prev_title} ${prompt}`.slice(0, max_title_length)
  // }

  return (
    <>
      <title>Humility</title>
      <div className="app">
        {sidebar()}
        <div className="main">{conversation()}</div>
        <ModalPrompt
          open={modal_prompt_open}
          set_open={set_modal_prompt_open}
          initial_value={modal_prompt_initial_value}
          set_value={modal_prompt_set_value}
          placeholder={modal_prompt_placeholder}
        />
        <ModalSettings
          open={modal_settings_open}
          set_open={set_modal_settings_open}
          model={model}
          set_model={set_model}
          pinned={pinned_models}
          set_pinned={set_pinned_models}
          enabled_tools={enabled_tools}
          set_enabled_tools={set_enabled_tools}
        />
        <ModalSearch
          files={convert_thread_index_to_files(thread_index, set_thread_id)}
          messages={render_conversation(thread).filter(
            ({ role }) => role == 'user',
          )}
          commands={commands}
          shortcuts={shortcuts}
        />
      </div>
    </>
  )
}

function vimium() {
  const content = document.querySelector('.page')
  const prompt_field = document.querySelector('.prompt_textarea .textarea')

  const jk_scroll_distance = 60
  const du_scroll_percentage = 0.5
  const space_scroll_percentage = 0.5
  // const space_scroll_percentage = 0.9
  const distances = {
    j: jk_scroll_distance,
    k: -jk_scroll_distance,
    d: du_scroll_percentage,
    u: -du_scroll_percentage,
    space: space_scroll_percentage,
    'shift+space': -space_scroll_percentage,
  }
  const field_tags = ['input', 'textarea']

  function is_inserting() {
    return has(field_tags, document.activeElement?.tagName.toLowerCase())
  }

  let listeners = set()

  listeners.add(
    bind(
      'esc',
      () => {
        document.activeElement?.blur()
      },
      {
        when: () => is_inserting(),
      },
    ),
  )

  listeners.add(
    bind('i', () => prompt_field?.focus(), {
      when: () => !is_inserting(),
    }),
  )

  map(distances, ([key, distance]) =>
    listeners.add(
      bind(key, () => scroll_by(content, distance), {
        when: () => !is_inserting(),
      }),
    ),
  )

  return () => map(listeners, unbind)
}

declare global {
  type node = root | id

  type root = number
  type id = string

  type role = 'system' | 'user' | 'assistant' | 'tool'

  type thread = {
    tree: Record<
      node,
      {
        children: node[]
        focus?: node
      }
    >
    roots: Record<root, root_config>
    messages: Record<id, message>
  }

  type root_config = {
    model?: string | { provider: string; model: string }
    system_prompt?: string
    tools?: string[]
    // start?: node
    // pending_tools?: Record<id, tool>
  }

  type message = {
    role: role
    content?: string
    reasoning?: string
    tools?: tool[]
    tool_calls?: native_tool_call[]
    tool_call_id?: string
    name?: string
    usage?: {
      prompt_tokens: number
      completion_tokens: number
      total_tokens: number
    }
    perf?: {
      duration: number
      tokens_per_second: number
      time_to_first_token: number
    }
    error?: any
    start_time?: number
    end_time?: number
    model?: string
  }

  type conversation_message = message & {
    id: id
    parent: id
    siblings: id[]
  }

  type tool = {
    id: id
    tool_name: string
    args: Record<Key, any>
  }

  type plain_message = {
    role: role
    content: string
    tool_calls?: native_tool_call[]
    tool_call_id?: string
    name?: string
  }

  type native_tool_call = {
    id: string
    type: 'function'
    function: { name: string; arguments: string }
  }

  type delta = {
    content: string
    reasoning: string
    tool_calls?: any[]
  }

  type thread_index = Record<
    id,
    {
      title: string
      folder: string
      is_hidden?: boolean
      creation_time?: number
      modification_time?: number
    }
  >

  type action =
    | 'models'
    | 'subscribe'
    | 'unsubscribe'
    | 'init'
    | 'append_message'
    | 'generate'
    | 'list'
    | 'hide'
    | 'set_focus'
    | 'edit'
    | 'modify'
    | 'abort'
    | 'move_thread'
    | 'list_tools'

  type event =
    | 'set_thread_index'
    | 'set_thread'
    | 'set_tree'
    | 'set_message'
    | 'set_pending_tools'
    | 'set_active'
    | 'append_message'
    | 'finish_message'

  type append = (delta: delta) => any
  type finish = (message: message) => any
}
