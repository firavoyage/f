import 'the-new-css-reset/css/reset.css'
import 'lib/web/reset.css'

import 'lib/web/global'

import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './component/App'

createRoot(document.getElementById('root')).render(createElement(App))
