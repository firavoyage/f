export function auto_rerender(controls: any) {
  return new Proxy(controls, {
    get(target, name) {
      let control = target[name]
      if (typeof control != 'function') return control
      return (...args) => {
        let result = control(...args)
        globalThis.rerender?.()
        if (result instanceof Promise) {
          result.then(
            () => globalThis.rerender?.(),
            () => globalThis.rerender?.(),
          )
        }
        return result
      }
    },
  })
}
