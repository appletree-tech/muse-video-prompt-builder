import { describe, expect, it } from 'vitest'
import { emptyFormState } from '../data/defaults'
import { PRESETS, applyPreset } from '../data/presets'
import type { Beat, FormState } from '../data/types'
import { buildPrompt } from './buildPrompt'
import { estimateSpeechSeconds } from './checks'
import { sampleUgc } from './fixtures'
import { WARNING_DEFS, type WarningCode } from './warnings'

const warningsOf = (s: FormState) => buildPrompt(s).warnings
const codes = (s: FormState) => warningsOf(s).map((w) => w.code)
const messageOf = (s: FormState, code: WarningCode) => warningsOf(s).find((w) => w.code === code)?.message.en ?? ''
const beat = (start: number, end: number, fields: Partial<Beat> = {}): Beat => ({
  id: `${start}`,
  start,
  end,
  action: '',
  expression: '',
  speaker: '',
  line: '',
  ...fields,
})

describe('estimateSpeechSeconds', () => {
  it('reads the validated lines as fitting their beats', () => {
    // Validation runs A and E (docs/validation-kit.md): every line was spoken in full.
    const validated: [string, number][] = [
      ['잠깐만, 이거 진짜 말해야 돼.', 2],
      ['하나도 안 끈적이는데 하루 종일 가.', 5],
      ['링크는 프로필에. 안녕!', 3],
      ['…너 언제 왔어?', 7],
      ['이건 그냥 가져가.', 4],
    ]
    for (const [line, seconds] of validated) expect(estimateSpeechSeconds(line), line).toBeLessThan(seconds)
  })

  it('counts words for Latin script and characters for CJK', () => {
    expect(estimateSpeechSeconds('Then order something else.')).toBeCloseTo(1.6, 1)
    expect(estimateSpeechSeconds('ちょっと待って')).toBeCloseTo(1, 0)
    expect(estimateSpeechSeconds('')).toBe(0)
  })
})

describe('research checks', () => {
  it('lineTooLongForBeat: a line that cannot be said in its beat', () => {
    const s = sampleUgc()
    expect(codes(s)).not.toContain('lineTooLongForBeat')
    s.timeline[0].line =
      'Okay so I have to tell you about this lip oil because I have been using it every single day for a whole week and honestly'
    expect(codes(s)).toContain('lineTooLongForBeat')
    expect(messageOf(s, 'lineTooLongForBeat')).toContain('beat 1 takes about 10.4s to say, but the beat is 2s')
    expect(buildPrompt(s).prompt).toContain('every single day') // the line itself is kept as written
    s.timeline[0].line = '오늘 진짜 대박 소식이 있는데요 제가 이번에 새로 나온 립오일을 일주일 동안 써 봤거든요'
    s.timeline[0].end = 3
    s.timeline[1].start = 3
    expect(codes(s)).toContain('lineTooLongForBeat')
    s.timeline[0].line = 'ちょっと待って、これ本当に言わなきゃ。'
    s.timeline[0].end = 2
    s.timeline[1].start = 2
    expect(codes(s)).toContain('lineTooLongForBeat')
    s.audio.musicMode = 'silentVideo' // lines are dropped, nothing to time
    expect(codes(s)).not.toContain('lineTooLongForBeat')
  })

  it('longClip: a long clip without dialogue', () => {
    const s = applyPreset('danceTrend')
    s.timeline[0].action = 'She steps back'
    s.format.duration = 30
    expect(codes(s)).toContain('longClip')
    s.format.duration = 20
    expect(codes(s)).not.toContain('longClip')
    const talk = sampleUgc()
    talk.format.duration = 25
    expect(codes(talk)).toContain('dialogueTooLong')
    expect(codes(talk)).not.toContain('longClip')
  })

  it('timelineGap and timelineLateStart: unplanned stretches', () => {
    const s = emptyFormState()
    s.timeline = [beat(0, 2, { action: 'She steps back' }), beat(5, 8, { action: 'She claps' }), beat(8, 10)]
    expect(codes(s)).toContain('timelineGap')
    expect(messageOf(s, 'timelineGap')).toContain('between 2s and 5s')
    expect(codes(s)).not.toContain('timelineLateStart')
    s.timeline = [beat(2, 4, { action: 'a' }), beat(4, 10, { action: 'b' })]
    expect(codes(s)).toContain('timelineLateStart')
    expect(codes(s)).not.toContain('timelineGap')
    s.timeline = [beat(2, 4), beat(7, 10)] // nothing written yet: no nagging
    expect(codes(s)).not.toContain('timelineGap')
    expect(codes(s)).not.toContain('timelineLateStart')
    for (const p of PRESETS) expect(codes(applyPreset(p.id))).not.toContain('timelineGap')
  })

  it('beatOrder: a beat that starts before the one above it', () => {
    const s = emptyFormState()
    s.timeline = [beat(0, 3, { action: 'a' }), beat(5, 8, { action: 'b' }), beat(3, 5, { action: 'c' })]
    expect(codes(s)).toContain('beatOrder')
    expect(messageOf(s, 'beatOrder')).toContain('Beat 3')
    s.timeline = [beat(0, 3, { action: 'a' }), beat(3, 5, { action: 'c' }), beat(5, 8, { action: 'b' })]
    expect(codes(s)).not.toContain('beatOrder')
  })

  it('manyReferences and groupPositions: crowded reference lists', () => {
    const people = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `r${i}`, role: 'character' as const, name: `P${i}`, note: '' }))
    const s = emptyFormState()
    s.references = people(10)
    expect(codes(s)).not.toContain('manyReferences')
    s.references = people(11)
    expect(codes(s)).toContain('manyReferences')
    s.references = people(21)
    expect(codes(s)).toEqual(expect.arrayContaining(['tooManyReferences']))
    expect(codes(s)).not.toContain('manyReferences')
    s.references = people(2)
    expect(codes(s)).not.toContain('groupPositions')
    s.references = people(3)
    expect(codes(s)).toContain('groupPositions')
  })

  it('productionNote: editing notes in described text, never in quoted lines', () => {
    const s = sampleUgc()
    expect(codes(s)).not.toContain('productionNote')
    s.situation = 'She talks to camera. Music will be added later in post, narration goes here'
    expect(codes(s)).toContain('productionNote')
    expect(messageOf(s, 'productionNote')).toContain('"added later", "in post", "narration goes"')
    expect(buildPrompt(s).prompt).toContain('narration goes here') // flagged, not rewritten
    s.situation = ''
    s.audio.sfx = '효과음은 나중에 넣을게요'
    expect(codes(s)).toContain('productionNote')
    s.audio.sfx = ''
    s.timeline[2].line = 'I will add it later, bye!'
    expect(codes(s)).not.toContain('productionNote')
  })

  it('layoutWords: previs vocabulary that makes people look like mannequins', () => {
    const s = emptyFormState()
    s.references = [{ id: 'r', role: 'character', name: 'the mannequin render', note: '' }]
    expect(codes(s)).toContain('layoutWords')
    expect(messageOf(s, 'layoutWords')).toContain('"mannequin", "render"')
    s.references[0].name = 'the dancer'
    s.situation = 'She refuses to surrender'
    expect(codes(s)).not.toContain('layoutWords')
    s.situation = '마네킹처럼 서 있다가 움직인다'
    expect(codes(s)).toContain('layoutWords')
  })

  it('talkingHeadLength: a talking-head prompt past about 250 words', () => {
    const s = sampleUgc() // detailed, about 310 words
    expect(codes(s)).toContain('talkingHeadLength')
    expect(codes({ ...s, outputMode: 'concise' })).not.toContain('talkingHeadLength')
    expect(codes({ ...s, presetId: 'cinematicActing' })).not.toContain('talkingHeadLength')
  })

  it('adds no warn or error level warnings to any preset default', () => {
    for (const p of PRESETS) {
      expect(warningsOf(applyPreset(p.id)).filter((w) => w.level !== 'info'), p.id).toEqual([])
    }
  })
})

describe('warning definitions', () => {
  const params = { index: 2, count: 3, duration: 12, length: 33000, end: 8, rest: 2, from: 2, to: 5, start: 2, need: 3, have: 2, words: 300, phrases: '"x"', size: '720×1280', tag: '@Audio1', name: 'Mina' }
  for (const [code, def] of Object.entries(WARNING_DEFS)) {
    it(`${code}: both locales and a source`, () => {
      const m = def.message({ ...params, optionKo: 'x', optionEn: 'x', styleKo: 'x', styleEn: 'x', endingKo: 'x', endingEn: 'x', scriptKo: 'x', scriptEn: 'x', languageKo: 'x', languageEn: 'x', prompt: 'x' })
      expect(m.ko.trim()).not.toBe('')
      expect(m.en.trim()).not.toBe('')
      expect(`${m.ko} ${m.en}`).not.toContain('undefined')
      expect(def.source.ko.trim()).not.toBe('')
      expect(def.source.en.trim()).not.toBe('')
    })
  }

  it('every emitted warning carries its source', () => {
    const s = sampleUgc()
    s.audio.musicMode = 'silentVideo'
    s.format.duration = 25
    for (const w of buildPrompt(s).warnings) expect(w.source).toEqual(WARNING_DEFS[w.code].source)
  })
})
