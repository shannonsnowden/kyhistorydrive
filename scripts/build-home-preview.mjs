#!/usr/bin/env node
/**
 * Build public/content/home-preview.json from the latest KY History morning brief.
 *
 * Pipeline (KY History / CoS):
 *   1. Ingest the daily email as public/content/raw-briefs/YYYY-MM-DD.md
 *   2. npm run parse-briefs  →  public/content/stories/<slug>.json + stories.json
 *   3. This script (npm run build-home-preview, also part of npm run build)
 *      picks stories for the newest briefDate, in morning-email order,
 *      attaches attributed photos (Wikipedia / Wikimedia Commons / historic-photos.json),
 *      and writes the magazine homepage pack.
 *
 * The magazine homepage at `/` reads this pack, then re-checks stories.json
 * in the browser so a newer brief still surfaces if this step was skipped.
 * Presentation is evergreen (no this-morning / calendar-date kickers).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { HomepageStructure } from '../src/homepage-structure.js'
import { storyBlocksAutoPhoto } from '../src/no-auto-story-photos.js'
import { storySubject, hasSafePortrait, portraitCreditText, portraitAlt } from '../src/related-people.js'
import { parseBriefOrder } from './lib/brief-order.mjs'
import { omitIndexPhoto, indexedStoryPhoto, preserveIndexOrder } from './lib/story-index-photos.mjs'
import { MD_LINK_RE } from '../src/markdown-links.js'

const HERO_DECK_OVERRIDES_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'hero-deck-overrides.json')
const heroDeckDoc = fs.existsSync(HERO_DECK_OVERRIDES_FILE)
  ? JSON.parse(fs.readFileSync(HERO_DECK_OVERRIDES_FILE, 'utf8'))
  : {}
const heroDeckOverrides = heroDeckDoc.overrides || {}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const UA = 'kyhistorydrive-home-preview/1.0 (https://github.com/shannonsnowden/kyhistorydrive)'

function slugify(s) {
  return String(s)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['\u2019]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))
}

function cleanUrl(url) {
  try {
    const u = new URL(url)
    u.search = ''
    return u.toString()
  } catch {
    return url
  }
}

function isPhotoUrl(url) {
  const u = String(url || '').toLowerCase()
  if (!u) return false
  if (/\.svg(\?|$)/i.test(u)) return false
  // Same-origin curated story heroes — skip Wikipedia schematic-map heuristics.
  if (u.startsWith('/content/photos/stories/')) return true
  // Wikipedia often leads with schematic maps / locator diagrams — not card photos.
  if (
    /silhouette|locator[_\s-]?map|coat_of_arms|flag_of|sanborn|enumeration_district|landsat|schematic|diagram|_map_hroe|sites_on_.*map|lower_ohio_map|highlighted_\d+/i.test(
      u,
    )
  ) {
    return false
  }
  if (/\/[^/?#]*\bmap\b[^/?#]*\.(jpe?g|png|gif|webp)/i.test(u)) return false
  return true
}

function isLocalPhoto(photo) {
  return String(photo?.image_url || '').startsWith('/content/photos/')
}

function extractWikipediaUrl(markdown) {
  const m = String(markdown || '').match(/https?:\/\/en\.wikipedia\.org\/wiki\/[^\s)\]">]+/i)
  return m ? m[0].replace(/[.,;:]+$/g, '') : null
}

function wikiTitleFromUrl(url) {
  try {
    const u = new URL(url)
    const title = decodeURIComponent(u.pathname.replace(/^\/wiki\//, '')).replace(/_/g, ' ')
    return title || null
  } catch {
    return null
  }
}

function firstSentence(text) {
  const t = String(text || '')
    .replace(/^[ \t]*source:[ \t]*.+$/gim, '')
    .replace(MD_LINK_RE, '$1')
    .replace(/\s+/g, ' ')
    .trim()
  if (!t) return ''
  // Only split where a new sentence starts (capital/quote); keeps "A.D. 1200" and "O.F.C. (Old…)" intact.
  const parts = t.split(/(?<=[.!?])\s+(?=[A-Z"'\u201C\u2018])/)
  let out = ''
  for (const p of parts) {
    out = out ? `${out} ${p}` : p
    if (
      out.length >= 40 &&
      /[.!?]$/.test(out) &&
      !/\b(Jr|Sr|Dr|Capt|Col|Gen|Maj|Lt|Rev|Gov|Mr|Mrs|Ms|St|Ave|Mt|Ft|No|Co)\.$/.test(out) &&
      // Don't stop on a middle/first initial ("Return J. Meigs", "John C. Breckinridge").
      !/(?:^|[\s(])[A-Z]\.$/.test(out)
    ) {
      break
    }
  }
  return out
}

function commonsQueries(title, extra) {
  const cleaned = String(title || '')
    .replace(/\b(capt\.|col\.|gen\.|dr\.|maj\.|lt\.)\s*/gi, '')
    .replace(/[()0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return [...new Set([extra, cleaned, `${cleaned} Kentucky`, title].filter(Boolean))]
}

function formatDisplayDate(iso) {
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function briefOrder(briefDate) {
  const file = path.join(ROOT, 'public/content/raw-briefs', `${briefDate}.md`)
  if (!fs.existsSync(file)) return []
  return parseBriefOrder(fs.readFileSync(file, 'utf8'))
}

async function wikiJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': UA },
  })
  if (!res.ok) return null
  return res.json()
}

async function fetchWikipediaPhoto(titleOrUrl) {
  if (!titleOrUrl) return null
  let title = titleOrUrl
  if (/^https?:\/\//i.test(titleOrUrl)) title = wikiTitleFromUrl(titleOrUrl) || titleOrUrl
  title = String(title).trim()
  if (!title) return null
  const candidates = [title]
  if (!/,?\s*kentucky$/i.test(title) && !/state park|national/i.test(title)) {
    candidates.push(`${title}, Kentucky`)
  }
  for (const cand of candidates) {
    const api = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cand.replace(/ /g, '_'))}`
    const data = await wikiJson(api)
    if (!data) continue
    const src = data.originalimage?.source || data.thumbnail?.source
    if (!src || !isPhotoUrl(src)) continue
    return {
      image_url: cleanUrl(src),
      title: data.title || cand,
      source_url: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(cand.replace(/ /g, '_'))}`,
      source_label: 'Wikipedia',
      attribution: 'Wikipedia',
    }
  }
  return null
}

async function fetchCommonsPhoto(query) {
  if (!query) return null
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: query,
    gsrlimit: '8',
    prop: 'imageinfo',
    iiprop: 'url|mime|size',
    iiurlwidth: '1600',
    format: 'json',
    origin: '*',
  })
  const data = await wikiJson(`https://commons.wikimedia.org/w/api.php?${params}`)
  const pages = Object.values(data?.query?.pages || {})
  const toks = String(query)
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3 && !/^(kentucky|historic|history|photo)$/.test(w))
  let best = null
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    if (!info) continue
    if (!/^image\/(jpeg|jpg|png|webp)/i.test(info.mime || '')) continue
    const img = info.thumburl || info.url
    if (!img || !isPhotoUrl(img)) continue
    const hay = String(page.title || '').toLowerCase()
    const hits = toks.filter((t) => hay.includes(t)).length
    const score = hits * 10 + (info.width || 0) / 1000
    if (!best || score > best.score) {
      best = {
        score,
        image_url: cleanUrl(img),
        title: String(page.title || '').replace(/^File:/, ''),
        source_url: info.descriptionurl,
        source_label: 'Wikimedia Commons',
        attribution: 'Wikimedia Commons',
      }
    }
  }
  return best && best.score >= 10 ? best : null
}

function publicPhoto(photo) {
  if (!photo) return null
  const { score, hits, ...rest } = photo
  return rest
}

function loadCuratedPhotos(rel = 'scripts/story-photo-curated.json') {
  const file = path.join(ROOT, rel)
  if (!fs.existsSync(file)) return {}
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  const out = {}
  for (const [slug, row] of Object.entries(raw)) {
    if (slug.startsWith('_') || !row || typeof row !== 'object') continue
    out[slug] = row
  }
  return out
}

function curatedFileBase(id, row) {
  const base = String(row?.fileBase || id || '')
    .replace(/[/\\?&#]/g, '')
    .trim()
  return base || id
}

export function curatedPublicPhoto(id, row, publicDir = '/content/photos/stories') {
  const ext = row.ext || 'jpg'
  const base = curatedFileBase(id, row)
  const photo = {
    image_url: `${publicDir}/${base}.${ext}`,
    title: row.title,
    source_url: row.source_url,
    source_label: row.source_label || 'Wikimedia Commons',
    attribution: row.attribution,
    year: row.year || null,
  }
  // CC BY-SA credits must survive the build (Muir storage jar, Herb Roe).
  for (const k of ['credit', 'license', 'license_url', 'artwork']) {
    if (row[k]) photo[k] = row[k]
  }
  if (row.cardThumb === false) photo.cardThumb = false
  return photo
}

function vendorCandidateUrls(row) {
  const urls = []
  if (row.thumb_url) urls.push(row.thumb_url)
  if (row.commonsFile) {
    urls.push(
      `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(row.commonsFile)}?width=1280`,
    )
  }
  return [...new Set(urls)]
}

async function downloadVendorBytes(urls) {
  let lastErr = null
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'image/*', 'User-Agent': UA },
        redirect: 'follow',
      })
      if (!res.ok) {
        lastErr = new Error(`HTTP ${res.status} for ${url}`)
        continue
      }
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 1000) {
        lastErr = new Error(`tiny download (${buf.length}b) for ${url}`)
        continue
      }
      return buf
    } catch (err) {
      lastErr = err
    }
  }
  throw lastErr || new Error('no vendor URLs')
}

async function vendorCuratedPhoto(
  id,
  row,
  { destDir = 'public/content/photos/stories', publicDir = '/content/photos/stories' } = {},
) {
  const ext = row.ext || 'jpg'
  const base = curatedFileBase(id, row)
  const rel = path.join(destDir, `${base}.${ext}`)
  const abs = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(abs), { recursive: true })
  const photo = curatedPublicPhoto(id, row, publicDir)
  // Drop a stale slug-named file when fileBase remaps the basename.
  if (base !== id) {
    const stale = path.join(ROOT, destDir, `${id}.${ext}`)
    if (stale !== abs && fs.existsSync(stale) && !fs.existsSync(abs)) {
      try {
        fs.renameSync(stale, abs)
      } catch {
        /* fall through to download */
      }
    } else if (stale !== abs && fs.existsSync(stale) && fs.existsSync(abs)) {
      try {
        fs.unlinkSync(stale)
      } catch {
        /* ignore */
      }
    }
  }
  const exists = fs.existsSync(abs) && fs.statSync(abs).size > 1000
  if (exists) return photo
  const urls = vendorCandidateUrls(row)
  if (!urls.length) return photo
  try {
    const buf = await downloadVendorBytes(urls)
    fs.writeFileSync(abs, buf)
  } catch (err) {
    console.warn(`vendor ${id}: ${err.message} — using remote thumb`)
    return { ...photo, image_url: cleanUrl(row.thumb_url || photo.image_url) }
  }
  return photo
}

function matchHistoricPhoto(story, historicPhotos) {
  const tokens = String(story.title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 5 && !/^(kentucky|county|captain|colonel)$/.test(w))
  if (!tokens.length) return null
  let best = null
  for (const ph of historicPhotos) {
    if (!ph.image_url) continue
    const hay = [ph.title, ...(ph.related_place_names || [])].join(' ').toLowerCase()
    const hits = tokens.filter((t) => hay.includes(t)).length
    if (hits < tokens.length) continue
    if (!best || hits > best.hits) {
      best = {
        hits,
        image_url: ph.image_url,
        title: ph.title,
        source_url: ph.source_url,
        source_label: ph.collection || ph.source || 'Historic photo',
        attribution: [ph.source || ph.collection, ph.year].filter(Boolean).join(' · '),
        year: ph.year || null,
      }
    }
  }
  return best
}

async function resolvePhoto({
  slug,
  title,
  bodyMarkdown,
  wiki,
  commons,
  historicPhotos,
  existing,
  curated,
}) {
  if (curated?.thumb_url || curated?.ext) {
    return vendorCuratedPhoto(slug, curated)
  }
  if (storyBlocksAutoPhoto(slug)) {
    return isLocalPhoto(existing) ? existing : null
  }
  if (isLocalPhoto(existing) || (existing?.image_url && isPhotoUrl(existing.image_url))) {
    return existing
  }
  const wikiUrl = extractWikipediaUrl(bodyMarkdown)
  const tries = [
    () => fetchWikipediaPhoto(wikiUrl),
    () => fetchWikipediaPhoto(wiki),
    ...commonsQueries(title, commons).map((q) => () => fetchCommonsPhoto(q)),
    () => Promise.resolve(matchHistoricPhoto({ title }, historicPhotos || [])),
  ]
  for (const fn of tries) {
    try {
      const photo = await fn()
      if (photo?.image_url && isPhotoUrl(photo.image_url)) return photo
    } catch {
      /* try next */
    }
  }
  return null
}

/**
 * Person stories lead with the subject portrait (same storySubject rule as the story page).
 * Credit text is the portrait credit already on the person. The story-file photo is left
 * alone, so a title page or topic image stays on the story and the pin card.
 */
function subjectPortraitPhoto(slug) {
  const people = readJson('public/data/people.json')
  const related = readJson('public/data/web/related-people.json')
  const story = loadStory(slug)
  if (!story || !Array.isArray(people?.people)) return null
  const { person } = storySubject(related, people.people, story, people.storySubjects)
  if (!person || !hasSafePortrait(person)) return null
  const credit = portraitCreditText(person)
  return {
    image_url: person.image.jpg,
    webp: person.image.webp,
    title: portraitAlt(person),
    credit,
    license: person.license || undefined,
  }
}

function loadStory(slug) {
  const file = path.join(ROOT, 'public/content/stories', `${slug}.json`)
  if (!fs.existsSync(file)) return null
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

function writeStoryPhoto(slug, photo) {
  const next = publicPhoto(photo)
  if (!next?.image_url) return false
  if (storyBlocksAutoPhoto(slug) && !isLocalPhoto(next)) return false
  const file = path.join(ROOT, 'public/content/stories', `${slug}.json`)
  if (!fs.existsSync(file)) return false
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (JSON.stringify(raw.photo || null) === JSON.stringify(next)) return false
  raw.photo = next
  fs.writeFileSync(file, `${JSON.stringify(raw, null, 2)}\n`)
  return true
}

function writeStoryPhotoIndex(locations) {
  const dir = path.join(ROOT, 'public/content/stories')
  let bySlug = {}
  let byHistoryId = {}
  if (!fs.existsSync(dir)) return
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.json')) continue
    const raw = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'))
    if (!raw.photo?.image_url || !raw.slug) continue
    const loc = locations?.locations?.[raw.slug] || {}
    const row = {
      slug: raw.slug,
      historyId: loc.historyId || null,
      photo: indexedStoryPhoto(raw.photo),
    }
    if (!omitIndexPhoto(raw.slug, raw.photo, 'bySlug')) bySlug[raw.slug] = row
    if (loc.historyId && !omitIndexPhoto(raw.slug, raw.photo, 'byHistoryId', loc.historyId)) byHistoryId[loc.historyId] = row
  }
  const out = path.join(ROOT, 'public/content/story-photos.json')
  const previous = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {}
  bySlug = preserveIndexOrder(previous.bySlug || {}, bySlug)
  byHistoryId = preserveIndexOrder(previous.byHistoryId || {}, byHistoryId)
  const unchanged = previous.generatedAt &&
    JSON.stringify(previous.bySlug) === JSON.stringify(bySlug) &&
    JSON.stringify(previous.byHistoryId) === JSON.stringify(byHistoryId)
  const next = { generatedAt: unchanged ? previous.generatedAt : new Date().toISOString(), bySlug, byHistoryId }
  fs.writeFileSync(out, JSON.stringify(next, null, 2) + '\n')
  return { slugCount: Object.keys(bySlug).length, historyCount: Object.keys(byHistoryId).length }
}

function patchStoriesIndexPhotos() {
  const indexPath = path.join(ROOT, 'public/content/stories.json')
  if (!fs.existsSync(indexPath)) return 0
  const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'))
  let n = 0
  for (const row of index.stories || []) {
    const full = loadStory(row.slug)
    if (!full?.photo?.image_url) continue
    if (omitIndexPhoto(row.slug, full.photo, 'index')) {
      if (row.photo) {
        delete row.photo
        n += 1
      }
      continue
    }
    const photo = indexedStoryPhoto(full.photo)
    if (JSON.stringify(row.photo || null) === JSON.stringify(photo)) continue
    row.photo = photo
    n += 1
  }
  if (n) fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n')
  return n
}

/** Pack quote object. Editor pin when named; otherwise the hero sentence the homepage does not treat as a pin. */
function editorPackQuote(doc, hero) {
  const pin = HomepageStructure.editorQuotePin(doc)
  if (pin) {
    return {
      slug: pin.slug,
      pinned: pin.allowsHero,
      href: `/stories/${encodeURIComponent(pin.slug)}/`,
    }
  }
  return hero?.quote ? { text: hero.quote, source: hero.title, href: hero.href } : null
}

async function main() {
  const { LAYER_HIGHLIGHTS } = await import(
    pathToFileURL(path.join(ROOT, 'src/home-preview-data.js')).href
  )
  const index = readJson('public/content/stories.json')
  const locations = readJson('public/content/stories-locations.json')
  const historicPhotos = readJson('public/data/historic-photos.json')
  const curatedPhotos = loadCuratedPhotos()
  const curatedLayerPhotos = loadCuratedPhotos('scripts/layer-photo-curated.json')

  const briefDate = index.briefDateRange?.end
  if (!briefDate) throw new Error('stories.json has no briefDateRange.end')

  const bySlug = new Map(index.stories.map((s) => [s.slug, s]))
  // Today's pack = stories whose briefDate is the newest brief. Story slugs can
  // be renamed by story-overrides.json, so match each brief header to a
  // today's story by slug OR by slugified title, in morning-email order.
  // Never fall back to "last N in stories.json": that index is not date-sorted
  // and silently put old stories on the homepage (2026-10-07).
  const todays = index.stories.filter((s) => s.briefDate === briefDate)
  const order = briefOrder(briefDate)
  const slugs = []
  for (const h of order) {
    const hit =
      todays.find((s) => s.slug === h) ||
      todays.find((s) => slugify(s.title || '') === h) ||
      (bySlug.get(h)?.briefDate === briefDate ? bySlug.get(h) : null)
    if (hit && !slugs.includes(hit.slug)) slugs.push(hit.slug)
  }
  for (const s of todays) if (!slugs.includes(s.slug)) slugs.push(s.slug)
  if (!slugs.length) throw new Error(`no stories with briefDate ${briefDate}`)
  // Carry-forward (scripts/hero-deck-overrides.json "carryForward"): earlier briefs whose stories
  // follow today's on a thin pack day, each in its own brief order.
  for (const d of (heroDeckDoc.carryForward || {})[briefDate] || []) {
    const older = index.stories.filter((s) => s.briefDate === d)
    for (const h of briefOrder(d)) {
      const hit = older.find((s) => s.slug === h) || older.find((s) => slugify(s.title || '') === h)
      if (hit && !slugs.includes(hit.slug)) slugs.push(hit.slug)
    }
    for (const s of older) if (!slugs.includes(s.slug)) slugs.push(s.slug)
  }

  const cards = []
  for (const slug of slugs) {
    const meta = bySlug.get(slug) || {}
    const full = loadStory(slug) || meta
    const loc = locations.locations?.[slug] || {}
    const extraCommons = {
      'shawnee-chillicothe-divisions': 'Old Chillicothe Shawnee Ohio',
      'hansen-site-15gp14': 'Portsmouth Earthworks Ohio',
      'capt-jack-jouett': 'Jack Jouett House',
      'ann-mcginty-and-kentuckys-first-spinning-wheel': 'Old Fort Harrod State Park',
      'lawrenceburg-from-kaufmans-station-to-anderson-county-seat':
        'Anderson County courthouse Lawrenceburg Kentucky',
      'wea-towns-at-ouiatenon-and-scotts-1791-kentucky-raid': 'Fort Ouiatenon blockhouse',
      'adams-site-15fu4': 'Hickman Carnegie Library Kentucky',
      'henry-mckennas-fairfield-sour-mash': 'Fairfield Kentucky Route 48',
    }
    const photo = await resolvePhoto({
      slug,
      title: full.title || meta.title,
      bodyMarkdown: full.bodyMarkdown || full.summary,
      commons: extraCommons[slug],
      historicPhotos,
      existing: full.photo,
      curated: curatedPhotos[slug],
    })
    const lat = loc.lat ?? meta.lat ?? null
    const lon = loc.lon ?? meta.lon ?? null
    const historyId = loc.historyId || meta.historyId || null
    const mapHref = historyId
      ? `/#map/history/${encodeURIComponent(historyId)}`
      : lat != null && lon != null
        ? `/#map/stories/${encodeURIComponent(slug)}`
        : null
    cards.push({
      slug,
      title: full.title || meta.title,
      summary: full.summary || meta.summary || '',
      era: full.era || meta.era || '',
      yearStart: full.yearStart ?? meta.yearStart ?? null,
      county: full.county || meta.county || null,
      briefDate: full.briefDate || meta.briefDate || briefDate,
      href: `/stories/${encodeURIComponent(slug)}/`,
      place: loc.matchedPlace || null,
      lat,
      lon,
      historyId,
      mapHref,
      quote: firstSentence(full.bodyMarkdown || full.summary || ''),
      photo: publicPhoto(photo),
    })
    // Hero overlay copy: the full first sentence, never a mid-sentence ellipsis.
    // A hand-written entry in scripts/hero-deck-overrides.json wins over the automatic sentence.
    const card = cards[cards.length - 1]
    const manual = heroDeckOverrides[slug]?.heroDeck
    card.heroDeck = manual || HomepageStructure.heroDeck(card)
    const n = card.heroDeck.split(/\s+/).filter(Boolean).length
    const finished = /[.!?]["'”’)\]]*$/.test(card.heroDeck)
    if (!finished || /…|\.\.\./.test(card.heroDeck)) {
      throw new Error(
        `hero-deck: ${slug} must be a full sentence with no ellipsis (${n} words): "${card.heroDeck}"`,
      )
    }
    if (n > HomepageStructure.HERO_WORD_CAP) {
      console.warn(
        `hero-deck: ${slug} first sentence is ${n} words; kept whole through the period (cap ${HomepageStructure.HERO_WORD_CAP})`,
      )
    }
  }

  // #345: the homepage shows only stories with a photo. A no-photo story (e.g. a protected site such as
  // C&O Mounds) is skipped, so each build yields the same hero set without a hand restore.
  const withPhotos = cards.filter((c) => c.photo?.image_url)
  const skipped = cards.filter((c) => !c.photo?.image_url).map((c) => c.slug)
  if (skipped.length) console.log(`home-preview: skipped ${skipped.length} story(ies) with no photo: ${skipped.join(', ')}`)
  const hero = withPhotos[0] || null
  const features = withPhotos.filter((c) => c !== hero)

  let persisted = 0
  for (const card of cards) {
    if (writeStoryPhoto(card.slug, card.photo)) persisted += 1
  }
  // Back-fill: any older story that has a curated photo but none persisted yet
  // (e.g. curated key fixed after its pack day) gets it, so Explore lists it.
  const today = new Set(cards.map((c) => c.slug))
  for (const s of index.stories || []) {
    if (today.has(s.slug) || !curatedPhotos[s.slug]) continue
    if (loadStory(s.slug)?.photo?.image_url) continue
    const photo = await vendorCuratedPhoto(s.slug, curatedPhotos[s.slug])
    if (writeStoryPhoto(s.slug, publicPhoto(photo))) persisted += 1
  }
  const photoIndex = writeStoryPhotoIndex(locations)
  const indexPatched = patchStoriesIndexPhotos()
  // After story photos are persisted, so this swap is homepage-only.
  if (hero) {
    // Dec 29 2026: use the landscape Elkton Public Square photo; the mobile hero crops Gray's portrait.
    const face = hero.slug === 'elkton-major-john-grays-sun-angled-square' ? null : subjectPortraitPhoto(hero.slug)
    if (face) hero.photo = face
  }

  const layers = []
  for (const item of LAYER_HIGHLIGHTS) {
    const curated = curatedLayerPhotos[item.placeId]
    const photo = curated
      ? await vendorCuratedPhoto(item.placeId, curated, {
          destDir: 'public/content/photos/layers',
          publicDir: '/content/photos/layers',
        })
      : item.photo?.image_url
        ? item.photo
        : await resolvePhoto({
            title: item.name,
            wiki: item.wiki,
            commons: item.commons,
            historicPhotos,
          })
    layers.push({
      ...item,
      href: `/#map/${encodeURIComponent(item.layerId)}/${encodeURIComponent(item.placeId)}`,
      photo: publicPhoto(photo),
    })
  }
  const remoteLayers = layers.filter((l) => !isLocalPhoto(l.photo))
  if (remoteLayers.length) {
    throw new Error(
      `Layer photos must be vendored under /content/photos/layers/; still remote: ${remoteLayers
        .map((l) => l.placeId)
        .join(', ')}`,
    )
  }

  const pack = {
    generatedAt: new Date().toISOString(),
    briefDate,
    displayDate: formatDisplayDate(briefDate),
    howToRefresh:
      'Ingest the KY History morning email to public/content/raw-briefs/YYYY-MM-DD.md, run npm run parse-briefs, then npm run build (includes build-home-preview). The homepage also re-reads stories.json in the browser.',
    stories: withPhotos,
    hero,
    features,
    layers,
    // Automatic hero sentence. The homepage ignores this unless the Editor
    // names quote.slug in scripts/hero-deck-overrides.json (pinned: true if
    // that story is also in the hero).
    quote: editorPackQuote(heroDeckDoc, hero),
  }

  const out = path.join(ROOT, 'public/content/home-preview.json')
  fs.writeFileSync(out, `${JSON.stringify(pack, null, 2)}\n`)
  const photoCount = [hero, ...features, ...layers].filter((x) => x?.photo?.image_url).length
  console.log(
    `Wrote ${out} (${briefDate}, ${withPhotos.length} stories, ${photoCount} photos; persisted ${persisted} story photos, index ${photoIndex?.slugCount || 0}, stories.json +${indexPatched})`,
  )
}

const isDirect = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
