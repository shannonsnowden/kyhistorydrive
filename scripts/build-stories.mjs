#!/usr/bin/env node
/** Rebuild public/content/stories.json index from public/content/stories/*.json */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { omitIndexPhoto, indexedStoryPhoto } from './lib/story-index-photos.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIR = path.join(ROOT, 'public/content/stories')
const OUT = path.join(ROOT, 'public/content/stories.json')

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && f !== 'index.json')
const stories = []
for (const f of files) {
  const raw = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'))
  stories.push({
    slug: raw.slug,
    title: raw.title,
    ...(raw.seoTitle ? { seoTitle: raw.seoTitle } : {}),
    publishedDate: raw.publishedDate,
    summary: raw.summary,
    proseChars: String(raw.bodyMarkdown || '').length,
    yearStart: raw.yearStart,
    yearEnd: raw.yearEnd,
    era: raw.era,
    tags: raw.tags || [],
    source: raw.source,
    briefDate: raw.briefDate,
    // Optional card-header county override ("" = show no county label, e.g. out-of-state or unpinned stories).
    ...(typeof raw.county === 'string' ? { county: raw.county } : {}),
    ...(raw.photo?.image_url && !omitIndexPhoto(raw.slug, raw.photo, 'index') ? { photo: indexedStoryPhoto(raw.photo) } : {}),
    // Web-only territory pointer (tribal territory test). Small; polygons live in public/data/web/territories/.
    ...(raw.territory?.ref ? { territory: raw.territory } : {}),
  })
}

stories.sort((a, b) => {
  const ya = a.yearStart ?? 9999
  const yb = b.yearStart ?? 9999
  if (ya !== yb) return ya - yb
  return String(a.title).localeCompare(String(b.title))
})

const eras = [...new Set(stories.map((s) => s.era))].sort()
const dates = stories.map((s) => s.briefDate).filter(Boolean).sort()

const index = {
  generatedAt: new Date().toISOString(),
  count: stories.length,
  briefDateRange: dates.length ? { start: dates[0], end: dates[dates.length - 1] } : null,
  eras,
  stories,
}

fs.writeFileSync(OUT, JSON.stringify(index, null, 2) + '\n')
console.log(`Wrote ${OUT} (${stories.length} stories)`)
