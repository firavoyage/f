export function convert_thread_index_to_files(thread_index: thread_index | nil, set_thread_id: fn) {
  return map(thread_index ?? {}, ([id, { title, folder = '', is_hidden }]) => {
    if (!is_hidden) {
      return {
        label: title,
        info: folder,
        fn() {
          set_thread_id(id)
        },
      }
    }
  })
}
