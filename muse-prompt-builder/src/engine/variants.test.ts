import { describe, expect, it } from 'vitest'
import { applyPreset } from '../data/presets'
import type { FormState } from '../data/types'
import { buildPrompt } from './buildPrompt'
import { sampleUgc } from './fixtures'
import { VARIANT_AXES, axisChoices, buildTestSheet, buildVariants, currentLabel, diffLines, type VariantAxis } from './variants'

/** The form minus the fields an axis is allowed to change. */
function outside(s: FormState, axis: VariantAxis) {
  const c = structuredClone(s) as Partial<FormState> & Record<string, unknown>
  const strip: Record<VariantAxis, (x: typeof c) => void> = {
    outputMode: (x) => delete x.outputMode,
    tone: (x) => void (x.performance = { ...x.performance!, tone: null }),
    delivery: (x) => void (x.performance = { ...x.performance!, delivery: [] }),
    movement: (x) => void (x.camera = { ...x.camera!, movement: null }),
    ending: (x) => delete x.ending,
    realism: (x) => delete x.realism,
    musicMode: (x) => void (x.audio = { ...x.audio!, musicMode: 'none' }),
  }
  strip[axis](c)
  return c
}

describe('buildVariants', () => {
  const base = sampleUgc() // detailed, with dialogue, so every axis can change the prompt

  for (const axis of VARIANT_AXES) {
    it(`${axis}: variants change only that setting, and every prompt differs from A`, () => {
      const keys = axisChoices(base, axis).map((c) => c.key)
      expect(keys.length, axis).toBeGreaterThan(0)
      const variants = buildVariants(base, axis, keys)
      expect(variants[0].state).toBe(base)
      expect(variants.length).toBe(Math.min(4, keys.length + 1))
      expect(variants.map((v) => v.letter)).toEqual(['A', 'B', 'C', 'D'].slice(0, variants.length))
      for (const v of variants.slice(1)) {
        expect(outside(v.state, axis), `${axis} ${v.letter}`).toEqual(outside(base, axis))
        expect(v.result.prompt, `${axis} ${v.letter}`).not.toBe(variants[0].result.prompt)
      }
      expect(variants[0].label).toEqual(currentLabel(base, axis))
    })
  }

  it('offers only alternatives that change the prompt', () => {
    const concise = { ...sampleUgc(), outputMode: 'concise' as const }
    expect(axisChoices(concise, 'tone')).toEqual([]) // concise mode does not write the acting tone
    const silent = applyPreset('danceTrend') // no dialogue: delivery is not written
    expect(axisChoices(silent, 'delivery')).toEqual([])
    const a = buildPrompt(base).prompt
    for (const axis of VARIANT_AXES) {
      for (const c of axisChoices(base, axis)) expect(buildVariants(base, axis, [c.key])[1].result.prompt).not.toBe(a)
    }
  })

  it('replaces pace and volume independently and toggles breaths', () => {
    const labels = axisChoices(base, 'delivery').map((c) => c.label.en)
    expect(labels).toContain('− Fillers and breaths') // on in the UGC preset
    const [, slow, quiet] = buildVariants(base, 'delivery', ['slow', 'quiet'])
    expect(slow.state.performance.delivery).toEqual(['normalVolume', 'fillers', 'slow'])
    expect(quiet.state.performance.delivery).toEqual(['casualPace', 'fillers', 'quiet'])
    expect(quiet.label.en).toBe('Low and quiet')
  })

  it('ignores unknown keys and keeps at most four variants', () => {
    const keys = ['nope', ...axisChoices(base, 'ending').map((c) => c.key)]
    expect(buildVariants(base, 'ending', keys)).toHaveLength(4)
    expect(buildVariants(base, 'ending', ['nope'])).toHaveLength(1)
  })
})

describe('diffLines', () => {
  it('marks lines that are new or changed in B', () => {
    expect(diffLines('a\nb\nc', 'a\nB\nc')).toEqual([
      { text: 'a', changed: false },
      { text: 'B', changed: true },
      { text: 'c', changed: false },
    ])
    expect(diffLines('a\nc', 'a\nb\nc').map((l) => l.changed)).toEqual([false, true, false])
    expect(diffLines('a\nb\nc', 'a\nc').map((l) => l.changed)).toEqual([false, false])
  })
  it('handles equal and empty texts', () => {
    expect(diffLines('x\ny', 'x\ny').every((l) => !l.changed)).toBe(true)
    expect(diffLines('', '')).toEqual([])
    expect(diffLines('', 'a')).toEqual([{ text: 'a', changed: true }])
    expect(diffLines('a', '')).toEqual([])
  })
})

describe('buildTestSheet', () => {
  it('lists the setup, each variant, the generation seconds and a score table', () => {
    const base = sampleUgc()
    const variants = buildVariants(base, 'outputMode', ['concise'])
    const sheet = buildTestSheet(variants, { ko: '출력 길이', en: 'Output length' }, 'ko', 2)
    expect(sheet).toContain('길이 10초, 비율 9:16')
    expect(sheet).toContain('@Image1 Mina (인물/캐릭터), @Image2 the lip oil (제품)')
    expect(sheet).toContain('## A: 출력 길이 = 상세 (지금 설정)')
    expect(sheet).toContain('## B: 출력 길이 = 간결')
    expect(sheet).toContain('변형 2개 × 2회 × 10초 = 40초')
    expect(sheet).toContain('| 항목 | A-1 | A-2 | B-1 | B-2 |')
    for (const item of ['순서', '일관성', '대사', '소리', '결함', '자연스러움', '올릴 만한가']) expect(sheet).toContain(`| ${item} |`)
    expect(sheet).toContain(variants[1].result.prompt)
    const en = buildTestSheet(variants, { ko: '출력 길이', en: 'Output length' }, 'en', 4)
    expect(en).toContain('2 variants × 4 takes × 10 s = 80 s')
    expect(en).toContain('| Item | A-1 | A-2 | A-3 | A-4 | B-1 |')
  })
})

it('does not offer a silent variant that conflicts with the active voice', () => {
  const s = sampleUgc()
  s.references.push({ id: 'v', role: 'voice', name: 'Mina', note: '' })
  const choices = axisChoices(s, 'musicMode')
  expect(choices.map((c) => c.key)).toEqual(['music'])
  expect(buildVariants(s, 'musicMode', ['silentVideo'])).toHaveLength(1)
})
