import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './component/App'

let container = document.getElementById('root')

if (container) {
  createRoot(container).render(createElement(App))
}
