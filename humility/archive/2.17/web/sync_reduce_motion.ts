export type reduce_motion = 'system' | 'on' | 'off'

export function sync_reduce_motion(reduce_motion: reduce_motion) {
  if (reduce_motion == 'on' || reduce_motion == 'off') {
    document.documentElement.setAttribute('reduce-motion', reduce_motion)
  } else if (reduce_motion == 'system') {
    let query = window.matchMedia('(prefers-reduced-motion: reduce)')

    function sync_system() {
      document.documentElement.setAttribute(
        'reduce-motion',
        query.matches ? 'on' : 'off',
      )
    }

    sync_system()
    query.addEventListener('change', sync_system)
  }
}
