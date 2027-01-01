/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { parseReferenceImport, referenceImportSchema } from './referenceImport'
import { emptyFormState } from '../data/defaults'
import { CATALOGS } from '../data/options'
import { buildPrompt } from './buildPrompt'
import { readFileSync } from 'node:fs'

const good = () => ({
  schemaVersion: 1,
  state: {
    format: { ratio: '9:16', duration: 10, continuous: true },
    pov: 'proppedPhone',
    scene: { location: 'small apartment', lighting: 'practicalRoom' },
    camera: { angle: 'eyeLevel', movement: 'static' },
    timeline: [{ start: 0, end: 10, action: 'She smiles and opens the bottle', line: '안녕하세요.' }],
    audio: { musicMode: 'none' },
  },
  reviewNotes: ['Lens unknown'],
})
const parse = (value: unknown) => parseReferenceImport(JSON.stringify(value))

describe('reference video JSON import', () => {
  it('fills the real form, regenerates ids, preserves Unicode and creates a prompt', () => {
    const a = parse(good())
    const b = parse(good())
    expect(a.ok && b.ok).toBe(true)
    if (!a.ok || !b.ok) return
    expect(a.state.format).toEqual(good().state.format)
    expect(a.state.scene.location).toBe('small apartment')
    expect(a.state.timeline[0].id).not.toBe(b.state.timeline[0].id)
    expect(a.state.timeline[0].line).toBe('안녕하세요.')
    expect(a.state.references).toEqual([])
    expect(a.state.camera.lens).toBeNull()
    expect(a.reviewNotes).toEqual(['Lens unknown'])
    expect(buildPrompt(a.state).prompt).toContain('안녕하세요.')
    expect(buildPrompt(a.state).prompt).toContain('She smiles and opens the bottle')
    expect(buildPrompt(a.state).prompt).not.toContain('Lens unknown')
  })
  it('rejects invalid version, invalid input, unknown keys, and malformed JSON without coercion', () => {
    expect(parse({ ...good(), schemaVersion: 2 }).ok).toBe(false)
    expect(parse({ ...good(), state: { ...good().state, pov: 'made-up' } }).ok).toBe(false)
    expect(parse({ ...good(), state: { ...good().state, format: { ...good().state.format, duration: 31 } } }).ok).toBe(false)
    expect(parse({ ...good(), state: { ...good().state, camera: { angle: 'invented' } } }).ok).toBe(false)
    expect(parse({ ...good(), state: { ...good().state, unexpected: true } }).ok).toBe(false)
    expect(parseReferenceImport('{').ok).toBe(false)
    expect(parseReferenceImport(' '.repeat(65537)).ok).toBe(false)
    expect(parseReferenceImport(JSON.stringify(good()).replace('"pov":', '"__proto__":{},"pov":')).ok).toBe(false)
  })
  it('rejects overlapping, out-of-range or inverted beats, and conflicts in delivery', () => {
    const s = good()
    expect(parse({ ...s, state: { ...s.state, timeline: [{ start: 0, end: 11 }] } }).ok).toBe(false)
    expect(parse({ ...s, state: { ...s.state, timeline: [{ start: 5, end: 4 }] } }).ok).toBe(false)
    expect(parse({ ...s, state: { ...s.state, timeline: [{ start: 0, end: 6 }, { start: 5, end: 10 }] } }).ok).toBe(false)
    expect(parse({ ...s, state: { ...s.state, performance: { delivery: ['slow', 'rushed'] } } }).ok).toBe(false)
  })
  it('keeps the published contract in sync with the live form keys and option catalogs', () => {
    const fields = referenceImportSchema.properties.state.properties
    const defaults = emptyFormState()
    expect(Object.keys(fields).sort()).toEqual(Object.keys(defaults).sort())
    for (const key of Object.keys(defaults) as (keyof typeof defaults)[]) {
      const v = defaults[key]
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        expect(Object.keys(fields[key].properties ?? {}).sort()).toEqual(Object.keys(v).sort())
      }
    }
    expect(fields.camera.properties?.angle.enum).toEqual([...CATALOGS.angle.map(o => o.id), null])
    expect(JSON.parse(readFileSync(new URL('../../public/reference-import.schema.json', import.meta.url), 'utf8'))).toEqual(referenceImportSchema)
  })
})
