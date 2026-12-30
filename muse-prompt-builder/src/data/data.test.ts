import { describe, expect, it } from 'vitest'
import { CATALOGS, findOption, optionsForPov, type CatalogKey } from './options'
import { PRESETS, applyPreset, splitTimeline } from './presets'
import { DURATION_MAX, DURATION_MIN, type FormState } from './types'

describe('catalogs', () => {
  for (const [key, options] of Object.entries(CATALOGS)) {
    it(`${key}: unique ids, both locales, non-empty prompt`, () => {
      const ids = options.map((o) => o.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const o of options) {
        expect(o.label.ko.trim()).not.toBe('')
        expect(o.label.en.trim()).not.toBe('')
        expect(o.prompt.trim()).not.toBe('')
      }
    })
  }
})

/** Every option id a form state points at, paired with its catalog. */
function referencedOptions(s: FormState): [CatalogKey, string][] {
  const out: [CatalogKey, string | null][] = [
    ['pov', s.pov],
    ['shotSize', s.camera.shotSize],
    ['angle', s.camera.angle],
    ['movement', s.camera.movement],
    ['lens', s.camera.lens],
    ['timeOfDay', s.scene.timeOfDay],
    ['weather', s.scene.weather],
    ['lighting', s.scene.lighting],
    ['colorTemp', s.scene.colorTemp],
    ['mood', s.scene.mood],
    ['visual', s.style.visual],
    ['color', s.style.color],
    ['texture', s.style.texture],
    ['tone', s.performance.tone],
    ['language', s.voice.language],
    ['genre', s.audio.genre],
    ['ending', s.ending],
    ...s.camera.phoneTexture.map((id) => ['phoneTexture', id] as [CatalogKey, string]),
    ...s.performance.delivery.map((id) => ['delivery', id] as [CatalogKey, string]),
    ...s.exclusions.standard.map((id) => ['exclusion', id] as [CatalogKey, string]),
  ]
  return out.filter((e): e is [CatalogKey, string] => e[1] !== null)
}

describe('presets', () => {
  it('offers the action-detail hint for the three movement-focused presets', () => {
    expect(PRESETS.filter((p) => p.recommendExpand).map((p) => p.id)).toEqual(['productAd', 'danceTrend', 'animeMv'])
  })

  it('has the five planned presets', () => {
    expect(PRESETS.map((p) => p.id)).toEqual([
      'ugcTalkingHead',
      'productAd',
      'danceTrend',
      'animeMv',
      'cinematicActing',
    ])
  })

  for (const preset of PRESETS) {
    describe(preset.id, () => {
      const state = applyPreset(preset.id)

      it('only references existing options', () => {
        for (const [key, id] of referencedOptions(state)) {
          expect(findOption(key, id), `${key}:${id}`).toBeDefined()
        }
      })

      it('camera options fit the chosen POV', () => {
        const checks: [CatalogKey, string | null][] = [
          ['movement', state.camera.movement],
          ['lens', state.camera.lens],
          ...state.camera.phoneTexture.map((id) => ['phoneTexture', id] as [CatalogKey, string]),
        ]
        for (const [key, id] of checks) {
          if (!id) continue
          const allowed = optionsForPov(key, state.pov).map((o) => o.id)
          expect(allowed, `${key}:${id} with ${state.pov}`).toContain(id)
        }
      })

      it('duration is within the model limits', () => {
        expect(state.format.duration).toBeGreaterThanOrEqual(DURATION_MIN)
        expect(state.format.duration).toBeLessThanOrEqual(DURATION_MAX)
      })

      it('timeline is contiguous from 0 to the duration', () => {
        const beats = state.timeline
        expect(beats.length).toBeGreaterThan(0)
        expect(beats[0].start).toBe(0)
        expect(beats[beats.length - 1].end).toBe(state.format.duration)
        for (let i = 1; i < beats.length; i++) expect(beats[i].start).toBe(beats[i - 1].end)
        for (const b of beats) {
          expect(b.end).toBeGreaterThan(b.start)
          expect(b.hint?.ko).toBeTruthy()
          expect(b.hint?.en).toBeTruthy()
        }
      })

      it('applyPreset returns independent copies', () => {
        const a = applyPreset(preset.id)
        const b = applyPreset(preset.id)
        a.camera.phoneTexture.push('x')
        a.exclusions.standard.push('x')
        a.onScreenText.forEach((t) => (t.text = 'x'))
        expect(b.camera.phoneTexture).not.toContain('x')
        expect(b.exclusions.standard).not.toContain('x')
        expect(b.onScreenText.map((t) => t.text)).not.toContain('x')
        expect(PRESETS.find((p) => p.id === preset.id)!.values.exclusions?.standard).not.toContain('x')
      })

      it('on-screen text rows get their own ids and fit the clip', () => {
        const a = applyPreset(preset.id)
        const b = applyPreset(preset.id)
        a.onScreenText.forEach((t, i) => {
          expect(t.id).toBeTruthy()
          expect(t.id).not.toBe(b.onScreenText[i].id)
          if (t.from !== null) expect(t.from).toBeLessThan(a.format.duration)
        })
      })
    })
  }
})

describe('product ad preset', () => {
  it('lays out an empty end card row for the last beat', () => {
    const s = applyPreset('productAd')
    expect(s.onScreenText).toEqual([{ id: expect.any(String), text: '', surface: 'the end card', from: 9 }])
    expect(s.timeline[s.timeline.length - 1].start).toBe(9)
  })
})

describe('splitTimeline', () => {
  it('covers the whole duration without gaps', () => {
    for (let d = DURATION_MIN; d <= DURATION_MAX; d++) {
      const beats = splitTimeline(d)
      expect(beats[0].start).toBe(0)
      expect(beats[beats.length - 1].end).toBe(d)
      for (let i = 1; i < beats.length; i++) expect(beats[i].start).toBe(beats[i - 1].end)
    }
  })
  it('uses about 3-second beats, capped at 6', () => {
    expect(splitTimeline(10)).toHaveLength(3)
    expect(splitTimeline(15)).toHaveLength(5)
    expect(splitTimeline(30)).toHaveLength(6)
    expect(splitTimeline(4)).toHaveLength(1)
  })
})
