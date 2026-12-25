import { useEffect, useState } from 'react'
import { connect, perform } from 'web/websocket'

let count = 0
let controls = {
  increase() {
    count += 1
  },
}

let broadcasts = {
  log() {
    console.log('hello world')
  },
}

controls = auto_rerender(controls)
broadcasts = auto_rerender(broadcasts)

export function App() {
  let [, set_rerender] = useState(0)
  globalThis.rerender = () => set_rerender((v) => v + 1)

  useEffect(() => {
    connect(broadcasts)

    let timer = setInterval(async () => {
      console.log(await perform('ping'))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <button onClick={controls.increase}>increase</button>
      <p>{count}</p>
    </>
  )
}

export function auto_rerender(controls: any) {
  return new Proxy(controls, {
    get(target, name) {
      let control = target[name]
      if (typeof control != 'function') return control
      return (...args) => {
        let result = control(...args)
        if (result instanceof Promise) {
          result.then(
            () => globalThis.rerender?.(),
            () => globalThis.rerender?.(),
          )
        }
        globalThis.rerender?.()
        return result
      }
    },
  })
}
