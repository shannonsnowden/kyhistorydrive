#!/usr/bin/env node
/**
 * Learn-more rows are built from Source: lines. A Grokipedia row must not show the
 * URL slug (lowercase words, or underscore slug text) and must not repeat the site
 * name ("Grokipedia … on Grokipedia").
 *
 * Wiring: npm run build runs this next to scripts/test-grokipedia-links.mjs.
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { learnMoreItemsFromMarkdown, learnMoreLinkText } from '../src/story-tools.js'

const STORY_DIR = path.join('public', 'content', 'stories')

/** Article titles read from each page's <title> / H1 (site suffix removed). */
const ARTICLE_TITLES = {
  'https://grokipedia.com/page/burlington_kentucky': 'Burlington, Kentucky',
  'https://grokipedia.com/page/great_crossing_kentucky': 'Great Crossing, Kentucky',
  'https://grokipedia.com/page/hartford_kentucky': 'Hartford, Kentucky',
  'https://grokipedia.com/page/john_bradford_printer': 'John Bradford (printer)',
  'https://grokipedia.com/page/old_mulkey_meetinghouse_state_historic_site': 'Old Mulkey Meetinghouse State Historic Site',
  'https://grokipedia.com/page/red_river_meeting_house': 'Red River Meeting House',
  'https://grokipedia.com/page/fort_mcintosh_pennsylvania': 'Fort McIntosh (Pennsylvania)',
  'https://grokipedia.com/page/egushawa': 'Egushawa',
}

function grokipediaSlug(url) {
  let parsed
  try {
    parsed = new URL(String(url || ''))
  } catch {
    return ''
  }
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '')
  if (host !== 'grokipedia.com') return ''
  const parts = parsed.pathname.split('/').filter(Boolean)
  const page = parts.indexOf('page')
  const slug = page >= 0 ? parts[page + 1] : parts[parts.length - 1]
  if (!slug) return ''
  try {
    return decodeURIComponent(slug)
  } catch {
    return slug
  }
}

/** Reasons a rendered Learn-more label is a bare slug or a doubled site name. */
export function grokipediaLearnMoreProblems(label, url) {
  const slug = grokipediaSlug(url)
  if (!slug) return []
  const text = String(label || '').trim()
  const page = text.replace(/\s+on Grokipedia$/i, '').trim()
  const spaced = slug.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
  const problems = []
  if (page && page === page.toLowerCase() && page.toLowerCase() === spaced.toLowerCase()) {
    problems.push(`bare Grokipedia slug label ${JSON.stringify(text)}`)
  }
  if (page.includes('_') || (slug.includes('_') && page.toLowerCase() === slug.toLowerCase())) {
    problems.push(`underscore slug label ${JSON.stringify(text)}`)
  }
  if (/grokipedia/i.test(page) && /\son Grokipedia$/i.test(text)) {
    problems.push(`doubled Grokipedia label ${JSON.stringify(text)}`)
  }
  return problems
}

assert.deepEqual(
  grokipediaLearnMoreProblems('burlington kentucky on Grokipedia', 'https://grokipedia.com/page/burlington_kentucky'),
  ['bare Grokipedia slug label "burlington kentucky on Grokipedia"'],
)
assert.ok(
  grokipediaLearnMoreProblems('burlington_kentucky on Grokipedia', 'https://grokipedia.com/page/burlington_kentucky')
    .some((problem) => problem.startsWith('underscore slug')),
)
assert.ok(
  grokipediaLearnMoreProblems('Egushawa (Grokipedia) on Grokipedia', 'https://grokipedia.com/page/egushawa')
    .some((problem) => problem.startsWith('doubled Grokipedia')),
)
assert.ok(
  grokipediaLearnMoreProblems('Grokipedia: Odawa on Grokipedia', 'https://grokipedia.com/page/Odawa')
    .some((problem) => problem.startsWith('doubled Grokipedia')),
)
assert.deepEqual(
  grokipediaLearnMoreProblems('Burlington, Kentucky on Grokipedia', 'https://grokipedia.com/page/burlington_kentucky'),
  [],
)
assert.deepEqual(
  grokipediaLearnMoreProblems('Egushawa on Grokipedia', 'https://grokipedia.com/page/egushawa'),
  [],
)

assert.equal(
  learnMoreLinkText('https://grokipedia.com/page/Odawa', 'Grokipedia: Odawa'),
  'Odawa on Grokipedia',
)
assert.equal(
  learnMoreLinkText('https://grokipedia.com/page/egushawa', 'Egushawa (Grokipedia)'),
  'Egushawa on Grokipedia',
)

const files = fs.readdirSync(STORY_DIR).filter((name) => name.endsWith('.json'))
const failures = []
const seenArticles = new Set()
for (const name of files) {
  const story = JSON.parse(fs.readFileSync(path.join(STORY_DIR, name), 'utf8'))
  const items = learnMoreItemsFromMarkdown(story.bodyMarkdown || '')
  for (const item of items) {
    if (!grokipediaSlug(item.url)) continue
    const label = learnMoreLinkText(item.url, item.linkText || item.label || '', story.title || '')
    for (const problem of grokipediaLearnMoreProblems(label, item.url)) {
      failures.push(`${story.slug || name}: ${problem} (${item.url})`)
    }
    const expected = ARTICLE_TITLES[item.url]
    if (expected) {
      seenArticles.add(item.url)
      const wanted = `${expected} on Grokipedia`
      if (label !== wanted) failures.push(`${story.slug || name}: ${item.url} renders ${JSON.stringify(label)}, want ${JSON.stringify(wanted)}`)
      const sourceLine = `Source: [${expected}](${item.url})`
      if (!String(story.bodyMarkdown || '').includes(sourceLine)) {
        failures.push(`${story.slug || name}: missing ${JSON.stringify(sourceLine)}`)
      }
    }
  }
}
assert.deepEqual([...seenArticles].sort(), Object.keys(ARTICLE_TITLES).sort(), 'each titled Grokipedia article is a Source line')
assert.deepEqual(failures, [], failures.join('\n'))

console.log(`test-grokipedia-learn-more-labels: ok (${files.length} stories)`)
