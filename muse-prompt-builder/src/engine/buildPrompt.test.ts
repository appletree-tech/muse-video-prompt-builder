import { describe, expect, it } from 'vitest'
import { emptyFormState } from '../data/defaults'
import { PRESETS, applyPreset } from '../data/presets'
import type { FormState } from '../data/types'
import { buildExpandInstruction, buildPrompt, buildRefineInstruction, sentence } from './buildPrompt'

const codes = (s: FormState) => buildPrompt(s).warnings.map((w) => w.code)

/** UGC talking head, filled in the way a user would. */
export function sampleUgc(): FormState {
  const s = applyPreset('ugcTalkingHead')
  s.outputMode = 'detailed' // the preset defaults to concise
  s.situation = 'A real moment: she just got home and grabs her phone to tell her followers about a new lip oil'
  s.references = [
    { id: 'r1', role: 'character', name: 'Mina', note: '머리를 하나로 묶음' },
    { id: 'r2', role: 'product', name: 'the lip oil', note: '' },
  ]
  s.scene.location = 'a small lived-in studio apartment'
  s.timeline[0] = { ...s.timeline[0], action: 'Mina leans into the lens, holding the lip oil', line: '잠깐만, 이거 진짜 말해야 돼.' }
  s.timeline[1] = { ...s.timeline[1], action: 'She dabs it on her lower lip and presses her lips together', expression: 'Small surprised smile', line: '하나도 안 끈적여.' }
  s.timeline[2] = { ...s.timeline[2], action: 'She reaches toward the phone', line: '링크는 나중에, 안녕!' }
  return s
}

describe('detailed mode', () => {
  it('builds the sample UGC prompt in the planned block order', () => {
    const { prompt, attachOrder, warnings } = buildPrompt(sampleUgc())
    // Uncomment to eyeball output: console.log(prompt)
    const order = [
      'A 10-second vertical 9:16 video, one continuous shot with no cuts.',
      'A real moment:',
      'Keep Mina from @Image1 exactly as shown',
      'Setting:',
      'Camera:',
      '0–2s:',
      'Voice:',
      'Real skin texture',
      'No music.',
      'The recording stops mid-moment',
      'No captions or subtitles.',
      'References:',
    ]
    let last = -1
    for (const marker of order) {
      const at = prompt.indexOf(marker)
      expect(at, marker).toBeGreaterThan(last)
      last = at
    }
    expect(prompt).toContain('Mina: 머리를 하나로 묶음.')
    expect(prompt).toContain('Mina says: "잠깐만, 이거 진짜 말해야 돼."') // first character is the default speaker
    expect(prompt).toContain('Each line is spoken once')
    expect(prompt).toContain('speaking Korean')
    expect(prompt).not.toContain('No speech.')
    expect(prompt).not.toContain('No cuts.') // already in the format line
    expect(prompt).toContain('@Image1: Mina, identity and outfit.')
    expect(prompt).toContain('@Image2: the lip oil, product appearance.')
    expect(attachOrder.map((a) => a.tag)).toEqual(['@Image1', '@Image2'])
    expect(warnings.filter((w) => w.level !== 'info')).toEqual([])
  })

  it('never emits beat hints or production notes', () => {
    for (const p of PRESETS) {
      const { prompt } = buildPrompt(applyPreset(p.id))
      for (const beat of p.timeline) {
        expect(prompt).not.toContain(beat.hint.en)
        expect(prompt).not.toContain(beat.hint.ko)
      }
      expect(prompt).not.toMatch(/post-production|added later|in post/i)
    }
  })

  it('adds "No speech." when there is no dialogue', () => {
    const s = applyPreset('animeMv')
    expect(buildPrompt(s).prompt).toContain('No speech.')
  })

  it('uses the beat speaker, else the first character, else "They say"', () => {
    const s = sampleUgc()
    s.timeline[0].speaker = 'her roommate'
    expect(buildPrompt(s).prompt).toContain('Her roommate says: "잠깐만, 이거 진짜 말해야 돼."')
    s.references = []
    expect(buildPrompt(s).prompt).toContain('They say: "하나도 안 끈적여."')
  })

  it('does not double-quote lines the user already quoted', () => {
    const s = sampleUgc()
    s.timeline[0].line = '"Hello"'
    expect(buildPrompt(s).prompt).toContain('says: "Hello"')
    expect(buildPrompt(s).prompt).not.toContain('""')
  })

  it('emits on-screen text with the official lettering rule', () => {
    const s = applyPreset('productAd')
    s.onScreenText = [{ id: 't1', text: 'BRIGHTWATER', surface: 'the can label' }]
    const { prompt } = buildPrompt(s)
    expect(prompt).toContain('The can label reads exactly "BRIGHTWATER".')
    expect(prompt).toContain('Every other surface carries no writing.')
  })

  it('adds the sheet-hiding sentence only with a character or product reference', () => {
    const s = applyPreset('animeMv')
    expect(buildPrompt(s).prompt).not.toContain('grid lines')
    s.references = [{ id: 'r', role: 'character', name: 'Ririka', note: '' }]
    expect(buildPrompt(s).prompt).toContain('grid lines never appear')
  })

  it('falls back to a default reference name', () => {
    const s = emptyFormState()
    s.references = [{ id: 'r', role: 'place', name: '  ', note: '' }]
    expect(buildPrompt(s).prompt).toContain('The whole scene takes place in the room from @Image1.')
  })

  it('writes music details and beat sync', () => {
    const { prompt } = buildPrompt(applyPreset('animeMv'))
    expect(prompt).toContain('Music: kawaii future bass and electro pop, 160 BPM, playing from the first frame to the last.')
    const late = applyPreset('animeMv')
    late.audio.musicFromStart = false
    expect(buildPrompt(late).prompt).toContain('Music: kawaii future bass and electro pop, 160 BPM.')
    expect(prompt).toContain('Cuts and key moves land on the beat')
    expect(prompt).not.toContain('No music.')
  })

  it('starts beat sentences with a capital letter', () => {
    const s = emptyFormState()
    s.timeline = [{ id: 'b', start: 0, end: 2, action: 'she waves', expression: 'a confident grin', speaker: '', line: '' }]
    expect(buildPrompt(s).prompt).toContain('0–2s: She waves. A confident grin.')
  })

  it('formats fractional beat times', () => {
    const s = emptyFormState()
    s.timeline = [{ id: 'b', start: 0, end: 3.3, action: 'She waves', expression: '', speaker: '', line: '' }]
    expect(buildPrompt(s).prompt).toContain('0–3.3s: She waves.')
  })
})

describe('concise mode', () => {
  it('is shorter and keeps references, timed beats, dialogue and the ending', () => {
    const s = sampleUgc()
    const detailed = buildPrompt({ ...s, outputMode: 'detailed' }).prompt
    const concise = buildPrompt({ ...s, outputMode: 'concise' }).prompt
    expect(concise.length).toBeLessThan(detailed.length * 0.75)
    expect(concise).toContain('Mina from @Image1')
    expect(concise).toContain('Mina: 머리를 하나로 묶음.') // user notes are never dropped
    expect(concise).toContain('0–2s: Mina leans into the lens')
    expect(concise).toContain('Mina says: "하나도 안 끈적여."')
    expect(concise).toContain('The recording stops mid-moment')
    expect(concise).not.toContain('Camera:')
    expect(concise).not.toContain('Real skin texture')
    expect(concise).not.toContain('References:')
  })
})

describe('warnings', () => {
  it('warns on dialogue clips over 20 seconds', () => {
    const s = sampleUgc()
    s.format.duration = 25
    s.timeline[2].end = 25
    expect(codes(s)).toContain('dialogueTooLong')
    s.format.duration = 20
    s.timeline[2].end = 20
    expect(codes(s)).not.toContain('dialogueTooLong')
  })

  it('flags beats past the duration, inverted and overlapping', () => {
    const s = sampleUgc()
    s.timeline[2].end = 12 // past 10 s
    s.timeline[1].start = 1 // overlaps beat 1 (0–2)
    s.timeline[1].end = 1 // and ends where it starts
    const c = codes(s)
    expect(c).toContain('beatOutOfRange')
    expect(c).toContain('beatOverlap')
    expect(c).toContain('beatInvalid')
  })

  it('notes when the timeline stops before the clip ends', () => {
    const s = sampleUgc()
    expect(codes(s)).not.toContain('timelineShort')
    s.format.duration = 15
    expect(codes(s)).toContain('timelineShort')
  })

  it('drops camera options that do not fit the POV', () => {
    const s = applyPreset('cinematicActing')
    s.pov = 'proppedPhone'
    s.camera.lens = 'fisheye'
    const r = buildPrompt(s)
    expect(r.prompt).not.toContain('fisheye')
    expect(r.warnings.map((w) => w.code)).toContain('povMismatch')
  })

  it('silent video drops dialogue and sound effects', () => {
    const s = sampleUgc()
    s.audio.musicMode = 'silentVideo'
    const r = buildPrompt(s)
    expect(r.prompt).toContain('Completely silent')
    expect(r.prompt).not.toContain('says:')
    expect(r.prompt).not.toContain('Each line is spoken once')
    expect(r.prompt).not.toContain('quiet room tone')
    expect(r.warnings.map((w) => w.code)).toEqual(expect.arrayContaining(['silentWithDialogue', 'silentWithSfx']))
  })

  it('flags "no cuts" on a non-continuous clip', () => {
    const s = applyPreset('animeMv')
    s.exclusions.standard.push('cuts')
    expect(codes(s)).toContain('cutsConflict')
  })

  it('tips on custom exclusions and limits references', () => {
    const s = emptyFormState()
    s.exclusions.custom = '빨간 옷 금지'
    s.references = Array.from({ length: 21 }, (_, i) => ({ id: `r${i}`, role: 'character' as const, name: `P${i}`, note: '' }))
    const c = codes(s)
    expect(c).toContain('customExclusionTip')
    expect(c).toContain('tooManyReferences')
  })

  it('nudges when the form is empty', () => {
    expect(codes(emptyFormState())).toContain('nearlyEmpty')
  })

  it('every warning has both locales', () => {
    const s = sampleUgc()
    s.audio.musicMode = 'silentVideo'
    s.format.duration = 25
    for (const w of buildPrompt(s).warnings) {
      expect(w.message.ko).toBeTruthy()
      expect(w.message.en).toBeTruthy()
    }
  })
})

describe('helpers', () => {
  it('sentence() adds a period only when needed', () => {
    expect(sentence('hello')).toBe('hello.')
    expect(sentence('hello!')).toBe('hello!')
    expect(sentence('  a   b  ')).toBe('a b.')
    expect(sentence('안녕하세요')).toBe('안녕하세요.')
    expect(sentence('')).toBe('')
  })

  it('refine instruction embeds the prompt verbatim, including braces', () => {
    const p = 'Mina from @Image1 says: "{not a placeholder}"'
    const out = buildRefineInstruction(p)
    expect(out).toContain(p)
    expect(out).toContain('Keep every @Image tag')
  })

  it('expand instruction embeds the prompt and a preset-specific focus', () => {
    const { prompt } = buildPrompt(sampleUgc())
    const out = buildExpandInstruction(prompt, 'ugcTalkingHead')
    expect(out).toContain(prompt)
    expect(out).toContain('under about 250 words')
    expect(out).toContain('Do not add, remove, reorder or translate any spoken line')
    expect(out).toContain('do not delete or shorten any of them')
    expect(out).not.toMatch(/\{(focus|prompt)\}/)
    for (const p of PRESETS) expect(buildExpandInstruction('x', p.id)).not.toContain('{focus}')
    expect(buildExpandInstruction('x', null)).toContain('about 100 words per 10 seconds')
  })

  it('is deterministic', () => {
    expect(buildPrompt(sampleUgc()).prompt).toBe(buildPrompt(sampleUgc()).prompt)
  })
})
