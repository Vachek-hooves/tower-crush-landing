// Prerenders the built SPA into dist/index.html so crawlers and AI tools that
// don't execute JavaScript still see the full page content. The original
// script/link tags are preserved, so the app still hydrates and stays fully
// interactive for real visitors — this only changes what's in the initial
// HTML response.

import { preview } from 'vite'
import puppeteer from 'puppeteer'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'

const DIST_INDEX = path.resolve('dist/index.html')
const PORT = 4174

async function run() {
  const previewServer = await preview({
    configFile: path.resolve('vite.config.js'),
    preview: { port: PORT },
  })
  const url = previewServer.resolvedUrls.local[0]

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
  try {
    const page = await browser.newPage()
    // Keep Google Analytics from counting every build as a visit.
    await page.setRequestInterception(true)
    page.on('request', (request) => {
      if (/googletagmanager\.com|google-analytics\.com/.test(request.url())) request.abort()
      else request.continue()
    })
    // Not 'networkidle0': Firestore opens a long-lived Listen long-poll
    // connection on load that never settles, so the page would never be
    // considered network-idle. waitForSelector below is what actually
    // confirms the real content rendered.
    await page.goto(url, { waitUntil: 'load', timeout: 30000 })
    await page.waitForSelector('.hero__title', { timeout: 15000 })

    const html = await page.content()
    await writeFile(DIST_INDEX, html)
    console.log(`Prerendered content written to ${DIST_INDEX}`)
  } finally {
    await browser.close()
    await new Promise((resolve) => previewServer.httpServer.close(resolve))
  }
}

run().catch((error) => {
  console.error('Prerender failed:', error)
  process.exit(1)
})
