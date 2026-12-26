// keep focus in the app across navigation.

let target: string | undefined

export function remember_focus(href: string) {
  target = href
}

export function restore_focus() {
  if (!target) return

  let href = target
  target = undefined

  let link = document.querySelector<HTMLElement>(
    `a[href="${CSS.escape(href)}"]`,
  )

  if (link) {
    link.focus()
    return
  }

  document.querySelector<HTMLElement>('.main')?.focus()
}
