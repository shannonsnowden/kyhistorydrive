#!/usr/bin/env node
/**
 * Shannon ruling (Jan 1, 2027): an AI portrait modeled on a copyrighted period photograph is credited
 * exactly "AI illustration · Kentucky History Drive" (no "no known likeness exists"), and its alt text
 * says it is based on a period photograph. Every other AI portrait of a person with no known likeness
 * still needs the "; no known likeness exists" ending.
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PORTRAIT_ALTS as PORTRAIT_CAPTIONS } from '../src/portrait-captions.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const AI_PHOTO_REFERENCE_CREDIT = 'AI illustration · Kentucky History Drive'
export const AI_NO_LIKENESS_CREDIT = 'AI illustration · Kentucky History Drive; no known likeness exists'
/** AI portraits modeled on copyrighted period photographs (reference only; the photo is not published). */
export const AI_PHOTO_REFERENCE_IDS = new Set(['hal-price-headley', 'jack-westrope'])

export function aiPhotoReferenceCreditProblems(researchPeople, captions = PORTRAIT_CAPTIONS) {
  const problems = []
  for (const p of researchPeople) {
    if (p.ai !== true) continue
    const credit = String(p.credit || '').trim()
    if (AI_PHOTO_REFERENCE_IDS.has(p.id)) {
      if (credit !== AI_PHOTO_REFERENCE_CREDIT) problems.push(`${p.id}: credit is "${credit}", expected "${AI_PHOTO_REFERENCE_CREDIT}"`)
      const alt = String(captions[p.id] || '')
      if (!alt) problems.push(`${p.id}: no portrait caption/alt`)
      if (/no known likeness/i.test(alt)) problems.push(`${p.id}: alt still says no known likeness exists`)
      if (!/based on a \d{4} photograph/i.test(alt)) problems.push(`${p.id}: alt does not say it is based on a period photograph`)
    } else if (p.likeness === 'none-known' && credit !== AI_NO_LIKENESS_CREDIT) {
      problems.push(`${p.id}: AI portrait with no known likeness must keep "${AI_NO_LIKENESS_CREDIT}" (got "${credit}")`)
    }
  }
  for (const id of AI_PHOTO_REFERENCE_IDS) {
    if (!researchPeople.some((p) => p.id === id)) problems.push(`${id}: sanctioned AI photo-reference person missing from data/people.json`)
  }
  return problems
}

// Self-test fixtures (TDD): the sanctioned variant passes, and the old rule still fails for everyone else.
{
  const ok = [
    { id: 'hal-price-headley', ai: true, likeness: 'photo', credit: AI_PHOTO_REFERENCE_CREDIT },
    { id: 'jack-westrope', ai: true, likeness: 'photo', credit: AI_PHOTO_REFERENCE_CREDIT },
    { id: 'someone-else', ai: true, likeness: 'none-known', credit: AI_NO_LIKENESS_CREDIT },
  ]
  const caps = {
    'hal-price-headley': 'AI illustration of Hal Price Headley, based on a 1960 photograph',
    'jack-westrope': 'AI illustration of Jack Westrope, based on a 1937 photograph',
  }
  assert.deepEqual(aiPhotoReferenceCreditProblems(ok, caps), [], 'sanctioned variant passes')
  const suffixed = ok.map((p) => (p.id === 'hal-price-headley' ? { ...p, credit: AI_NO_LIKENESS_CREDIT } : p))
  assert.ok(aiPhotoReferenceCreditProblems(suffixed, caps).some((s) => s.startsWith('hal-price-headley')), 'sanctioned person with the suffix fails')
  const weakened = ok.map((p) => (p.id === 'someone-else' ? { ...p, credit: AI_PHOTO_REFERENCE_CREDIT } : p))
  assert.ok(aiPhotoReferenceCreditProblems(weakened, caps).some((s) => s.startsWith('someone-else')), 'other no-likeness AI portrait without the suffix still fails')
  const badAlt = { ...caps, 'jack-westrope': 'AI illustration of Jack Westrope; no known likeness exists' }
  assert.ok(aiPhotoReferenceCreditProblems(ok, badAlt).some((s) => s.startsWith('jack-westrope')), 'sanctioned alt with the suffix fails')
}

const people = JSON.parse(fs.readFileSync(path.join(root, 'data/people.json'), 'utf8')).people
const problems = aiPhotoReferenceCreditProblems(people)
const pub = JSON.parse(fs.readFileSync(path.join(root, 'public/data/people.json'), 'utf8')).people
for (const p of pub) {
  if (!p.ai) continue
  if (AI_PHOTO_REFERENCE_IDS.has(p.id) && String(p.credit || '').trim() !== AI_PHOTO_REFERENCE_CREDIT) {
    problems.push(`public/data/people.json ${p.id}: credit "${p.credit}"`)
  }
}
if (problems.length) {
  console.error(`test-ai-photo-reference-credit: ${problems.length} problem(s):`)
  for (const p of problems) console.error(`  ${p}`)
  process.exit(1)
}
console.log(`test-ai-photo-reference-credit: ok (${[...AI_PHOTO_REFERENCE_IDS].join(', ')})`)
