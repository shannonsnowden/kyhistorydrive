#!/usr/bin/env node
/**
 * Story pages must not put AI face or culture-figure art in social or structured data.
 * Fails when a dist/stories page has og:image, twitter:image, or a JSON-LD ImageObject
 * whose URL contains `__ai` or `/figures/`, or whose story photo metadata (credit, license,
 * attribution, title, alt, or ai: true) marks it as AI art even under a plain filename.
 * The visible hero may still use that file.
 *
 *   node scripts/check-no-ai-og.mjs --self-test
 *   node scripts/check-no-ai-og.mjs            # scan dist/stories
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const AI_ART = /__ai|\/figures\//

export function aiArtUrl(url) {
  return AI_ART.test(String(url || ''))
}

/** True when a story photo's own metadata marks it as AI art, whatever its filename. */
export function photoIsAi(photo) {
  if (!photo || typeof photo !== 'object') return false
  if (photo.ai === true) return true
  const meta = ['credit', 'license', 'attribution', 'title', 'alt', 'source_label']
    .map((k) => String(photo[k] ?? ''))
    .join(' | ')
  return /\bAI[ -](illustration|generated|image|art)\b|Original AI illustration/i.test(meta)
}

/** Basename stem of an image URL, ignoring directories, extension, and responsive size suffixes. */
function imageStem(url) {
  const clean = String(url || '').split(/[?#]/)[0]
  const base = clean.slice(clean.lastIndexOf('/') + 1)
  return base.replace(/\.[a-z0-9]+$/i, '').replace(/-(?:96|112|320|480|640|800|960|1120|1280|1600|1920)$/i, '')
}

/** Stems of every story photo whose metadata marks it as AI art. */
export function aiPhotoUrls(photos) {
  const stems = new Set()
  for (const photo of photos) {
    if (!photoIsAi(photo)) continue
    for (const k of ['image_url', 'webp', 'jpg']) if (photo[k]) stems.add(imageStem(photo[k]))
  }
  return stems
}

/** Story photos from public/content/stories/*.json and public/content/story-photos.json. */
export function loadStoryPhotos(base = root) {
  const photos = []
  const dir = path.join(base, 'public/content/stories')
  if (fs.existsSync(dir)) {
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith('.json')) continue
      try {
        const story = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'))
        if (story.photo) photos.push(story.photo)
      } catch {}
    }
  }
  const index = path.join(base, 'public/content/story-photos.json')
  if (fs.existsSync(index)) {
    try {
      const data = JSON.parse(fs.readFileSync(index, 'utf8'))
      for (const group of ['bySlug', 'byHistoryId']) {
        for (const entry of Object.values(data[group] || {})) if (entry?.photo) photos.push(entry.photo)
      }
    } catch {}
  }
  return photos
}

function metaContent(html, re) {
  const urls = []
  for (const match of html.matchAll(re)) urls.push(match[1])
  return urls
}

function walk(node, visit) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) walk(item, visit)
    return
  }
  visit(node)
  for (const value of Object.values(node)) walk(value, visit)
}

/** URLs from og:image, twitter:image, and JSON-LD ImageObject on one story page. */
export function socialImageUrls(html) {
  const urls = [
    ...metaContent(html, /<meta\s+property="og:image(?::secure_url)?"\s+content="([^"]*)"/g),
    ...metaContent(html, /<meta\s+name="twitter:image"\s+content="([^"]*)"/g),
  ]
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data
    try {
      data = JSON.parse(match[1])
    } catch {
      continue
    }
    walk(data, (node) => {
      const type = node['@type']
      const types = Array.isArray(type) ? type : [type]
      if (!types.includes('ImageObject')) return
      if (node.url) urls.push(String(node.url))
      if (node.contentUrl) urls.push(String(node.contentUrl))
    })
  }
  return urls
}

export function aiSocialHits(html, aiStems = new Set()) {
  return socialImageUrls(html).filter((url) => aiArtUrl(url) || aiStems.has(imageStem(url)))
}

function storyPages(dir) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const file = path.join(dir, entry.name, 'index.html')
    if (fs.existsSync(file)) out.push(file)
  }
  return out
}

function selfTest() {
  const logo = 'https://kyhistorydrive.com/brand/khd-logo-512.png'
  const ai = 'https://kyhistorydrive.com/content/photos/stories/figures/culture-adena__ai-v1-1280.jpg'
  const page = (social, body = '') => `<!doctype html>
<meta property="og:image" content="${social}" />
<meta property="og:image:secure_url" content="${social}" />
<meta name="twitter:image" content="${social}" />
<script type="application/ld+json">{"@type":"ImageObject","url":"${social}"}</script>
<img src="${ai}" alt="AI illustration: Adena people near a conical burial mound">
${body}`
  const problems = []
  if (aiSocialHits(page(ai)).length === 0) problems.push('self-test: __ai og/ImageObject was allowed')
  if (aiSocialHits(page(logo)).length !== 0) problems.push('self-test: visible __ai hero was flagged')
  const figures = page(logo).replace(logo, 'https://kyhistorydrive.com/content/photos/stories/figures/scene.jpg')
  if (aiSocialHits(figures).length === 0) problems.push('self-test: /figures/ og was allowed')
  const twitterOnly = `<meta name="twitter:image" content="${ai}" />`
  if (aiSocialHits(twitterOnly).length === 0) problems.push('self-test: twitter:image __ai was allowed')
  const omitted = `<meta property="og:image" content="${logo}" /><meta name="twitter:image" content="${logo}" /><img src="${ai}">`
  if (aiSocialHits(omitted).length !== 0) problems.push('self-test: logo fallback with no ImageObject was flagged')
  // SEO #466: an AI story photo saved under a plain filename (no __ai, not in /figures/) is still AI art.
  // Its story photo metadata (credit, license, attribution, title, alt, or ai: true) says so.
  const plainAi = 'https://kyhistorydrive.com/content/photos/stories/plain-name-ai-scene.jpg'
  const aiMeta = { image_url: '/content/photos/stories/plain-name-ai-scene.jpg', credit: 'AI illustration · Kentucky History Drive; no known likeness exists', license: 'Original AI illustration' }
  if (!photoIsAi(aiMeta)) problems.push('self-test: photo with AI credit/license metadata was not recognised as AI')
  if (!photoIsAi({ image_url: '/x.jpg', ai: true })) problems.push('self-test: photo with ai: true was not recognised as AI')
  if (photoIsAi({ image_url: '/content/photos/stories/elkton.jpg', credit: 'Nyttend', license: 'Public domain' })) problems.push('self-test: public-domain photo was treated as AI')
  const aiUrls = aiPhotoUrls([aiMeta, { image_url: '/content/photos/stories/elkton.jpg', credit: 'Nyttend' }])
  if (aiSocialHits(page(plainAi), aiUrls).length === 0) problems.push('self-test: plain-filename AI story photo in og/ImageObject was allowed')
  const variant = page(logo).replace(logo, 'https://kyhistorydrive.com/content/photos/opt/stories/plain-name-ai-scene-1280.webp')
  if (aiSocialHits(variant, aiUrls).length === 0) problems.push('self-test: responsive variant of a plain-filename AI story photo was allowed')
  if (aiSocialHits(page(logo), aiUrls).length !== 0) problems.push('self-test: logo fallback was flagged by metadata check')
  if (aiSocialHits(page('https://kyhistorydrive.com/content/photos/stories/elkton.jpg'), aiUrls).length !== 0) problems.push('self-test: non-AI story photo was flagged by metadata check')
  if (problems.length) {
    for (const p of problems) console.error(p)
    process.exit(1)
  }
  console.log('check-no-ai-og: self-test ok')
}

function scanDist() {
  const dir = path.join(root, 'dist/stories')
  const files = storyPages(dir)
  if (!files.length) {
    console.error('check-no-ai-og: dist/stories has no story pages')
    process.exit(1)
  }
  const aiStems = aiPhotoUrls(loadStoryPhotos())
  const hits = []
  for (const file of files) {
    const bad = aiSocialHits(fs.readFileSync(file, 'utf8'), aiStems)
    if (bad.length) hits.push(`${path.relative(root, file)}: ${[...new Set(bad)].join(', ')}`)
  }
  if (hits.length) {
    console.error(`check-no-ai-og: ${hits.length} story page(s) put AI art in og:image, twitter:image, or ImageObject:`)
    for (const hit of hits) console.error(`  ${hit}`)
    process.exit(1)
  }
  console.log(`check-no-ai-og: ${files.length} story pages`)
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirect) {
  if (process.argv.includes('--self-test')) selfTest()
  scanDist()
}
