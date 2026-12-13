import 'the-new-css-reset/css/reset.css'
import 'web/design/reset.css'
import 'web/design/utilitarian.css'
import 'web/design/app.css'

import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './component/App'

let container = document.getElementById('root')

if (container) {
  createRoot(container).render(createElement(App))
}
