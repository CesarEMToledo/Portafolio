/**
 * Genera public/cv/CV-Cesar-Medina-Toledo.pdf a partir de la página /cv,
 * que a su vez se arma con los datos del portafolio (src/data).
 *
 * Uso:  npm run cv
 *   (hace `vite build`, abre /cv con Chrome o Edge en segundo plano y
 *    lo guarda como PDF tamaño carta).
 *
 * El QR apunta a `siteUrl` de src/data/profile.ts. Para probar con otra
 * dirección sin editar nada:  CV_URL=https://midominio.com npm run cv
 * Si Chrome/Edge no se encuentra solo, indica la ruta con CHROME_PATH.
 *
 * `npm run build` también lo corre con --optional: si el equipo no
 * tiene Chrome/Edge (por ejemplo en Vercel), se salta sin fallar.
 */
const OPTIONAL = process.argv.includes('--optional')
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { preview } from 'vite'
import puppeteer from 'puppeteer-core'

const OUT = resolve('public/cv/CV-Cesar-Medina-Toledo.pdf')

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  const pf = process.env.PROGRAMFILES || 'C:\\Program Files'
  const pf86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)'
  const local = process.env.LOCALAPPDATA || ''
  const candidates = [
    join(pf, 'Google\\Chrome\\Application\\chrome.exe'),
    join(pf86, 'Google\\Chrome\\Application\\chrome.exe'),
    local && join(local, 'Google\\Chrome\\Application\\chrome.exe'),
    join(pf86, 'Microsoft\\Edge\\Application\\msedge.exe'),
    join(pf, 'Microsoft\\Edge\\Application\\msedge.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)
  const found = candidates.find((p) => existsSync(p))
  if (!found) {
    if (OPTIONAL) {
      console.log('CV: no hay Chrome/Edge en este equipo, se deja el PDF que ya existe.')
      process.exit(0)
    }
    console.error('No encontré Chrome ni Edge. Indica la ruta con CHROME_PATH=...')
    process.exit(1)
  }
  return found
}

const browserPath = findBrowser()
const server = await preview({ preview: { port: 4399, strictPort: false, open: false } })
const base = server.resolvedUrls.local[0].replace(/\/$/, '')
const browser = await puppeteer.launch({ executablePath: browserPath, args: ['--no-sandbox'] })
try {
  const page = await browser.newPage()
  const qr = process.env.CV_URL ? `?qr=${encodeURIComponent(process.env.CV_URL)}` : ''
  await page.goto(`${base}/cv${qr}`, { waitUntil: 'networkidle0' })
  await page.waitForSelector('[data-cv-ready]')
  const qrUrl = await page.$eval('[data-qr-url]', (el) => el.getAttribute('data-qr-url'))
  mkdirSync(resolve('public/cv'), { recursive: true })
  await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: false })
  // La copia de dist/ es la que se publica si este script corre después de `vite build`.
  if (existsSync(resolve('dist'))) {
    mkdirSync(resolve('dist/cv'), { recursive: true })
    copyFileSync(OUT, resolve('dist/cv/CV-Cesar-Medina-Toledo.pdf'))
  }
  console.log(`CV generado: ${OUT}`)
  if (qrUrl) console.log(`QR apunta a: ${qrUrl}`)
  else console.warn('⚠️  CV sin QR: pon la dirección del portafolio en `siteUrl` (src/data/profile.ts).')
} finally {
  await browser.close()
  await new Promise((r) => server.httpServer.close(r))
}
