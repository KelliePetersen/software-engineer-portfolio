// Puts the page's HTML, rendered by src/entry-server.jsx, into dist/index.html, so the served page has its content
// before JavaScript runs. The browser then renders the app over it (src/main.jsx).
// UPDATED: every page in src/pages.js gets its own file (home in dist/index.html, contact in dist/contact.html, which Netlify serves at
// /contact), each with its own title, description and canonical URL.
// UPDATED: a noindex page (the 404 page, in dist/404.html) gets a robots noindex tag in place of its canonical URL.
import { readFile, rm, writeFile } from 'node:fs/promises'

const SITE = 'https://kelliepetersen.com'
const { render, PAGES } = await import('../dist-server/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const empty = '<div id="root"></div>'
if (!template.includes(empty))
  throw new Error(`prerender: ${empty} not found in dist/index.html`)

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html))
    throw new Error(`prerender: ${pattern} not found in dist/index.html`)
  return html.replace(pattern, replacement)
}

function withHead(html, { path, title, description, noindex }) {
  const url = `${SITE}${path}`
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  html = replaceOnce(
    html,
    /(<meta property="og:title" content=")[^"]*/,
    `$1${title}`
  )
  html = noindex
    ? replaceOnce(
        html,
        /<link rel="canonical"[^>]*>/,
        '<meta name="robots" content="noindex" />'
      )
    : replaceOnce(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`)
  html = replaceOnce(
    html,
    /(<meta property="og:url" content=")[^"]*/,
    `$1${url}`
  )
  if (description) {
    html = replaceOnce(
      html,
      /(<meta name="description" content=")[^"]*/,
      `$1${description}`
    )
    html = replaceOnce(
      html,
      /(<meta property="og:description" content=")[^"]*/,
      `$1${description}`
    )
  }
  return html
}

for (const [page, meta] of Object.entries(PAGES)) {
  const file = page === 'home' ? 'dist/index.html' : `dist${meta.path}.html`
  const html = withHead(template, meta).replace(
    empty,
    `<div id="root">${render(page)}</div>`
  )
  await writeFile(file, html)
  console.log(`prerender: wrote ${meta.path} into ${file}`)
}
await rm('dist-server', { recursive: true, force: true })
