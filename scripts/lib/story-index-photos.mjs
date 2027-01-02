import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { imageDims } from '../image-dims.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const ADENA = '/content/photos/stories/figures/culture-adena__ai-v1-1280.jpg'

// Dec 8, 2026: these shared illustrations remain on their story pages but are intentionally
// omitted from the indicated indexes. Robbins keeps its bySlug entry.
const OMITTED = {
  'gaitskill-mounds-engraved-tablets': { index: true, bySlug: true, historyId: 'gaitskill-mound' },
  'robbins-mounds-boone-county': { historyId: 'robbins-mounds' },
}

export function omitIndexPhoto(slug, photo, target, historyId = null) {
  const rule = OMITTED[slug]
  if (!rule || photo?.image_url !== ADENA) return false
  if (target === 'byHistoryId') return Boolean(historyId) && rule.historyId === historyId
  return rule[target] === true
}

/** Index copy of a story photo; tall images show whole even when indexing runs without dedupe-portrait-photos. */
export function indexedStoryPhoto(photo) {
  if (!photo) return photo
  const url = photo.image_url
  if (!url || !url.startsWith('/content/')) return photo
  const d = imageDims(path.join(ROOT, 'public', url.split(/[?#]/)[0]))
  const ratio = d && d.width > 0 ? d.height / d.width : 0
  if (ratio >= 1.15 && !photo.fit) return { ...photo, fit: 'contain' }
  return photo
}

/** Keep the previous key order and append new entries in generation order. */
export function preserveIndexOrder(previous = {}, next = {}) {
  const out = {}
  for (const k of Object.keys(previous)) if (Object.hasOwn(next, k)) out[k] = next[k]
  for (const k of Object.keys(next)) if (!Object.hasOwn(out, k)) out[k] = next[k]
  return out
}
