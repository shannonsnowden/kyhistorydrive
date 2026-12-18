#!/usr/bin/env node
// One-word names are emitted when the story slug is in stories[] and the name is a whole
// word in the body prose. Title subjects and multi-word names stay on the old rules.
import assert from 'node:assert/strict'
import { selectStoryPeople } from './build-story-people.mjs'
import { applyStoryPeople } from '../src/story-people.js'

const tecumseh = (stories) => ({ id: 'tecumseh', name: 'Tecumseh', stories })
const boone = (stories) => ({ id: 'daniel-boone', name: 'Daniel Boone', stories })
const ids = (people, slug, body, extra = {}) => selectStoryPeople({ people, slug, body, ...extra }).hits.map((h) => h.p.id)

const slug = 'green-clay'

assert.deepEqual(ids([tecumseh([slug])], slug, 'Tecumseh spoke at the council.'), ['tecumseh'], 'one-word name in prose, slug in stories[]')
assert.deepEqual(ids([tecumseh([slug])], slug, 'The council met in the woods.'), [], 'slug in stories[] but name absent from prose')
assert.deepEqual(ids([tecumseh(['other-story'])], slug, 'Tecumseh spoke at the council.'), [], 'name in prose but slug not in stories[]')
assert.deepEqual(ids([tecumseh([slug])], slug, 'The Tecumsehs gathered near the river.'), [], 'no substring match (Tecumsehs)')
assert.deepEqual(ids([tecumseh([slug])], slug, 'See https://en.wikipedia.org/wiki/Tecumseh for the article.'), [], 'URL containing the name is not prose')
assert.deepEqual(ids([tecumseh([slug])], slug, '[the chief](https://en.wikipedia.org/wiki/Tecumseh) spoke.'), [], 'name only in a link URL')
assert.deepEqual(ids([tecumseh([slug])], slug, 'Source: The 1914 Register names Tecumseh.'), [], 'Source line only')
assert.deepEqual(ids([tecumseh([slug])], slug, 'Credit: Tecumseh, Owen Staples'), [], 'credit line only')
assert.deepEqual(ids([tecumseh([slug])], slug, 'Tecumseh spoke at the council.\nSource: The 1914 Register names Tecumseh.'), ['tecumseh'], 'prose mention still counts beside a Source line')
assert.deepEqual(ids([tecumseh([slug])], slug, 'Tecumseh spoke. See https://en.wikipedia.org/wiki/Tecumseh.'), ['tecumseh'], 'prose mention still counts beside a URL')
assert.deepEqual(ids([tecumseh([slug])], slug, '[Tecumseh](https://en.wikipedia.org/wiki/Tecumseh) spoke.'), ['tecumseh'], 'link label is prose')
assert.deepEqual(ids([tecumseh([slug])], slug, 'tecumseh spoke at the council.'), [], 'case-sensitive')
assert.deepEqual(ids([tecumseh([slug])], slug, 'They followed Tecumseh Creek south.'), [], 'place word after the name does not count')

assert.deepEqual(ids([tecumseh([slug])], slug, 'Tecumseh fell at the Thames.', { subjectId: 'tecumseh' }), ['tecumseh'], 'title subject in prose still emitted')
assert.deepEqual(ids([tecumseh([slug])], slug, 'See https://en.wikipedia.org/wiki/Tecumseh.', { subjectId: 'tecumseh' }), ['tecumseh'], 'title subject still matches a URL')
assert.deepEqual(ids([tecumseh([slug])], slug, 'See https://en.wikipedia.org/wiki/Tecumseh.', { aliases: { tecumseh: 'Tecumseh' } }), ['tecumseh'], 'per-story alias still matches')

assert.deepEqual(ids([boone([slug])], slug, 'Daniel Boone crossed the gap.'), ['daniel-boone'], 'multi-word name in prose')
assert.deepEqual(ids([boone([slug])], slug, 'Boone crossed the gap.'), [], 'multi-word surname alone does not count')
assert.deepEqual(ids([boone(['other-story'])], slug, 'Daniel Boone crossed the gap.'), [], 'multi-word name without the slug')
assert.deepEqual(ids([boone([slug])], slug, 'Credit: Daniel Boone portrait'), ['daniel-boone'], 'multi-word credit line still counts')
assert.deepEqual(ids([boone([slug])], slug, 'They crossed Daniel Boone Creek.'), [], 'multi-word place word still skipped')

// A prose link to /people/#id places the inline portrait the same way the person's own story link does.
const henderson = {
  id: 'richard-henderson',
  name: 'Richard Henderson',
  image: { webp: '/people/portraits/richard-henderson-512.webp', jpg: '/people/portraits/richard-henderson-512.jpg' },
  credit: 'Public domain',
}
const byId = new Map([[henderson.id, henderson]])
const entry = {
  links: [{ id: henderson.id, name: henderson.name, href: '/stories/richard-henderson/' }],
  portraits: [henderson.id],
}
const placed = (html) => [...applyStoryPeople(html, entry, byId).matchAll(/data-person="([\w-]+)"/g)].map((m) => m[1])
const para = (href) => `<p><a href="${href}">Richard Henderson</a> led the company.</p>`

assert.deepEqual(placed(para('/people/#richard-henderson')), ['richard-henderson'], '/people/#id places the inline portrait')
assert.deepEqual(placed(para('/people/#richard-henderson/')), ['richard-henderson'], '/people/#id/ trailing slash')
assert.deepEqual(placed(para('https://kyhistorydrive.com/people/#richard-henderson')), ['richard-henderson'], 'absolute people card')
assert.deepEqual(placed(para('https://kyhistorydrive.com/people/#richard-henderson/')), ['richard-henderson'], 'absolute people card with trailing slash')
assert.deepEqual(placed(para('/people/#someone-else')), [], 'wrong people id does not place a portrait')
assert.deepEqual(placed(para('https://kyhistorydrive.com.evil.com/people/#richard-henderson')), [], 'look-alike host is not the people card')
assert.deepEqual(placed(para('/stories/richard-henderson/')), ['richard-henderson'], 'own-story link still places the portrait')
assert.deepEqual(placed('<p>The company crossed the mountains.</p>'), [], 'no link and no name match places no portrait')

// Prerendered leads run escapeHtml, so quotes become &quot;. nameRegex must still wrap them.
const hardin = {
  id: 'william-hardin-indian-bill',
  name: 'William "Indian Bill" Hardin',
  image: { webp: '/people/portraits/william-hardin-indian-bill-512.webp', jpg: '/people/portraits/william-hardin-indian-bill-512.jpg' },
  credit: 'Public domain',
}
const hardinEntry = {
  links: [{ id: hardin.id, name: hardin.name, href: '/people/#william-hardin-indian-bill' }],
  portraits: [hardin.id],
}
const leadHtml = '<p class="story-lead">Capt. William &quot;Indian Bill&quot; Hardin built a fort in 1780.</p>'
const linkedLead = applyStoryPeople(leadHtml, hardinEntry, new Map([[hardin.id, hardin]]))
assert.match(
  linkedLead,
  /<a class="person-link" href="\/people\/#william-hardin-indian-bill">William &quot;Indian Bill&quot; Hardin<\/a>/,
  'escaped quotes in a lead still become a person-link',
)
assert.match(
  applyStoryPeople('<p>Capt. William "Indian Bill" Hardin built a fort.</p>', hardinEntry, new Map([[hardin.id, hardin]])),
  /<a class="person-link" href="\/people\/#william-hardin-indian-bill">William "Indian Bill" Hardin<\/a>/,
  'plain-quote body text still matches',
)


// A shorter full name inside a longer suffixed name is a different person:
// "Meriwether Lewis" inside "Meriwether Lewis Clark Jr." (Aristides story).
{
  const lewis = { id: 'meriwether-lewis', name: 'Meriwether Lewis', stories: ['aristides-winner-of-the-first-kentucky-derby', 'falls-of-the-ohio'] }
  const aristides = 'aristides-winner-of-the-first-kentucky-derby'
  assert.deepEqual(ids([lewis], aristides, 'The Louisville Jockey Club, organized in 1874 by [Meriwether Lewis Clark Jr.](https://grokipedia.com/page/Meriwether_Lewis_Clark_Jr.), modeled its new race on England.'), [], 'name inside "Meriwether Lewis Clark Jr." is not Meriwether Lewis')
  assert.deepEqual(ids([lewis], aristides, 'Meriwether Lewis Clark Jr. organized the club. Meriwether Lewis gathered fossils.'), ['meriwether-lewis'], 'a later standalone mention still counts')
  assert.deepEqual(ids([lewis], 'falls-of-the-ohio', 'In 1803 Meriwether Lewis met William Clark at the Falls.'), ['meriwether-lewis'], 'plain mention still counts')
  assert.deepEqual(ids([lewis], aristides, 'Meriwether Lewis, Jr., spoke at the meeting.'), ['meriwether-lewis'], 'a suffix right after the name itself still counts')
}

console.log('test-story-people: OK')
