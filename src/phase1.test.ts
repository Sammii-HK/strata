// Phase 1 release guard: only these new packs are sold; every other preview
// stays coming soon on iPhone until its own phase (docs/PHASES.md).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const src = readFileSync(new URL('./catalogue.ts', import.meta.url), 'utf8')
const entries = [...src.matchAll(/\{\n\s+id: '([a-z]+)',[\s\S]*?\n  \},/g)].map((m) => ({ id: m[1], preview: /\n\s+preview: true,/.test(m[0]) }))
const byId = Object.fromEntries(entries.map((e) => [e.id, e.preview]))

test('phase 1 packs are sellable (no preview flag)', () => {
  assert.equal(byId.elements, false)
  assert.equal(byId.glyphs, false)
})

test('later-phase packs stay previews', () => {
  for (const id of ['etymos', 'starstories', 'feastdays', 'calendarium', 'lunar']) assert.equal(byId[id], true, id)
})
