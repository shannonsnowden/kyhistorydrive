#!/usr/bin/env node
/**
 * PR B (Shannon's standing rule): for each story, link every key person's first body mention to
 * their own story (or their /people/ card) and pick up to 3 inline portraits. Writes
 * public/data/web/story-people.json; the static pages and the app reader render it with
 * src/story-people.js. Links only (no text changes, no aliases published).
 *
 * Conservative matching:
 *  - candidates are only people whose people.json `stories` list includes this story;
 *  - only the full public name, exact case, whole words (no surnames, no aliases);
 *  - a name followed by a place word (Sample River, Boone County) does not count;
 *  - a name contained in another candidate's name that also matches there is skipped;
 *  - a one-word name is emitted when it is a whole word in the body prose (exact case;
 *    not only on a Source or credit line; not inside a URL), and still when that person
 *    is the story's title subject;
 *  - exception: a per-story alias in scripts/portrait-sweep.json (`aliases: { id: 'Surname' }`)
 *    matches that exact text for that one story only (e.g. 'Clark' → george-rogers-clark at
 *    Cahokia). Never a global surname match. A sample story keeps those aliases when the
 *    same slug is also in the sweep (one-word names and "Ann Logan").
 * Portraits: real or AI (AI credit "AI illustration · Kentucky History Drive"); never the story's
 * title-subject portrait (already shown) unless this sweep lists that id, and never the Photos
 * sidebar image. When that sidebar image is this person's portrait, they are the story hero and
 * are dropped from the portraits strip (same rule as Will Emery). Prerender then omits the lead
 * portrait too, so the hero is the one large face.
 * Scope: every story JSON under public/content/stories/ (Shannon site-wide OK, Oct 28, 2026).
 * Portrait-sweep stories still link only the listed ids, except original PR B sample slugs in
 * scripts/story-people-samples.json, which widen links when the same slug is also in the sweep.
 * Wave-1 linksOnly slugs in that file stay links-only (no inline portraits).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { marked } from 'marked'
import { storySubject, hasSafePortrait, heroPhotoIsPortrait, PLACE_WORD } from '../src/related-people.js'
import { applyStoryPeople, nameRegex, MAX_INLINE } from '../src/story-people.js'
import { commonsName } from './dedupe-portrait-photos-lib.mjs'

const strip = (md) => String(md || '').replace(/^[ \t]*source:[ \t]*.+$/gim, '').replace(/\n{3,}/g, '\n\n').trim()

/** Credit, caption, photo, and image lines, plus URLs, are not body prose for a one-word name.
 *  Replacements keep the same length so a one-word hit sorts with multi-word hits on the stripped body. */
function maskOneWordNonProse(body) {
  let text = String(body || '')
  text = text.replace(/^[ \t]*[*_]*(?:photo|image|caption|credit)[*_]*[ \t]*:.*$/gim, (line) => ' '.repeat(line.length))
  text = text.replace(/https?:\/\/\S+/gi, (url) => ' '.repeat(url.length))
  return text
}

/**
 * People whose stories[] includes this slug, in first-mention order.
 * Hits carry the person record, the matched text, and the index of that text.
 * A one-word name (no per-story alias, not the title subject) matches only as a whole
 * word in the body prose. Multi-word names, title subjects, and per-story aliases keep
 * the previous match text.
 */
/**
 * A full name that is only the start of a longer person's name with a generational suffix
 * ("Meriwether Lewis" inside "Meriwether Lewis Clark Jr.") names that other person, not this one.
 */
const LONGER_SUFFIXED_NAME = /^[ \t]+\p{Lu}[\p{L}.'’-]*(?:[ \t]+\p{Lu}[\p{L}.'’-]*)?[ \t]+(?:Jr|Sr|II|III|IV)\b\.?/u
export function findNameMention(name, text) {
  const re = new RegExp(nameRegex(name).source, 'gu')
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (!LONGER_SUFFIXED_NAME.test(text.slice(m.index + m[0].length))) return m
    re.lastIndex = m.index + m[1].length + 1
  }
  return null
}

export function selectStoryPeople({ people, slug, body, subjectId = null, aliases = {}, allowedIds = null }) {
  const text = strip(body)
  const cands = (people || []).filter((p) => (p.stories || []).includes(slug) && (!allowedIds || allowedIds.has(p.id)))
  const skipped = []
  const hits = []
  for (const p of cands) {
    const alias = typeof aliases[p.id] === 'string' ? aliases[p.id].trim() : ''
    const name = alias || p.name
    const one = name.split(/\s+/).length < 2
    const titleSubject = subjectId != null && subjectId === p.id
    const proseOnly = one && !alias && !titleSubject
    const matchText = proseOnly ? maskOneWordNonProse(text) : text
    const m = findNameMention(name, matchText)
    if (!m) { skipped.push(`${p.name} (${proseOnly ? 'one-word name not in prose' : 'full name not in body'})`); continue }
    const after = matchText.slice(m.index + m[0].length)
    if (PLACE_WORD.test(after)) { skipped.push(`${p.name} (followed by a place word)`); continue }
    const inside = cands.find((q) => q !== p && q.name.includes(p.name) && nameRegex(q.name).test(text))
    if (inside) { skipped.push(`${p.name} (inside ${inside.name})`); continue }
    hits.push({ p, name, at: m.index + m[1].length })
  }
  hits.sort((a, b) => a.at - b.at)
  return { hits, skipped }
}

/** Remove <figure>…</figure> blocks with a plain indexOf scan (no regex; CodeQL-safe). */
function dropFigures(html) {
  let out = ''
  let i = 0
  for (;;) {
    const open = html.indexOf('<figure', i)
    if (open < 0) return out + html.slice(i)
    out += html.slice(i, open)
    const close = html.indexOf('</figure>', open)
    if (close < 0) return out
    i = close + '</figure>'.length
  }
}

/** Text outside tags, by an indexOf scan like check-single-h1 (#273). Only used to compare
 * before/after text in this guard; never used to sanitize anything. */
function visibleText(html) {
  let out = ''
  let i = 0
  for (;;) {
    const lt = html.indexOf('<', i)
    if (lt < 0) return out + html.slice(i)
    out += html.slice(i, lt)
    const gt = html.indexOf('>', lt + 1)
    if (gt < 0) return out
    i = gt + 1
  }
}

function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const read = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'))
  const people = read('public/data/people.json')
  const related = read('public/data/web/related-people.json')
  const samples = read('scripts/story-people-samples.json')
  // Wave 1: link these slugs, but do not add inline portraits (no portrait wiring).
  const linksOnly = new Set(samples.linksOnly || [])
  // Original PR B samples. A sample that is also in the portrait sweep widens links past
  // the sweep id list. Curated portraits still apply below.
  const widenLinks = new Set(samples.slugs || [])
  // Portrait sweep (batches): only the listed ids are linked/portrayed in these stories,
  // unless the slug is a PR B sample (widenLinks).
  const sweep = read('scripts/portrait-sweep.json').stories || {}
  const dir = path.join(root, 'public/content/stories')
  const slugsInScope = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.json') && f !== 'index.json')
    .map((f) => f.slice(0, -5))
    .sort()
  const stories = new Set(slugsInScope)
  const byId = new Map(people.people.map((p) => [p.id, p]))

  function ownStory(p, slug) {
    const r = related.people?.[p.name]
    if (r && r !== slug && stories.has(r)) return r
    return (p.stories || []).find((s) => s !== slug && (s === p.id || s.startsWith(`${p.id}-`)) && stories.has(s)) || null
  }

  const out = { _note: 'Built by scripts/build-story-people.mjs. Do not edit.', stories: {} }
  const report = []
  for (const slug of slugsInScope) {
    if (!stories.has(slug)) throw new Error(`build-story-people: story ${slug} missing`)
    const sw = widenLinks.has(slug) ? null : sweep[slug]
    const swIds = sw ? new Set([...(sw.links || []), ...(sw.portraits || [])]) : null
    const story = JSON.parse(fs.readFileSync(path.join(dir, `${slug}.json`), 'utf8'))
    const body = strip(story.bodyMarkdown)
    const subject = storySubject(related, people.people, story, people.storySubjects).person
    // Samples drop the sweep id filter (sw is null) but still need its aliases.
    const aliases = (sw && sw.aliases) || sweep[slug]?.aliases || {}
    const { hits, skipped } = selectStoryPeople({
      people: people.people,
      slug,
      body,
      subjectId: subject?.id ?? null,
      aliases,
      allowedIds: swIds,
    })
    const links = hits.map(({ p, name }) => {
      const own = ownStory(p, slug)
      return { id: p.id, name: name || p.name, href: own ? `/stories/${encodeURIComponent(own)}/` : `/people/#${p.id}` }
    })
    const sidebar = story.photo?.source_url ? commonsName(story.photo.source_url) : ''
    const portraits = []
    // Promoting a sweep story into samples widens links only. A non-empty sweep
    // portrait list stays as curated (no new faces on that story).
    const curatedPortraits = sweep[slug]?.portraits
    const keepCurated = Array.isArray(curatedPortraits) && curatedPortraits.length > 0
    for (const { p } of hits) {
      if (linksOnly.has(slug)) continue
      if (sw && !(sw.portraits || []).includes(p.id)) continue
      if (keepCurated && !curatedPortraits.includes(p.id)) continue
      if (!hasSafePortrait(p)) continue
      // Story hero photo is this face: drop them from the portraits strip (Will Emery; N1 leaders).
      if (heroPhotoIsPortrait(story.photo, p)) { skipped.push(`${p.name} portrait (story hero)`); continue }
      // An explicit sweep portrait is recorded even when this person is the title subject.
      // prerender omits that second figure; the subject portrait is already the face.
      const explicitPortrait = (sweep[slug]?.portraits || []).includes(p.id)
      if (subject && p.id === subject.id && !explicitPortrait) continue
      if (sidebar && p.sourceFile && p.sourceFile.replace(/_/g, ' ').toLowerCase() === sidebar) { skipped.push(`${p.name} portrait (same as Photos sidebar)`); continue }
      portraits.push(p.id)
    }
    // Dec 18 pack: Pickawillany lists George Croghan for the People strip but keeps the
    // Editor-approved inline portraits (Memeskia, Gist, Langlade). Inline portraits follow
    // this list order, so the curated sweep order puts Croghan after the three inline faces.
    // Dec 19 2026 backlog: Wilkinson lists Humphrey Marshall, and Athiamiowee lists Gabriel
    // Arthur, for the People strip, but the portraits those stories had on main keep their
    // inline places. Curated order puts the new portrait last.
    const curatedOrder = slug === 'pickawillany-1752-the-raid-that-drove-english-traders-from-the-ohio-valley'
      || slug === 'gen-james-wilkinson-kentuckys-agent-13'
      || slug === 'athiamiowee-the-warriors-path-through-kentucky'
    if (curatedOrder && keepCurated) {
      portraits.sort((a, b) => curatedPortraits.indexOf(a) - curatedPortraits.indexOf(b))
    }
    out.stories[slug] = { links, portraits }
    // Guard: renders, only adds links/figures, never changes the text.
    const html = marked.parse(body)
    const done = applyStoryPeople(html, out.stories[slug], byId, (h) => h, { minPara: subject ? 1 : 0, startLeft: Boolean(subject) })
    const text = (h) => visibleText(dropFigures(h))
    if (text(done) !== text(html)) throw new Error(`build-story-people: ${slug} text changed`)
    for (let h = done.indexOf('<h'); h >= 0; h = done.indexOf('<h', h + 2)) {
      if (!/[1-6]/.test(done[h + 2] || '')) continue
      const end = done.indexOf('</h', h)
      if (end > h && done.slice(h, end).includes('class="person-link"')) throw new Error(`build-story-people: ${slug} has a person link inside a heading`)
    }
    const figs = [...done.matchAll(/data-person="([\w-]+)"/g)].map((m) => m[1])
    if (figs.length > MAX_INLINE) throw new Error(`build-story-people: ${slug} has ${figs.length} portraits`)
    for (const id of figs) {
      const p = byId.get(id)
      if (p.ai && !visibleText(done).includes('AI illustration · Kentucky History Drive')) throw new Error(`build-story-people: ${slug} AI credit missing`)
    }
    report.push(`  ${slug}: links ${links.map((l) => `${l.name}→${l.href}`).join(', ') || 'none'}; portraits ${figs.join(', ') || 'none'}${skipped.length ? `; skipped ${skipped.join(', ')}` : ''}`)
  }
  // Keep existing key order, and append stories that are new to this file
  // (alphabetical, via slugsInScope).
  const spPath = path.join(root, 'public/data/web/story-people.json')
  try {
    const prevOrder = Object.keys(JSON.parse(fs.readFileSync(spPath, 'utf8')).stories || {})
    if (prevOrder.length) {
      const rank = new Map(prevOrder.map((s, i) => [s, i]))
      const end = prevOrder.length
      const ordered = {}
      for (const slug of Object.keys(out.stories).sort((a, b) => {
        const ra = rank.has(a) ? rank.get(a) : end
        const rb = rank.has(b) ? rank.get(b) : end
        if (ra !== rb) return ra - rb
        return slugsInScope.indexOf(a) - slugsInScope.indexOf(b)
      })) ordered[slug] = out.stories[slug]
      out.stories = ordered
    }
  } catch { /* first build: slugsInScope order */ }
  fs.writeFileSync(spPath, `${JSON.stringify(out, null, 2)}\n`)
  console.log(`build-story-people: ${slugsInScope.length} stories (site-wide; ${widenLinks.size} sample-widen, ${linksOnly.size} links-only, ${Object.keys(sweep).length} portrait-sweep)\n${report.join('\n')}`)
}

const isDirect = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) main()
