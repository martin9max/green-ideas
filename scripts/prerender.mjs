// Posle build-a: renderuje React aplikaciju u statički HTML (da Google odmah vidi
// sav tekst, bez čekanja JavaScripta) i ubacuje strukturirane podatke.
// Pored početne pravi i pravne stranice (/politika-privatnosti, /uslovi-koriscenja).
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const server = resolve(root, 'dist-ssr/entry-server.js')
const { render, structuredData, legalPages } = await import(pathToFileURL(server).href)

const SITE = 'https://www.greenideas.solutions'
const file = resolve(root, 'dist/index.html')
const template = readFileSync(file, 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// početna
const home = template.replace('<!--app-html-->', render('/')).replace('<!--structured-data-->', structuredData())
writeFileSync(file, home)
console.log('Prerender OK: /', home.length, 'bytes')

// pravne stranice: sopstveni naslov, opis i canonical
for (const [path, page] of Object.entries(legalPages)) {
  const url = SITE + path
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(page.description)}`)
    .replace(/<meta name="keywords"[^>]*>\s*/, '')
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*/g, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(page.title)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(page.title)}`)
    .replace(/<link rel="preload" as="image"[^>]*>\s*/, '')
    .replace('<!--structured-data-->', '')
    .replace('<!--app-html-->', render(path))
  mkdirSync(resolve(root, 'dist' + path), { recursive: true })
  writeFileSync(resolve(root, 'dist' + path, 'index.html'), html)
  console.log('Prerender OK:', path, html.length, 'bytes')
}

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
