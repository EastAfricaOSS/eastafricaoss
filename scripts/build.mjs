import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { generatePerformanceAssets } from './generate-assets.mjs'

const projectRoot = resolve(import.meta.dirname, '..')
const serverOutput = resolve(projectRoot, '.prerender-server')
const siteUrl = 'https://www.eastafricaoss.tech'
const routePaths = ['/', '/about', '/projects', '/community', '/events']

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')
}

async function writeSitemap() {
  const urls = routePaths.map((path) => `  <url><loc>${escapeXml(`${siteUrl}${path === '/' ? '/' : path}`)}</loc></url>`)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  await writeFile(resolve(projectRoot, 'dist/sitemap.xml'), sitemap)
}

async function prerender() {
  await rm(serverOutput, { recursive: true, force: true })
  await build({
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: '.prerender-server',
      emptyOutDir: true
    }
  })

  try {
    const serverEntry = await import(pathToFileURL(resolve(serverOutput, 'entry-server.js')).href)
    const template = await readFile(resolve(projectRoot, 'dist/index.html'), 'utf8')

    for (const path of routePaths) {
      const { app, head } = serverEntry.render(path)
      const html = template
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace('<!-- SEO_HEAD -->', head)
        .replace('<div id="root"></div>', `<div id="root">${app}</div>`)
      const outputPath = path === '/'
        ? resolve(projectRoot, 'dist/index.html')
        : resolve(projectRoot, 'dist', `${path.slice(1)}.html`)

      await mkdir(resolve(outputPath, '..'), { recursive: true })
      await writeFile(outputPath, html)
    }
  } finally {
    await rm(serverOutput, { recursive: true, force: true })
  }
}

await generatePerformanceAssets()
await build()
await prerender()
await writeSitemap()
