import { describe, expect, it } from 'vitest'
import { PRESETS, applyPreset } from '../data/presets'
import type { FormState } from '../data/types'
import { buildPrompt } from './buildPrompt'
import { sampleAnimeMv, sampleUgc } from './fixtures'
import { MAX_SHARE_TEXT, createShareFragment, decodeShareState, readShareFragment, sanitizeState } from './share'

/**
 * Every field set away from its default. `satisfies FormState` means a new field
 * breaks compilation here until it is added, and the round trip below then fails
 * until sanitizeState copies it.
 */
const everyField = (): FormState =>
  ({
    presetId: 'productAd',
    format: { ratio: '4:3', duration: 17, continuous: false },
    situation: 'A product moment "with quotes", emoji 🎬 and 한글',
    references: [
      { id: 'a', role: 'product', name: 'the can', note: 'pale yellow' },
      { id: 'b', role: 'screen', name: 'the phone screen', note: '' },
      { id: 'c', role: 'lastFrame', name: '', note: 'kept in state' },
      { id: 'd', role: 'motion', name: 'the dance', note: '' },
      { id: 'e', role: 'voice', name: 'Mina', note: '' },
    ],
    hideSheetLayout: true,
    scene: { location: 'a rooftop', timeOfDay: 'goldenHour', weather: 'windy', lighting: 'hardSun', colorTemp: 'warm', mood: 'playful' },
    pov: 'friendFilming',
    camera: { shotSize: 'productCloseUp', angle: 'low', movement: 'followsLate', lens: null, phoneTexture: ['autofocusHunt', 'motionBlur'] },
    style: { visual: 'commercial', color: 'teal', texture: 'filmGrain' },
    timeline: [
      { id: 'x', start: 0, end: 3.3, action: 'Close on the can', expression: 'calm', speaker: 'Mina', line: '안녕!' },
      { id: 'y', start: 3.3, end: 17, action: 'She pours', expression: '', speaker: '', line: 'Cheers.' },
    ],
    performance: { emotion: 'giddy', delivery: ['quiet', 'fillers'], tone: 'deadpan' },
    voice: { language: 'enUK', description: 'warm, low' },
    realism: true,
    onScreenText: [
      { id: 't', text: 'Bright by nature.', surface: 'the end card', from: 9.5 },
      { id: 'u', text: 'SALE', surface: '', from: null },
    ],
    audio: { sfx: 'ice clinks', musicMode: 'music', genre: 'cityPop', bpm: 96, musicMood: 'breezy', syncCutsToBeat: true, musicFromStart: false },
    ending: 'loop',
    exclusions: { standard: ['watermark', 'captions'], custom: 'in a blue shirt' },
    outputMode: 'concise',
  }) satisfies FormState

/** State without the ids that are regenerated on load. */
const withoutIds = (s: FormState) => ({
  ...s,
  references: s.references.map(({ id: _id, ...r }) => r),
  timeline: s.timeline.map(({ id: _id, ...b }) => b),
  onScreenText: s.onScreenText.map(({ id: _id, ...t }) => t),
})

async function roundTrip(state: FormState): Promise<FormState | null> {
  const link = await createShareFragment(state)
  if (!link.ok) throw new Error('no link')
  return decodeShareState(readShareFragment(`#${link.fragment}`)!)
}

describe('share links', () => {
  it('round-trips every field, the samples and every preset', async () => {
    const states: [string, FormState][] = [
      ['everyField', everyField()],
      ['sampleUgc', sampleUgc()],
      ['sampleAnimeMv', sampleAnimeMv()],
      ...PRESETS.map((p) => [p.id, applyPreset(p.id)] as [string, FormState]),
    ]
    for (const [name, state] of states) {
      const back = await roundTrip(state)
      expect(back && withoutIds(back), name).toEqual(withoutIds(state)) // preset hints come back too
      expect(buildPrompt(back!).prompt, name).toBe(buildPrompt(state).prompt)
    }
  })

  it('writes a versioned, URL-safe fragment', async () => {
    const link = await createShareFragment(sampleUgc())
    expect(link.ok && link.fragment).toMatch(/^s=1\.[A-Za-z0-9_-]+$/)
    expect(link.ok && link.fragment.length).toBeLessThan(2000)
  })

  it('gives new ids on load', async () => {
    const back = (await roundTrip(sampleUgc()))!
    expect(back.references.map((r) => r.id)).not.toEqual(['r1', 'r2'])
    expect(new Set(back.timeline.map((b) => b.id)).size).toBe(back.timeline.length)
  })

  it('refuses a link that would cut text rather than shorten it', async () => {
    const s = sampleUgc()
    s.situation = 'x'.repeat(MAX_SHARE_TEXT + 1)
    expect(await createShareFragment(s)).toEqual({ ok: false, reason: 'tooLong' })
    s.situation = 'x'.repeat(MAX_SHARE_TEXT)
    expect((await createShareFragment(s)).ok).toBe(true)
  })

  it('only reads #s= fragments', () => {
    expect(readShareFragment('#s=1.abc')).toBe('1.abc')
    expect(readShareFragment('#preview')).toBeNull()
    expect(readShareFragment('')).toBeNull()
  })
})

describe('decodeShareState rejects malformed links', () => {
  const deflate = async (text: string) => {
    const buf = await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()
    let binary = ''
    for (const b of new Uint8Array(buf)) binary += String.fromCharCode(b)
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }

  it('returns null for bad versions, encodings and payloads', async () => {
    const good = (await createShareFragment(sampleUgc())) as { ok: true; fragment: string }
    const payload = good.fragment.slice('s=1.'.length)
    for (const bad of ['', '1', '1.', '2.' + payload, '1.***', '1.' + payload.slice(0, 20), '1.' + payload + '!']) {
      expect(await decodeShareState(bad), bad.slice(0, 12)).toBeNull()
    }
    for (const json of ['not json', '[]', 'null', '42', '"text"']) {
      expect(await decodeShareState('1.' + (await deflate(json))), json).toBeNull()
    }
  })

  it('refuses payloads that inflate past the size limit', async () => {
    const huge = JSON.stringify({ situation: 'a'.repeat(200_000) })
    const packed = await deflate(huge)
    expect(packed.length).toBeLessThan(2000) // small link, big content
    expect(await decodeShareState('1.' + packed)).toBeNull()
  })
})

describe('sanitizeState', () => {
  it('keeps known values and replaces unknown or out-of-range ones with defaults', () => {
    const s = sanitizeState({
      presetId: 'nope',
      format: { ratio: '2:1', duration: 999, continuous: 'yes' },
      situation: 42,
      references: [{ role: 'villain', name: 'x' }, { role: 'character', name: 'Mina', note: ['x'] }, 'junk'],
      scene: { timeOfDay: 'midnight', lighting: 'window' },
      pov: 'drone',
      camera: { phoneTexture: ['motionBlur', 'motionBlur', 'laser', 7] },
      timeline: [{ start: -5, end: Number.NaN, action: 'a' }, null],
      voice: { language: 'klingon' },
      onScreenText: { text: 'not a list' },
      audio: { musicMode: 'loud', bpm: 9000, genre: 'lofi' },
      ending: 'explosion',
      outputMode: 'tiny',
      extra: { anything: true },
    })!
    expect(s.presetId).toBeNull()
    expect(s.format).toEqual({ ratio: '9:16', duration: 30, continuous: true })
    expect(s.situation).toBe('')
    expect(s.references).toEqual([{ id: expect.any(String), role: 'character', name: 'Mina', note: '' }])
    expect(s.scene).toMatchObject({ timeOfDay: null, lighting: 'window' })
    expect(s.pov).toBe('proppedPhone')
    expect(s.camera.phoneTexture).toEqual(['motionBlur'])
    expect(s.timeline).toHaveLength(2)
    expect(s.timeline[0]).toMatchObject({ start: 0, end: 0, action: 'a' })
    expect(s.voice.language).toBeNull()
    expect(s.onScreenText).toEqual([])
    expect(s.audio).toMatchObject({ musicMode: 'none', bpm: 220, genre: 'lofi' })
    expect(s.ending).toBeNull()
    expect(s.outputMode).toBe('detailed')
    expect(s).not.toHaveProperty('extra')
  })

  it('caps text and list lengths', () => {
    const s = sanitizeState({
      situation: 'y'.repeat(MAX_SHARE_TEXT * 3),
      references: Array.from({ length: 50 }, () => ({ role: 'character', name: 'P' })),
      timeline: Array.from({ length: 100 }, () => ({ start: 0, end: 1 })),
      onScreenText: Array.from({ length: 100 }, () => ({ text: 'x' })),
    })!
    expect(s.situation).toHaveLength(MAX_SHARE_TEXT)
    expect(s.references).toHaveLength(30)
    expect(s.timeline).toHaveLength(30)
    expect(s.onScreenText).toHaveLength(20)
  })

  it('returns null for non-objects', () => {
    for (const raw of [null, undefined, 3, 'x', [], true]) expect(sanitizeState(raw)).toBeNull()
  })

  it('always yields a state the engine can build, whatever the input', () => {
    let seed = 7
    const rand = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31)
    const junk = (depth: number): unknown => {
      const r = rand()
      if (depth > 3 || r < 0.2) return [null, true, -1, 1e9, Number.NaN, '', 'x', 'character', 'music', '9:16'][Math.floor(rand() * 10)]
      if (r < 0.5) return Array.from({ length: Math.floor(rand() * 4) }, () => junk(depth + 1))
      const keys = ['presetId', 'format', 'references', 'timeline', 'onScreenText', 'audio', 'role', 'start', 'end', 'text', 'from', 'duration', 'bpm', 'musicMode']
      return Object.fromEntries(Array.from({ length: Math.floor(rand() * 6) }, () => [keys[Math.floor(rand() * keys.length)], junk(depth + 1)]))
    }
    for (let i = 0; i < 300; i++) {
      const s = sanitizeState({ ...(junk(0) as object) })
      expect(s).not.toBeNull()
      expect(() => buildPrompt(s!)).not.toThrow()
    }
  })
})

it('retains multiline literal tags, inner quotes and spacing through sharing', async () => {
  const s = sampleUgc()
  s.timeline[0].line = '여기  "둘"\n@Audio7'
  s.onScreenText = [{ id: 'o', text: 'PINE  03\n@Video9', surface: 'the lid', from: null }]
  const restored = await roundTrip(s)
  const result = buildPrompt(restored!)
  expect(result.prompt).toContain(s.timeline[0].line)
  expect(result.prompt).toContain(s.onScreenText[0].text)
  expect(result.warnings.map((w) => w.code)).not.toContain('missingReference')
})
