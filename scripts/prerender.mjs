import fs from 'node:fs'
import path from 'node:path'
import { render, routes } from '../dist-ssr/entry-server.js'

const SITE_URL = 'https://vipsfibra.com.br'
const clientDir = path.resolve('dist')
const template = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf-8')

function writePage(outDir, html, title, description, canonicalPath) {
  const page = template
    // Replacer functions keep `$&`, `$'` etc. in page text from being read as replacement patterns.
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?"\s*\/>/, () => `<meta name="description" content="${description}" />`)
    .replace('<!--app-head-->', () => `<link rel="canonical" href="${SITE_URL}${canonicalPath}" />`)
    .replace('<!--app-html-->', () => html)

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), page)
}

for (const route of routes) {
  const { html } = render(route.path)
  const outDir = route.path === '/' ? clientDir : path.join(clientDir, route.path)
  // Apache serves each route from its directory and redirects /rota to /rota/, so canonical URLs end in a slash.
  const canonicalPath = route.path === '/' ? '/' : `${route.path}/`
  writePage(outDir, html, route.title, route.description, canonicalPath)
}

const { html: notFoundHtml } = render('/pagina-inexistente-404')
writePage(
  path.join(clientDir, '404'),
  notFoundHtml,
  "Página não encontrada — Vip's Fibra",
  'A página que você procura não existe ou foi movida.',
  '/404'
)

const urlEntries = routes
  .map((r) => `  <url><loc>${SITE_URL}${r.path === '/' ? '/' : `${r.path}/`}</loc></url>`)
  .join('\n')
fs.writeFileSync(
  path.join(clientDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
)

fs.writeFileSync(
  path.join(clientDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`
)

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })

console.log(`Prerendered ${routes.length} routes + 404 page.`)
