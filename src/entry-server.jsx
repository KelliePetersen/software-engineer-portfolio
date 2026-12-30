// Renders the page to HTML at build time (see scripts/prerender.js), 
// so crawlers and link previews see its content without running JavaScript.
import { renderToString } from 'react-dom/server'
import App from './App'

export { PAGES } from './pages'
export const render = (page) => renderToString(<App initialPage={page} />)
