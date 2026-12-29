#!/usr/bin/env node
/**
 * /people/ credit line: the license is appended after the credit lead unless the credit already
 * names it. A trailing license segment is dropped from the lead and re-added once; a license named
 * mid-credit (Mary Dowling: '... · Courtesy of Eric Goodman · published by ...') must not be
 * printed a second time.
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PrerenderPages } from './prerender-pages.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const esc = (s) => PrerenderPages.escapeHtml(s)

// Unit: license in the middle of the credit.
const mid = {
  credit: 'Photograph of Mary Dowling, ca. 1902 · Courtesy of Eric Goodman · published by The Saturday Evening Post, Dec 3, 2025',
  license: 'Courtesy of Eric Goodman',
}
const midHtml = PrerenderPages.peopleCreditHtml(mid, esc(mid.license))
assert.equal(midHtml.split('Courtesy of Eric Goodman').length - 1, 1, 'mid-credit license prints once')
assert.equal(midHtml, 'Photo: Photograph of Mary Dowling, ca. 1902 · Courtesy of Eric Goodman · published by The Saturday Evening Post, Dec 3, 2025')

// Unit: license at the end keeps the existing behavior (dropped from the lead, appended once).
const tail = { credit: 'Nicola Marschall, 1908 · Kentucky Historical Society via Wikimedia Commons · public domain', license: 'Public domain' }
const tailHtml = PrerenderPages.peopleCreditHtml(tail, esc(tail.license))
assert.equal(tailHtml.toLowerCase().split('public domain').length - 1, 1, 'trailing license prints once')
assert.ok(tailHtml.endsWith('Public domain'), 'trailing license is still shown')

// Unit: license not in the credit is appended.
const none = { credit: 'Some photographer, 1910', license: 'Public domain' }
assert.equal(PrerenderPages.peopleCreditHtml(none, esc(none.license)), 'Photo: Some photographer, 1910, Public domain')

// Unit: AI credits never get a license.
assert.equal(PrerenderPages.peopleCreditHtml({ ai: true, credit: 'AI illustration · Kentucky History Drive' }, 'X'), PrerenderPages.escapeHtml(PrerenderPages.peopleCreditLead({ ai: true, credit: 'AI illustration · Kentucky History Drive' })))

// Data: the real Mary Dowling record.
const people = JSON.parse(fs.readFileSync(path.join(root, 'data/people.json'), 'utf8')).people
const mary = people.find((p) => p.id === 'mary-dowling')
assert.ok(mary, 'mary-dowling exists')
const maryHtml = PrerenderPages.peopleCreditHtml(mary, esc(mary.license))
assert.equal(maryHtml.split('Courtesy of Eric Goodman').length - 1, 1, 'mary-dowling courtesy line prints once')

// Built page, when present: no /people/ credit repeats its own license.
const built = path.join(root, 'dist/people/index.html')
if (fs.existsSync(built)) {
  const html = fs.readFileSync(built, 'utf8')
  const card = html.match(/<li class="people-card" id="mary-dowling">[\s\S]*?<\/li>/)
  assert.ok(card, 'mary-dowling card in dist/people')
  const credit = card[0].match(/<p class="people-credit">([\s\S]*?)<\/p>/)
  assert.ok(credit, 'mary-dowling credit line')
  const raw = credit[1]
  assert.ok(!raw.includes('<') && !raw.includes('>'), 'mary-dowling credit has no embedded HTML tags: ' + raw)
  assert.equal(raw, maryHtml, 'dist mary-dowling credit matches renderer output')
  assert.equal(raw.split('Courtesy of Eric Goodman').length - 1, 1, 'dist mary-dowling courtesy line prints once: ' + raw)
  console.log('dist mary-dowling credit:', raw)
}

// Col. Thomas Marshall uses the real public-domain Commons portrait (Dec 29, 2026).
const thomas = people.find((p) => p.id === 'thomas-marshall-col')
assert.ok(thomas, 'thomas-marshall-col exists')
const thomasPage = 'https://commons.wikimedia.org/wiki/File:Portrait_of_Thomas_Marshall,_Father_of_CJ_John_Marshall.jpg'
assert.equal(thomas.ai, false)
assert.equal(thomas.license, 'Public domain')
assert.equal(thomas.sourcePage, thomasPage)
assert.equal(thomas.creditUrl, thomasPage)
assert.doesNotMatch(thomas.credit, /no known likeness|AI illustration/i)
const publicThomas = JSON.parse(fs.readFileSync(path.join(root, 'public/data/people.json'), 'utf8')).people.find((p) => p.id === 'thomas-marshall-col')
assert.equal(publicThomas.ai, false)
assert.equal(publicThomas.credit, thomas.credit)
assert.equal(publicThomas.creditUrl, thomasPage)
assert.ok(fs.existsSync(path.join(root, 'public', publicThomas.image.jpg)))
assert.equal(fs.readdirSync(path.join(root, 'public/people/portraits')).some((name) => name.startsWith('thomas-marshall-col__ai-portrait')), false)

console.log('test-people-credit-license: ok')
