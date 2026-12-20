import { renderToString } from 'react-dom/server'
import App from './App.jsx'
export { structuredData } from './seo.js'
export { legalPages } from './pages/legal.js'

export function render(path = '/') {
  return renderToString(<App path={path} />)
}
