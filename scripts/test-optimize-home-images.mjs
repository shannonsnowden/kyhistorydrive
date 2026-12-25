#!/usr/bin/env node
import assert from 'node:assert/strict'
import { isWidthsOk } from './optimize-home-images.mjs'

// 1. Leitch's Station bug: joined avif+webp has [620, 620] (1 unique width), target [480, 620] -> must return false so 480/620 is generated.
assert.equal(isWidthsOk([620, 620], [480, 620], 620, true), false, 'single unique width 620 must not satisfy [480, 620]')

// 2. John Adair / Kaskaskia: existing wider variants [800, 1280] (2 unique widths) when rotated to highlight card [480, 720] -> keep 800/1280.
assert.equal(isWidthsOk([800, 1280, 800, 1280], [480, 720], 1280, true), true, 'existing 800/1280 wider variants should be kept on highlight card rotation')

// 3. Exact match: [480, 720] for [480, 720] -> keep.
assert.equal(isWidthsOk([480, 720, 480, 720], [480, 720], 1280, true), true, 'exact highlight card widths should be kept')

// 4. Narrower existing variants [480, 720] when hero target [800, 1280] is requested -> must regenerate.
assert.equal(isWidthsOk([480, 720, 480, 720], [800, 1280], 1280, false), false, 'narrower variants must not satisfy hero target [800, 1280]')

// 5. Single-width target [480] with single unique width [480, 480] -> keep.
assert.equal(isWidthsOk([480, 480], [480], 480, true), true, 'single-width target satisfied by single unique width')

console.log('test-optimize-home-images: OK (5 cases passed)')
