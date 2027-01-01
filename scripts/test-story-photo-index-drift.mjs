#!/usr/bin/env node
// The generators must keep intentionally omitted index photos out, preserve Smith's fit,
// and retain the existing order of story-photos.json. Runs in an isolated copy.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'story-photo-index-'))
const G = 'gaitskill-mounds-engraved-tablets'
const R = 'robbins-mounds-boone-county'
const S = 'col-james-smith-captive-scout-and-cane-ridge-elder'
const at = (rel) => path.join(tmp, rel)
const read = (rel) => JSON.parse(fs.readFileSync(at(rel), 'utf8'))
const write = (rel, data) => fs.writeFileSync(at(rel), JSON.stringify(data, null, 2) + '\n')
const run = (script) => execFileSync(process.execPath, [at('scripts/' + script)], { cwd: tmp, stdio: 'pipe' })

try {
  for (const dir of ['scripts', 'src']) fs.cpSync(path.join(ROOT, dir), at(dir), { recursive: true })
  if (fs.existsSync(path.join(ROOT, 'package.json'))) fs.copyFileSync(path.join(ROOT, 'package.json'), at('package.json'))
  if (fs.existsSync(path.join(ROOT, 'node_modules'))) fs.symlinkSync(path.join(ROOT, 'node_modules'), at('node_modules'))
  if (fs.existsSync(path.join(ROOT, 'data'))) fs.symlinkSync(path.join(ROOT, 'data'), at('data'))
  fs.mkdirSync(at('public/content'), { recursive: true })
  const writable = new Set(['stories', 'stories.json', 'story-photos.json', 'home-preview.json'])
  for (const name of fs.readdirSync(path.join(ROOT, 'public'))) {
    if (name !== 'content') fs.symlinkSync(path.join(ROOT, 'public', name), at('public/' + name))
  }
  for (const name of fs.readdirSync(path.join(ROOT, 'public/content'))) {
    const src = path.join(ROOT, 'public/content', name)
    if (writable.has(name)) fs.cpSync(src, at('public/content/' + name), { recursive: true })
    else fs.symlinkSync(src, at('public/content/' + name))
  }

  // Standalone photo indexing must derive Smith's containment even if the source story omits it.
  const smith = read(`public/content/stories/${S}.json`)
  delete smith.photo.fit
  write(`public/content/stories/${S}.json`, smith)
  const before = read('public/content/story-photos.json')

  for (const mode of ['build-stories', 'build-home-preview']) {
    run(mode + '.mjs')
    const index = read('public/content/stories.json')
    const row = (slug) => index.stories.find((s) => s.slug === slug)
    assert.equal(row(G).photo, undefined, `${mode}: Gaitskill stays out of stories.json`)
    assert.equal(row(S).photo.fit, 'contain', `${mode}: Smith keeps fit contain`)
    assert.deepEqual(row(R).photo, read(`public/content/stories/${R}.json`).photo, `${mode}: Robbins story index entry remains`)
    if (mode === 'build-home-preview') {
      const photos = read('public/content/story-photos.json')
      assert.equal(Object.hasOwn(photos.bySlug, G), false, 'Gaitskill stays out of bySlug')
      assert.equal(Object.hasOwn(photos.byHistoryId, 'gaitskill-mound'), false, 'Gaitskill stays out of byHistoryId')
      assert.equal(Object.hasOwn(photos.byHistoryId, 'robbins-mounds'), false, 'Robbins stays out of byHistoryId')
      assert.ok(photos.bySlug[R], 'Robbins remains in bySlug')
      assert.equal(photos.bySlug[S].photo.fit, 'contain')
      assert.equal(photos.byHistoryId['col-james-smith-cane-ridge-bourbon-1788-1812'].photo.fit, 'contain')
      for (const k of ['bySlug', 'byHistoryId']) {
        assert.deepEqual(Object.keys(photos[k]), Object.keys(before[k]), `${k} keeps its existing order`)
        assert.deepEqual(photos[k], before[k], `${k} content is unchanged`)
      }
      assert.equal(photos.generatedAt, before.generatedAt, 'unchanged photo index keeps generatedAt')
    }
  }

  // A newly added photo is still indexed and appended after existing entries.
  const added = read(`public/content/stories/${R}.json`)
  added.slug = 'aaa-new-photo-index-test'
  added.title = 'New photo index test'
  write('public/content/stories/aaa-new-photo-index-test.json', added)
  run('build-stories.mjs')
  run('build-home-preview.mjs')
  const after = read('public/content/story-photos.json')
  assert.deepEqual(Object.keys(after.bySlug), [...Object.keys(before.bySlug), added.slug])
  assert.deepEqual(read(`public/content/stories/${G}.json`).photo, JSON.parse(fs.readFileSync(path.join(ROOT, `public/content/stories/${G}.json`), 'utf8')).photo, 'source story photo remains on the story page')
  console.log('test-story-photo-index-drift: OK')
} finally {
  fs.rmSync(tmp, { recursive: true, force: true })
}
