// Puts the page's HTML, rendered by src/entry-server.jsx, into dist/index.html, so the served page has its content
// before JavaScript runs. The browser then renders the app over it (src/main.jsx).
import { readFile, rm, writeFile } from 'node:fs/promises'

const { render } = await import('../dist-server/entry-server.js')
const page = await readFile('dist/index.html', 'utf8')
const empty = '<div id="root"></div>'
if (!page.includes(empty)) throw new Error(`prerender: ${empty} not found in dist/index.html`)
await writeFile('dist/index.html', page.replace(empty, `<div id="root">${render()}</div>`))
await rm('dist-server', { recursive: true, force: true })
console.log('prerender: wrote the page into dist/index.html')
