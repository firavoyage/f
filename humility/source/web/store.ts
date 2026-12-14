// global web state, actions, and broadcast handling.

import { create } from 'zustand'
import { connect, perform } from 'utility/web/websocket'
import { empty_thread, find_parent } from 'web/thread'
import { init_ixd } from 'extension/web/ixd'

export type web_route =
  | { view: 'chat'; thread_id?: id }
  | { view: 'chats' }
  | { view: 'files'; path?: string }

export type menu_item = { label: string; icon?: string; children?: menu_item[]; run?: () => void }
export type menu_state = { items: menu_item[]; x: number; y: number }

export type select_item = { id: string; label: string; info?: string }
export type select_state = {
  items: select_item[]
  value: string
  anchor?: HTMLElement
  on_select: (id: string) => void
  on_submit?: (value: string) => void
}

export type ixd_settings = {
  zen: boolean
  copy_on_select: 'off' | 'everywhere' | 'replies'
  copy_as_markdown: boolean
  clear_selection: boolean
  vim: boolean
  scroll_height_jk: number
  scroll_height_du: number
  scroll_height_space: number
  scroll_behavior: 'instant' | 'smooth'
}

export type search_mode = 'all' | 'commands' | 'messages' | 'files' | 'threads'

export type web_state = {
  route: web_route

  thread_index: thread_index
  thread_id: id | undefined
  thread: thread | undefined
  is_active: boolean
  is_loading: boolean

  files: string[]
  file_root: string
  file_path: string | undefined
  file_content: string | undefined
  file_headings: { id: string; text: string; level: number }[]
  dir_path: string
  dir_entries: { name: string; path: string; is_dir: boolean }[]
  sidebar_open: boolean
  theme: 'light' | 'dark' | 'system'
  model: string
  drafts: Record<string, string>
  collapsed_folders: Record<string, boolean>
  recents_open: boolean
  settings: Record<string, any>
  model_index: model_index
  folder_index: folder_index
  ixd: ixd_settings
  menu: menu_state | undefined
  select: select_state | undefined
  folder_config: { name: string } | undefined
  prompt_settings_open: boolean
  prompt_tools_open: boolean

  search_open: boolean
  search_mode: search_mode
  search_query: string
  search_insert: boolean
  search_focus: number
  settings_open: boolean

  model_picker_open: boolean
  model_picker_query: string

  editing_id: id | undefined
  edit_draft: string

  prompt_open: boolean
  prompt_title: string
  prompt_value: string
  prompt_apply: ((value: string) => void) | undefined
  select_focus: number
}

let storage_key = 'humility'

export let use_store = create<web_state>(() => ({
  route: { view: 'chat' },
  thread_index: {},
  thread_id: undefined,
  thread: undefined,
  is_active: false,
  is_loading: false,
  files: [],
  file_root: '',
  file_path: undefined,
  file_content: undefined,
  file_headings: [],
  dir_path: '',
  dir_entries: [],
  sidebar_open: true,
  theme: 'system',
  model: '',
  drafts: {},
  collapsed_folders: {},
  recents_open: true,
  settings: {},
  model_index: [],
  folder_index: {},
  ixd: {
    zen: false,
    copy_on_select: 'off',
    copy_as_markdown: false,
    clear_selection: true,
    vim: false,
    scroll_height_jk: 0.5,
    scroll_height_du: 0.9,
    scroll_height_space: 1,
    scroll_behavior: 'instant',
  },
  menu: undefined,
  select: undefined,
  folder_config: undefined,
  prompt_settings_open: false,
  prompt_tools_open: false,
  search_open: false,
  search_mode: 'all',
  search_query: '',
  search_insert: false,
  search_focus: 0,
  settings_open: false,
  prompt_open: false,
  prompt_title: '',
  prompt_value: '',
  prompt_apply: undefined,
  model_picker_open: false,
  model_picker_query: '',
  editing_id: undefined,
  edit_draft: '',
  select_focus: -1,
}))

export function get_state() {
  return use_store.getState()
}

export function set_state(patch: Partial<web_state>) {
  use_store.setState(patch)
}

// --- broadcast handlers

function update_thread_info(payload: { thread_id: id; thread_info: thread_info }) {
  set_state({ thread_index: { ...get_state().thread_index, [payload.thread_id]: payload.thread_info } })
}

function update_thread(payload: { thread_id: id; thread: thread }) {
  if (get_state().thread_id != payload.thread_id) return
  set_state({ thread: payload.thread })
}

function update_tree(payload: { thread_id: id; tree: thread['tree'] }) {
  let { thread_id, thread } = get_state()
  if (thread_id != payload.thread_id || !thread) return
  set_state({ thread: { ...thread, tree: payload.tree } })
}

function update_message(payload: { thread_id: id; message_id: id; message?: message }) {
  let { thread_id, thread } = get_state()
  if (thread_id != payload.thread_id || !thread) return

  let messages = { ...thread.messages }

  if (payload.message) messages[payload.message_id] = payload.message
  else delete messages[payload.message_id]

  set_state({ thread: { ...thread, messages } })
}

function append_message(payload: { thread_id: id; message_id: id; delta: Record<string, string> }) {
  if (get_state().settings['appearance.stream_replies'] == false) return

  let { thread_id, thread } = get_state()
  if (thread_id != payload.thread_id || !thread) return

  let message = thread.messages[payload.message_id]
  if (!message) return

  let updated = { ...message } as Record<string, any>
  for (let [key, value] of Object.entries(payload.delta)) {
    updated[key] = (updated[key] ?? '') + value
  }

  set_state({ thread: { ...thread, messages: { ...thread.messages, [payload.message_id]: updated as message } } })
}

function set_thread_active(payload: { thread_id: id; is_active: boolean }) {
  if (get_state().thread_id != payload.thread_id) return
  set_state({ is_active: payload.is_active })
}

function update_settings(payload: { settings: Record<string, any> }) {
  let patch = settings_to_state(payload.settings)
  set_state({ settings: payload.settings, ...patch })
  if (patch.theme) apply_theme(patch.theme)
}

function update_model_index(payload: { model_index: model_index }) {
  set_state({ model_index: payload.model_index })
}

function update_folder_info(payload: { folder: string; folder_info: folder_info }) {
  set_state({ folder_index: { ...get_state().folder_index, [payload.folder]: payload.folder_info } })
}

function settings_to_state(settings: Record<string, any>): Partial<web_state> {
  let patch: Partial<web_state> = {}
  if (settings.theme) patch.theme = settings.theme
  if (settings.model != undefined) patch.model = settings.model
  if (settings.sidebar_open != undefined) patch.sidebar_open = settings.sidebar_open
  if (settings.collapsed_folders) patch.collapsed_folders = settings.collapsed_folders
  if (settings.recents_open != undefined) patch.recents_open = settings.recents_open
  if (settings.ixd) patch.ixd = { ...get_state().ixd, ...settings.ixd }
  return patch
}

function update_setting(key: string, value: any) {
  set_state({ settings: { ...get_state().settings, [key]: value } })
  perform('update_settings', { settings: { [key]: value } }).catch(() => {})
}

// --- routing

export function parse_route(pathname: string): web_route {
  let parts = pathname.split('/').filter(Boolean)

  if (parts[0] == 'files') {
    let path = parts.slice(1).map(decodeURIComponent).join('/')
    return { view: 'files', path: path || undefined }
  }

  if (parts[0] == 'c' && parts[1]) return { view: 'chat', thread_id: parts[1] }

  if (parts[0] == 'chats' || parts[0] == 'c') return { view: 'chats' }

  return { view: 'chat' }
}

export function route_path(route: web_route) {
  if (route.view == 'files') {
    if (!route.path) return '/files'
    return '/files/' + route.path.split('/').map(encodeURIComponent).join('/')
  }

  if (route.view == 'chats') return '/chats'

  return route.thread_id ? `/c/${route.thread_id}` : '/'
}

export function navigate(path: string) {
  if (location.pathname == path) return
  history.pushState({}, '', path)
  sync_route()
}

function sync_route() {
  let route = parse_route(location.pathname)
  set_state({ route })

  if (route.view == 'chat') {
    open_thread(route.thread_id)
  } else if (route.view == 'files') {
    set_state({ thread_id: undefined, thread: undefined, is_active: false })
    open_dir(route.path)
  } else {
    set_state({ thread_id: undefined, thread: undefined, is_active: false })
  }
}

// --- threads

let subscribed: id | undefined

export async function open_thread(thread_id?: id) {
  if (subscribed && subscribed != thread_id) {
    let previous = subscribed
    subscribed = undefined
    perform('unsubscribe', { thread_id: previous }).catch(() => {})
  }

  if (!thread_id) {
    set_state({ thread_id: undefined, thread: undefined, is_active: false })
    return
  }

  if (get_state().thread_id == thread_id && get_state().thread) return

  set_state({ thread_id, thread: undefined, is_loading: true })

  try {
    await perform('subscribe', { thread_id })
    subscribed = thread_id
    let thread = await perform('read_thread', { thread_id })
    if (get_state().thread_id != thread_id) return
    set_state({ thread, is_loading: false })
  } catch {
    set_state({ is_loading: false })
  }
}

export function draft_key(thread_id = get_state().thread_id) {
  return thread_id ?? 'new'
}

export function set_draft(value: string, thread_id = get_state().thread_id) {
  let key = draft_key(thread_id)
  set_state({ drafts: { ...get_state().drafts, [key]: value } })
  save_local()
}

export function insert_draft(text: string) {
  let key = draft_key()
  let current = get_state().drafts[key] ?? ''
  set_draft(current ? `${current} ${text}` : text)
}

export async function send(content: string) {
  content = content.trim()
  if (!content) return

  let { thread_id, model, is_active } = get_state()
  let previous_key = draft_key(thread_id)

  if (!thread_id) {
    let thread = empty_thread()
    thread.options = { model: model || undefined }
    let id = (await perform('create_thread', { thread, info: { title: title_from(content) } })) as id
    history.pushState({}, '', `/c/${id}`)
    set_state({ route: { view: 'chat', thread_id: id } })
    await open_thread(id)
    thread_id = id
  }

  let drafts = { ...get_state().drafts }
  delete drafts[previous_key]
  delete drafts[thread_id]
  set_state({ drafts })
  save_local()

  let timeout = 1000 * 60 * 60
  if (is_active) perform('queue_message', { thread_id, content }, timeout).catch(() => {})
  else perform('send_message', { thread_id, content }, timeout).catch(() => {})
}

export function edit(message_id: id, content: string) {
  let { thread_id, thread } = get_state()
  if (!thread_id || !thread) return

  let parent = find_parent(thread, message_id) ?? 0
  perform('edit_message', {
    thread_id,
    parent_message_id: parent,
    message: { type: 'message', role: 'user', content, created_at: Date.now() },
  }, 1000 * 60 * 60).catch(() => {})
}

export function retry(message_id: id) {
  let { thread_id, thread } = get_state()
  if (!thread_id || !thread) return

  let parent = find_parent(thread, message_id)
  if (parent == undefined) return

  perform('retry_reply', { thread_id, parent_message_id: parent }, 1000 * 60 * 60).catch(() => {})
}

export async function branch(message_id: id) {
  let { thread_id } = get_state()
  if (!thread_id) return

  let new_thread_id = (await perform('branch_thread', { thread_id, last_message_id: message_id })) as id
  if (new_thread_id) navigate(`/c/${new_thread_id}`)
}

export async function branch_and_send(parent_id: node, content: string) {
  let { thread_id } = get_state()
  if (!thread_id) return

  let new_thread_id = (await perform('branch_thread', { thread_id, last_message_id: parent_id })) as id
  if (!new_thread_id) return

  history.pushState({}, '', `/c/${new_thread_id}`)
  set_state({ route: { view: 'chat', thread_id: new_thread_id } })
  await open_thread(new_thread_id)
  await send(content)
}

export function focus_version(message_id: id) {
  let { thread_id } = get_state()
  if (!thread_id) return
  perform('focus_message', { thread_id, message_id }).catch(() => {})
}


export function abort() {
  let { thread_id } = get_state()
  if (!thread_id) return
  perform('abort_thread', { thread_id }).catch(() => {})
}

export function rename_thread(thread_id: id, title: string) {
  perform('rename_thread', { thread_id, title }).catch(() => {})
}

export function move_thread(thread_id: id, folder: string) {
  perform('move_thread', { thread_id, folder }).catch(() => {})
}

export function pin_thread(thread_id: id) {
  perform('pin_thread', { thread_id }).catch(() => {})
}

export function archive_thread(thread_id: id) {
  perform('archive_thread', { thread_id }).catch(() => {})
}

export function delete_thread(thread_id: id) {
  perform('delete_thread', { thread_id }).catch(() => {})
  if (get_state().thread_id == thread_id) navigate('/')
}

export function toggle_folder(folder: string) {
  let collapsed_folders = { ...get_state().collapsed_folders, [folder]: !get_state().collapsed_folders[folder] }
  set_state({ collapsed_folders })
  update_setting('collapsed_folders', collapsed_folders)
}

// --- files

export async function open_dir(path?: string) {
  try {
    let result = await perform('list_dir', { path })
    set_state({ dir_path: result.path, dir_entries: result.entries, file_path: undefined, file_content: undefined })
  } catch {
    set_state({ dir_entries: [] })
  }
}

export async function open_file(path?: string) {
  set_state({ file_path: path, file_content: undefined, file_headings: [] })
  if (!path) return

  try {
    let result = await perform('read_file', { path })
    if (get_state().file_path != path) return
    set_state({ file_content: result.content })
  } catch (error) {
    set_state({ file_content: `error: ${error}` })
  }
}

// --- ui

export function toggle_sidebar() {
  let sidebar_open = !get_state().sidebar_open
  set_state({ sidebar_open })
  update_setting('sidebar_open', sidebar_open)
}

export function set_theme(theme: web_state['theme']) {
  set_state({ theme })
  apply_theme(theme)
  update_setting('theme', theme)
}

export function apply_theme(theme: web_state['theme']) {
  let resolved = theme
  if (theme == 'system') resolved = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.setAttribute('theme', resolved)
}

export function set_model(model: string) {
  set_state({ model })
  update_setting('model', model)

  let { thread_id, thread } = get_state()
  if (thread_id && thread) {
    perform('update_thread', { thread_id, thread: { ...thread, options: { ...thread.options, model } } }).catch(() => {})
  }
}

export function set_thread_option(key: string, value: any) {
  let { thread_id, thread } = get_state()
  if (!thread_id || !thread) return

  let options = { ...thread.options, [key]: value }
  let updated = { ...thread, options }
  set_state({ thread: updated })
  perform('update_thread', { thread_id, thread: updated }).catch(() => {})
}

export function folders() {
  let result = new Set<string>()

  for (let info of Object.values(get_state().thread_index)) {
    if (info.folder) result.add(info.folder)
  }

  return [...result].sort()
}


export function open_settings() {
  set_state({ settings_open: true })
}

export function close_settings() {
  set_state({ settings_open: false })
}

export function open_search(mode: search_mode, query = '', insert = false) {
  set_state({ search_open: true, search_mode: mode, search_query: query, search_insert: insert })
}

export function close_search() {
  set_state({ search_open: false, search_query: '', search_insert: false })
}

export function open_prompt(title: string, value: string, apply: (value: string) => void) {
  set_state({ prompt_open: true, prompt_title: title, prompt_value: value, prompt_apply: apply })
}

export function close_prompt() {
  set_state({ prompt_open: false, prompt_apply: undefined })
}

// --- menus

export function open_menu(items: menu_item[], x: number, y: number) {
  set_state({ menu: { items, x, y } })
}

export function close_menu() {
  set_state({ menu: undefined })
}

// --- select and autocomplete

export function open_select(select: select_state) {
  set_state({ select, select_focus: -1 })
}

export function close_select() {
  set_state({ select: undefined, select_focus: -1 })
}

export function set_select_focus(focus: number) {
  set_state({ select_focus: focus })
}

export function open_model_picker() {
  set_state({ model_picker_open: true, model_picker_query: '' })
}

export function close_model_picker() {
  set_state({ model_picker_open: false })
}

export function set_model_picker_query(query: string) {
  set_state({ model_picker_query: query })
}

export function set_search_focus(focus: number) {
  set_state({ search_focus: focus })
}

export function set_file_headings(headings: { id: string; text: string; level: number }[]) {
  set_state({ file_headings: headings })
}

export function begin_edit(message_id: id, draft: string) {
  set_state({ editing_id: message_id, edit_draft: draft })
}

export function set_edit_draft(draft: string) {
  set_state({ edit_draft: draft })
}

export function end_edit() {
  set_state({ editing_id: undefined, edit_draft: '' })
}

export function toggle_recents() {
  let recents_open = !get_state().recents_open
  set_state({ recents_open })
  update_setting('recents_open', recents_open)
}

export function set_recents_open(recents_open: boolean) {
  set_state({ recents_open })
  update_setting('recents_open', recents_open)
}

// --- folder config

export function open_folder_config(name: string) {
  set_state({ folder_config: { name } })
}

export function close_folder_config() {
  set_state({ folder_config: undefined })
}

// --- settings

export function get_setting(key: string, fallback?: any) {
  return get_state().settings[key] ?? fallback
}

export function set_setting(key: string, value: any) {
  update_setting(key, value)
}

export function set_ixd(patch: Partial<ixd_settings>) {
  let ixd = { ...get_state().ixd, ...patch }
  set_state({ ixd })
  update_setting('ixd', ixd)
}

// --- folders

export function rename_folder(folder: string, name: string) {
  let prefix = folder ? `${folder}/` : ''

  for (let [thread_id, info] of Object.entries(get_state().thread_index)) {
    let current = info.folder ?? ''
    if (current != folder && !current.startsWith(prefix)) continue

    let updated = name + current.slice(folder.length)
    perform('update_thread_info', { thread_id, thread_info: { ...info, folder: updated } }).catch(() => {})
  }
}

// --- persist and init

export function title_from(content: string) {
  return content.trim().split('\n')[0].slice(0, 65)
}

function read_local() {
  try {
    let raw = localStorage.getItem(storage_key)
    if (!raw) return
    let data = JSON.parse(raw)
    set_state({
      sidebar_open: data.sidebar_open ?? true,
      theme: data.theme ?? 'system',
      model: data.model ?? '',
      collapsed_folders: data.collapsed_folders ?? {},
      recents_open: data.recents_open ?? true,
      drafts: data.drafts ?? {},
    })
  } catch {}
}

function save_local() {
  let { sidebar_open, theme, model, collapsed_folders, recents_open, drafts } = get_state()
  try {
    localStorage.setItem(
      storage_key,
      JSON.stringify({ sidebar_open, theme, model, collapsed_folders, recents_open, drafts }),
    )
  } catch {}
}


let started = false

export function init() {
  if (started) return
  started = true

  read_local()
  apply_theme(get_state().theme)
  init_ixd()

  connect({
    update_thread_info,
    update_thread,
    update_tree,
    update_message,
    append_message,
    set_thread_active,
    update_settings,
    update_model_index,
    update_folder_info,
  })

  perform('read_settings', {}, 30000)
    .then((settings) => {
      if (settings) update_settings({ settings })
    })
    .catch(() => {})

  perform('read_model_index', {}, 30000).catch(() => {})

  perform('read_folder_index', {}, 30000)
    .then((folder_index) => set_state({ folder_index: folder_index ?? {} }))
    .catch(() => {})

  perform('read_thread_index', {}, 30000)
    .then((thread_index) => set_state({ thread_index }))
    .catch(() => {})

  perform('list_files', {}, 60000)
    .then((result) => set_state({ files: result.files, file_root: result.root }))
    .catch(() => {})

  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => apply_theme(get_state().theme))

  window.addEventListener('popstate', sync_route)
  sync_route()
}
