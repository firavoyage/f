import { useEffect, useState } from 'react'
import { connect, perform } from 'web/websocket'

let count = 0
let controls = {
  increase() {
    count += 1
  },
}

export function App() {
  let [, set_rerender] = useState(0)
  rerender = () => set_rerender((v) => v + 1)

  // useEffect(() => {
  //   connect({ log: () => console.log('hello world') })

  //   let timer = setInterval(async () => {
  //     console.log(await perform('ping'))
  //   }, 1000)

  //   return () => clearInterval(timer)
  // }, [])

  return count
}

let rerender
for (let [name, fn] of Object.entries(controls)) {
  controls[name] = () => {
    fn()
    rerender?.()
  }
}
