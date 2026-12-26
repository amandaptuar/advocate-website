import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { practiceAreas } from '../src/data/practiceData.js'
import { practiceSEO } from '../src/data/seoMetadata.js'

const ROOT = path.resolve(import.meta.dirname, '..')

test('Every practice area has matching SEO metadata and sitemap entry', () => {
  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8')
  for (const area of practiceAreas) {
    assert.ok(practiceSEO[area.id], `Missing SEO metadata for ${area.id}`)
    assert.ok(sitemap.includes(`/practice/${area.id}`), `Missing sitemap URL for ${area.id}`)
  }
})

test('All referenced public image paths exist on disk', () => {
  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.jsx'), 'utf8')
  const dataSrc = fs.readFileSync(path.join(ROOT, 'src/data/practiceData.js'), 'utf8')
  const combined = `${appSrc}\n${dataSrc}`
  const refs = new Set([...combined.matchAll(/["'](\/[a-zA-Z0-9_.-]+\.(?:png|jpg|jpeg|svg|webp))["']/g)].map((m) => m[1]))

  assert.ok(refs.size > 0)
  for (const rel of refs) {
    const full = path.join(ROOT, 'public', rel.slice(1))
    assert.ok(fs.existsSync(full), `Missing public asset: ${rel}`)
  }
})

test('Production bundle does not contain exposed GEMINI_API_KEY or VITE_GEMINI_API_KEY', () => {
  const distAssetsDir = path.join(ROOT, 'dist/assets')
  const files = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'))
  assert.ok(files.length > 0, 'Expected built JS assets in dist/assets')

  const envPath = path.join(ROOT, '.env')
  const secret = fs.existsSync(envPath)
    ? fs.readFileSync(envPath, 'utf8').match(/^GEMINI_API_KEY=(.+)$/m)?.[1]?.trim()
    : null

  for (const file of files) {
    const js = fs.readFileSync(path.join(distAssetsDir, file), 'utf8')
    assert.equal(js.includes('AQ.Ab8RN6'), false, `Secret prefix leaked in ${file}`)
    if (secret && secret.length > 10) {
      assert.equal(js.includes(secret), false, `API key leaked in ${file}`)
    }
  }
})
