// Static prerender: injects server-rendered HTML into dist/index.html and writes sitemap/robots.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const env = (() => { try { return readFileSync('.env', 'utf8') } catch { return '' } })()
const SITE = (process.env.VITE_SITE_URL || env.match(/VITE_SITE_URL=(.+)/)?.[1] || '').trim().replace(/\/$/, '')
const { render } = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href)

const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('prerender: <!--app--> marker missing in dist/index.html')
writeFileSync('dist/index.html', html.replace('<!--app-->', render()))

const today = new Date().toISOString().slice(0, 10)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url></urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
console.log('prerendered', SITE)
