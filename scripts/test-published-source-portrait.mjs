#!/usr/bin/env node
/**
 * Published-source real photo exception (owner decision, Dec 22 2026, Dec 22 pack).
 * A hand-supplied real photo (<id>__photo-512) may ship when its provenance is a published
 * source rather than a Commons file page, but only when the record is marked
 * provenance: "published source", is verified, credits the publisher's courtesy line, and
 * names an https article page that is not a Commons page. Every other non-free license stays blocked.
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { shipsLocalPhoto, isPublishedSourcePhoto, publicRecord } from './people-public.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const people = JSON.parse(fs.readFileSync(path.join(root, 'data/people.json'), 'utf8')).people
const byId = Object.fromEntries(people.map((p) => [p.id, p]))

// Existing rule unchanged: Commons public-domain local photos still ship.
assert.equal(shipsLocalPhoto(byId['john-adair']), true, 'Commons PD local photo ships')

const mary = byId['mary-dowling']
assert.equal(mary.provenance, 'published source', 'mary-dowling provenance is a published source')
assert.equal(mary.sourcePage, 'https://www.saturdayeveningpost.com/2025/12/the-woman-who-built-a-bourbon-empire/')
assert.match(mary.credit, /Courtesy of Eric Goodman/)
assert.match(mary.credit, /ca\. 1902/)
assert.doesNotMatch(mary.credit + ' ' + mary.license, /public domain|commons/i)
assert.equal(isPublishedSourcePhoto(mary), true)
assert.equal(shipsLocalPhoto(mary), true, 'published-source real photo ships')

// The exception is narrow.
const base = { ...mary }
assert.equal(shipsLocalPhoto({ ...base, provenance: undefined }), false, 'no provenance flag: blocked')
assert.equal(shipsLocalPhoto({ ...base, provenance: 'commons' }), false, 'other provenance: blocked')
assert.equal(shipsLocalPhoto({ ...base, verified: false }), false, 'unverified: blocked')
assert.equal(shipsLocalPhoto({ ...base, sourcePage: 'https://commons.wikimedia.org/wiki/File:X.jpg' }), false, 'Commons page is not a published-source article')
assert.equal(shipsLocalPhoto({ ...base, sourcePage: 'http://example.com/a' }), false, 'non-https: blocked')
assert.equal(shipsLocalPhoto({ ...base, license: 'All rights reserved', credit: 'Someone' }), false, 'no courtesy credit: blocked')
assert.equal(shipsLocalPhoto({ id: 'x', freeToUse: true, verified: true, image: '/x', license: 'All rights reserved' }), false, 'plain non-free license stays blocked')

// Public record links the credit to the published article.
const rec = publicRecord({ ...mary, creditUrl: mary.sourcePage }, { webp: '/people/portraits/mary-dowling__photo-512.webp', jpg: '/people/portraits/mary-dowling__photo-512.jpg' }, false)
assert.equal(rec.creditUrl, mary.sourcePage)
assert.equal(rec.ai, false)
assert.equal(rec.sourceFile, null)

// T. W. Samuels: real nineteenth-century photograph, public domain by age (Dec 29 2026 pack).
const samuels = byId['t-w-samuels']
assert.equal(samuels.provenance, 'published source')
assert.equal(samuels.sourcePage, 'https://www.thesamuelshouse.com/samuels-family-legacy')
assert.equal(samuels.license, 'Public domain')
assert.match(samuels.notes, /Public domain in the US by age/)
assert.equal(samuels.ai, false)
assert.equal(shipsLocalPhoto(samuels), true, 'T. W. Samuels real photo ships')
assert.ok(fs.existsSync(path.join(root, 'public/people/portraits/t-w-samuels__photo-512.jpg')))
assert.equal(fs.readdirSync(path.join(root, 'public/people/portraits')).some((name) => name.startsWith('t-w-samuels__ai-portrait')), false)
assert.equal(publicRecord(samuels, { webp: '/people/portraits/t-w-samuels__photo-512.webp', jpg: '/people/portraits/t-w-samuels__photo-512.jpg' }, false).creditUrl, samuels.sourcePage)

console.log('test-published-source-portrait: ok')
