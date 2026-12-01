import 'the-new-css-reset/css/reset.css'
import 'lib/web/reset.css'
import 'lib/web/global'

import { createRoot } from 'react-dom/client'

// import { app } from './app'
import app from './App'

createRoot(document.getElementById('root')).render(h(app))
