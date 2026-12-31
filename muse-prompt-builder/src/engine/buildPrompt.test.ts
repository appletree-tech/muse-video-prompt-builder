import { describe, expect, it } from 'vitest'
import { emptyFormState } from '../data/defaults'
import { findOption } from '../data/options'
import { PRESETS, applyPreset } from '../data/presets'
import type { FormState } from '../data/types'
import { buildExpandInstruction, buildPrompt, buildRefineInstruction, sentence } from './buildPrompt'
import { sampleUgc } from './fixtures'

const codes = (s: FormState) => buildPrompt(s).warnings.map((w) => w.code)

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
    s.onScreenText = [{ id: 't1', text: 'BRIGHTWATER', surface: 'the can label', from: null }]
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

  it('preserves spacing inside quoted lines and both kinds of on-screen text', () => {
    const s = sampleUgc()
    s.timeline[0].line = '여기  봐.'
    s.onScreenText = [
      { id: 'a', text: 'PINE  03', surface: 'the lid', from: null },
      { id: 'b', text: 'A  B', surface: 'the end card', from: 8 },
    ]
    for (const outputMode of ['concise', 'detailed'] as const) {
      const { prompt } = buildPrompt({ ...s, outputMode })
      for (const exact of ['"여기  봐."', '"PINE  03"', '"A  B"']) expect(prompt).toContain(exact)
    }
  })

  it('requests music even without a genre, tempo, mood or start time', () => {
    const s = emptyFormState()
    s.audio.musicMode = 'music'
    s.audio.musicFromStart = false
    expect(buildPrompt(s).prompt).toContain('Music:')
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
    expect(concise).toContain('speaking Korean')
    expect(concise).toContain('casual natural pace')
    expect(concise).toContain('Each line is spoken once') // PLAN.md: the dialogue rule goes with every line
    expect(concise).not.toContain('Camera:')
    expect(concise).not.toContain('Real skin texture')
    expect(concise).not.toContain('References:')
  })
})

/**
 * Puts a unique marker in every free-text field the form shows (with dialogue and
 * music on, so every field is visible) and returns the markers by field.
 */
function fillAllFreeText(s: FormState) {
  const m = (k: string) => `zq${k}zq`
  s.situation = m('situation')
  s.references = [{ id: 'r', role: 'character', name: m('refname'), note: m('refnote') }]
  s.scene.location = m('location')
  s.timeline = [{ id: 'b', start: 0, end: 4, action: m('action'), expression: m('expression'), speaker: m('speaker'), line: m('line') }]
  s.performance.emotion = m('emotion')
  s.voice.description = m('voicedesc')
  s.onScreenText = [{ id: 't', text: m('osttext'), surface: m('ostsurface'), from: null }]
  s.audio.sfx = m('sfx')
  s.audio.musicMode = 'music'
  s.audio.musicMood = m('musicmood')
  s.exclusions.custom = m('custom')
  return ['situation', 'refname', 'refnote', 'location', 'action', 'expression', 'speaker', 'line', 'emotion', 'voicedesc', 'osttext', 'ostsurface', 'sfx', 'musicmood', 'custom'].map(m)
}

/** Markers that do not appear in the prompt (case-insensitive: beat text is capitalized). */
const missingFrom = (prompt: string, markers: string[]) => markers.filter((x) => !prompt.toLowerCase().includes(x))

describe('user input parity', () => {
  for (const mode of ['detailed', 'concise'] as const) {
    for (const preset of PRESETS) {
      it(`${mode}, ${preset.id}: every typed field reaches the prompt`, () => {
        const s = applyPreset(preset.id)
        const markers = fillAllFreeText(s)
        s.outputMode = mode
        expect(missingFrom(buildPrompt(s).prompt, markers)).toEqual([])
      })
    }

    it(`${mode}: keeps the sheet-hiding toggle`, () => {
      const s = applyPreset('animeMv')
      s.references = [{ id: 'r', role: 'character', name: 'Ririka', note: '' }]
      s.outputMode = mode
      expect(buildPrompt(s).prompt).toContain('grid lines never appear')
    })

    it(`${mode}: fields a setting leaves out are explained by a warning`, () => {
      const s = applyPreset('ugcTalkingHead')
      const markers = fillAllFreeText(s)
      s.outputMode = mode
      s.audio.musicMode = 'silentVideo' // hides sound effects and music mood, drops speech
      const r = buildPrompt(s)
      const visible = markers.filter((x) => !['zqsfxzq', 'zqmusicmoodzq'].includes(x))
      expect(missingFrom(r.prompt, visible)).toEqual(['zqspeakerzq', 'zqlinezq', 'zqvoicedesczq'])
      expect(r.warnings.map((w) => w.code)).toEqual(expect.arrayContaining(['silentWithDialogue', 'voiceWithoutDialogue']))
    })
  }

  it('does not emit notes for roles without a note field, and keeps them for a switch back', () => {
    for (const mode of ['detailed', 'concise'] as const) {
      const s = emptyFormState()
      s.outputMode = mode
      s.references = [{ id: 'r', role: 'place', name: 'Mina', note: 'wearing a red cap today' }]
      expect(buildPrompt(s).prompt).not.toContain('red cap')
      s.references[0].role = 'character'
      expect(buildPrompt(s).prompt).toContain('Mina: wearing a red cap today.')
    }
  })

  it('never emits hidden fields: music details outside music mode, sound effects in silent mode', () => {
    const s = applyPreset('ugcTalkingHead')
    s.audio.musicMode = 'none'
    s.audio.musicMood = 'zqmoodzq'
    s.audio.genre = 'lofi'
    expect(buildPrompt(s).prompt).not.toMatch(/zqmoodzq|lo-fi/)
    s.audio.musicMode = 'silentVideo'
    expect(buildPrompt(s).prompt).not.toContain('quiet room tone')
  })

  it('tells the user when a voice description has no line to go with', () => {
    const s = applyPreset('cinematicActing')
    s.voice.description = 'a low, tired voice'
    expect(codes(s)).toContain('voiceWithoutDialogue')
    s.timeline[1].line = '…너 언제 왔어?'
    expect(codes(s)).not.toContain('voiceWithoutDialogue')
    expect(buildPrompt(s).prompt).toContain('Voice: a low, tired voice')
  })
})

describe('contradictions', () => {
  it('never pairs a continuous shot with cuts on the beat', () => {
    for (const p of PRESETS) {
      for (const continuous of [true, false]) {
        const s = applyPreset(p.id)
        s.format.continuous = continuous
        s.audio.musicMode = 'music'
        s.audio.syncCutsToBeat = true
        const prompt = buildPrompt(s).prompt
        if (continuous) {
          expect(prompt).not.toContain('Cuts and')
          expect(prompt).toContain('Key moves land on the beat of the music.')
        } else {
          expect(prompt).toContain('Cuts and key moves land on the beat of the music.')
        }
      }
    }
  })

  it('keeps the product ad default on the product, not on a face or a pose', () => {
    const { prompt, warnings } = buildPrompt(applyPreset('productAd'))
    expect(prompt).toContain('close-up on the product')
    expect(prompt).toContain('The camera settles and ends on the product, held still for the last moment.')
    expect(prompt).not.toMatch(/on the face|confident final pose|Cuts and/)
    expect(warnings.filter((w) => w.level !== 'info')).toEqual([])
  })

  it('exempts lettering already on products and screens from the blank-surface rule', () => {
    const s = applyPreset('productAd')
    s.references = [
      { id: 'r', role: 'product', name: 'the can', note: '' },
      { id: 's', role: 'screen', name: 'the phone screen', note: '' },
    ]
    s.onScreenText = [{ id: 't', text: 'SALE', surface: 'the shelf sign', from: null }]
    const { prompt } = buildPrompt(s)
    expect(prompt).toContain('Every other surface carries no writing, apart from the lettering already on the can and the phone screen.')
    expect(prompt).toContain('printed lettering stay unchanged') // the product sentence is unchanged
  })

  it('times text that appears partway and keeps it out of the printed-lettering rule', () => {
    const s = applyPreset('productAd')
    s.onScreenText[0].text = 'Bright by nature.' // the preset's end card row, from 9 s
    const timed = buildPrompt(s).prompt
    expect(timed).toContain(
      'From about 9 seconds in, the end card shows exactly "Bright by nature." The lettering on the end card stays still and unchanged until the end.',
    )
    expect(timed).not.toContain('already printed before the shot begins')
    s.onScreenText.push({ id: 'u', text: 'BRIGHTWATER', surface: 'the can label', from: null })
    expect(buildPrompt(s).prompt).toContain('The can label reads exactly "BRIGHTWATER". All lettering is already printed before the shot begins')
    s.onScreenText = [{ id: 'z', text: 'NOW', surface: 'the sign', from: 0 }] // 0 = from the start
    expect(buildPrompt(s).prompt).toContain('The sign reads exactly "NOW". All lettering is already printed')
  })

  it('does not stack punctuation after quoted text', () => {
    const s = applyPreset('productAd')
    s.onScreenText = [
      { id: 'a', text: 'Bright by nature.', surface: 'the label', from: null },
      { id: 'b', text: 'Really?', surface: 'the sign', from: 3 },
      { id: 'c', text: 'SALE', surface: 'the tag', from: null },
    ]
    const { prompt } = buildPrompt(s)
    expect(prompt).not.toMatch(/[.!?]"\./)
    expect(prompt).toContain('The label reads exactly "Bright by nature."')
    expect(prompt).toContain('The tag reads exactly "SALE".')
    expect(prompt).toContain('From about 3 seconds in, the sign shows exactly "Really?" The lettering')
  })

  it('swaps "no added text" for a line that allows the requested lettering', () => {
    const s = applyPreset('ugcTalkingHead')
    expect(buildPrompt(s).prompt).toContain('No titles or added text.')
    s.onScreenText = [{ id: 't', text: '50% OFF', surface: 'the phone screen', from: null }]
    for (const outputMode of ['concise', 'detailed'] as const) {
      const p = buildPrompt({ ...s, outputMode }).prompt
      expect(p).toContain('No titles or overlay text beyond the lettering described above.')
      expect(p).not.toContain('No titles or added text.')
    }
  })
})

describe('consistency warnings', () => {
  it('ostNoSurface: text without a surface', () => {
    const s = applyPreset('productAd')
    s.onScreenText = [{ id: 't', text: 'SALE', surface: '', from: null }]
    expect(codes(s)).toContain('ostNoSurface')
    expect(buildPrompt(s).prompt).toContain('The screen reads exactly "SALE".')
    s.onScreenText[0].surface = 'the shelf tag'
    expect(codes(s)).not.toContain('ostNoSurface')
    expect(codes(applyPreset('productAd'))).not.toContain('ostNoSurface') // the preset's row is still empty
  })

  it('ostTimeOutOfRange: text that would appear after the clip ends', () => {
    const s = applyPreset('productAd')
    s.onScreenText[0].text = 'Bright by nature.'
    expect(codes(s)).not.toContain('ostTimeOutOfRange')
    s.onScreenText[0].from = 12
    expect(codes(s)).toContain('ostTimeOutOfRange')
  })

  it('realismWithStylized: realism lines with a non-photoreal style', () => {
    const s = applyPreset('animeMv')
    expect(codes(s)).not.toContain('realismWithStylized')
    s.realism = true
    expect(codes(s)).toContain('realismWithStylized')
    s.style.visual = 'photorealFilm'
    expect(codes(s)).not.toContain('realismWithStylized')
  })

  it('endingNeedsDialogue: the quiet hold after the last line needs a line', () => {
    const s = applyPreset('cinematicActing')
    expect(codes(s)).toContain('endingNeedsDialogue')
    expect(buildPrompt(s).prompt).not.toContain('The last word comes')
    expect(buildPrompt(s).prompt).toContain('No speech.')
    s.timeline[1].line = '…너 언제 왔어?'
    expect(codes(s)).not.toContain('endingNeedsDialogue')
    expect(buildPrompt(s).prompt).toContain('The last word comes a few seconds before the end')
  })

  it('endingVsLastFrame: a last-frame reference wins over cut-off, loop and mid-motion endings', () => {
    for (const ending of ['cutOff', 'loop', 'stillMoving']) {
      const s = sampleUgc()
      s.ending = ending
      expect(codes(s)).not.toContain('endingVsLastFrame')
      s.references.push({ id: 'lf', role: 'lastFrame', name: '', note: '' })
      for (const outputMode of ['concise', 'detailed'] as const) {
        const r = buildPrompt({ ...s, outputMode })
        expect(r.warnings.map((w) => w.code)).toContain('endingVsLastFrame')
        expect(r.prompt).toContain('End on the last frame from @Image3 as the exact last frame.')
        expect(r.prompt).not.toContain(findOption('ending', ending)!.prompt)
      }
    }
    const s = sampleUgc()
    s.ending = 'heroPose'
    s.references.push({ id: 'lf', role: 'lastFrame', name: '', note: '' })
    expect(codes(s)).not.toContain('endingVsLastFrame')
  })

  it('languageMismatch: lines written in another script than the spoken language', () => {
    const s = sampleUgc() // Korean lines, language Korean
    expect(codes(s)).not.toContain('languageMismatch')
    s.timeline[0].line = 'Okay, I have to tell you about this.'
    s.timeline[1].line = 'It is not sticky at all.'
    s.timeline[2].line = 'Link in bio, bye!'
    expect(codes(s)).toContain('languageMismatch')
    expect(buildPrompt(s).prompt).toContain('speaking Korean') // output is unchanged; the user decides
    expect(codes({ ...s, outputMode: 'concise' })).toContain('languageMismatch')
    s.voice.language = 'enUS'
    expect(codes(s)).not.toContain('languageMismatch')
    s.voice.language = null
    expect(codes(s)).not.toContain('languageMismatch')
    const ja = sampleUgc()
    ja.timeline.forEach((b) => (b.line = 'ちょっと待って、これ本当に言わなきゃ。'))
    expect(codes(ja)).toContain('languageMismatch')
    ja.voice.language = 'ja'
    expect(codes(ja)).not.toContain('languageMismatch')
  })
})

describe('video references', () => {
  const dance = () => {
    const s = applyPreset('danceTrend')
    s.outputMode = 'concise'
    s.references = [
      { id: 'v', role: 'motion', name: 'the dance', note: 'ignored' },
      { id: 'a', role: 'character', name: 'Jiwoo', note: 'grey hoodie' },
      { id: 'b', role: 'place', name: 'the bedroom', note: '' },
    ]
    s.timeline[0].action = 'She steps back'
    return s
  }

  it('numbers each kind from 1 and keeps images before videos', () => {
    const r = buildPrompt(dance())
    expect(r.attachOrder.map((a) => a.tag)).toEqual(['@Image1', '@Image2', '@Video1'])
    expect(r.prompt).toContain('Keep Jiwoo from @Image1 exactly as shown')
    expect(r.prompt).toContain('The whole scene takes place in the bedroom from @Image2.')
    expect(r.prompt).toContain('Jiwoo performs the dance from @Video1, following its moves, timing and body positions.')
    expect(r.prompt.indexOf('@Video1')).toBeGreaterThan(r.prompt.indexOf('@Image2'))
    expect(r.prompt).not.toContain('ignored') // video roles have no note field
  })

  it('writes the References list and the camera-move sentence', () => {
    const s = dance()
    s.outputMode = 'detailed'
    s.references.push({ id: 'c', role: 'cameraMove', name: 'the trend clip', note: '' })
    const { prompt } = buildPrompt(s)
    expect(prompt).toContain(
      'Copy the camera move and framing of the trend clip from @Video2; the people and the place come from this prompt and the image references.',
    )
    expect(prompt).toContain('References:\n@Image1: Jiwoo, identity and outfit.\n@Image2: the bedroom, the location.\n@Video1: the dance, motion only.\n@Video2: the trend clip, camera move and framing only.')
  })

  it('falls back to "The person" when no character is named', () => {
    const s = emptyFormState()
    s.references = [{ id: 'v', role: 'motion', name: '', note: '' }]
    expect(buildPrompt(s).prompt).toContain('The person performs the dance from @Video1')
  })

  it('warns about video limits, input rules, cast and long prompts with motion', () => {
    const s = dance()
    let c = codes(s)
    expect(c).toContain('videoInputRules')
    expect(buildPrompt(s).warnings.find((w) => w.code === 'videoInputRules')!.message.en).toContain('720×1280')
    expect(c).not.toContain('castFromVideo')
    expect(c).not.toContain('motionPromptLong')
    s.outputMode = 'detailed' // the dance preset's detailed prompt runs past 120 words
    expect(codes(s)).toContain('motionPromptLong')
    s.references.push({ id: 'c', role: 'cameraMove', name: '', note: '' })
    expect(codes(s)).toContain('castFromVideo')
    s.references = Array.from({ length: 6 }, (_, i) => ({ id: `v${i}`, role: 'motion' as const, name: '', note: '' }))
    c = codes(s)
    expect(c).toContain('tooManyVideos')
    expect(buildPrompt(s).warnings.find((w) => w.code === 'tooManyVideos')!.level).toBe('error')
  })

  it('counts the image limit over images only', () => {
    const s = emptyFormState()
    s.references = [
      ...Array.from({ length: 20 }, (_, i) => ({ id: `i${i}`, role: 'character' as const, name: `P${i}`, note: '' })),
      ...Array.from({ length: 3 }, (_, i) => ({ id: `v${i}`, role: 'motion' as const, name: '', note: '' })),
    ]
    expect(codes(s)).not.toContain('tooManyReferences')
    expect(buildPrompt(s).attachOrder.at(-1)!.tag).toBe('@Video3')
  })
})

describe('audio references', () => {
  const withVoice = () => {
    const s = sampleUgc() // Mina speaks all three lines (default speaker)
    s.references.push({ id: 'v', role: 'voice', name: 'Mina', note: '' })
    return s
  }

  it("binds a voice to its speaker's first line only, in both modes", () => {
    for (const outputMode of ['detailed', 'concise'] as const) {
      const { prompt } = buildPrompt({ ...withVoice(), outputMode })
      expect(prompt).toContain('Mina speaks with the voice of @Audio1 and says: "잠깐만, 이거 진짜 말해야 돼."')
      expect(prompt).toContain('Mina says: "하나도 안 끈적여."')
      expect(prompt.match(/voice of @Audio1/g)).toHaveLength(1)
    }
    const s = withVoice()
    s.timeline[0].speaker = 'her roommate' // Mina's first line is now beat 2
    expect(buildPrompt(s).prompt).toContain('Mina speaks with the voice of @Audio1 and says: "하나도 안 끈적여."')
  })

  it('numbers images, videos and audio separately and lists them in that order', () => {
    const s = withVoice()
    s.references.splice(1, 0, { id: 'm', role: 'motion', name: 'the dance', note: '' })
    const r = buildPrompt(s)
    expect(r.attachOrder.map((a) => a.tag)).toEqual(['@Image1', '@Image2', '@Video1', '@Audio1'])
    expect(r.prompt).toContain('@Video1: the dance, motion only.\n@Audio1: the voice of Mina.')
  })

  it('copies a soundtrack on its own last line and drops the generated sound', () => {
    for (const outputMode of ['detailed', 'concise'] as const) {
      const s = sampleUgc()
      s.outputMode = outputMode
      s.references.push({ id: 't', role: 'soundtrack', name: 'the trend audio', note: '' })
      const r = buildPrompt(s)
      expect(r.prompt.trimEnd().split('\n').at(-1)).toBe('Use @Audio1 as the unchanged soundtrack.')
      expect(r.prompt).not.toMatch(/No music\.|Sound: quiet room tone/)
      expect(r.warnings.map((w) => w.code)).toContain('soundtrackDropsSfx') // the preset's room tone
    }
  })

  it('warns about voice adjectives, clip length and voices no line uses', () => {
    const s = withVoice()
    expect(codes(s)).toEqual(expect.arrayContaining(['voiceClipTip']))
    expect(codes(s)).not.toContain('voiceAdjectives')
    expect(codes(s)).not.toContain('voiceUnbound')
    s.voice.description = 'deep baritone'
    expect(codes(s)).toContain('voiceAdjectives')
    s.references[2].name = 'Jiwoo'
    expect(codes(s)).toContain('voiceUnbound')
    expect(buildPrompt(s).attachOrder.some((r) => r.kind === 'audio')).toBe(false)
    s.references.push({ ...s.references[2], id: 'other', name: 'Mina' })
    s.references[2].name = 'Mina'
    expect(codes(s)).toContain('duplicateVoice')
    expect(buildPrompt(s).prompt).not.toContain('voice of @Audio1 and says')
    expect(codes(sampleUgc())).not.toContain('voiceClipTip')
  })

  it('blocks conflicting audio without leaving instructions or attachments in either mode', () => {
    for (const outputMode of ['concise', 'detailed'] as const) {
      const s = withVoice()
      s.outputMode = outputMode
      s.audio.musicMode = 'silentVideo'
      const check = (code: string) => {
        const result = buildPrompt(s)
        expect(result.warnings.filter((w) => w.level === 'error').map((w) => w.code)).toContain(code)
        expect(result.warnings.map((w) => w.code)).not.toContain('voiceUnbound')
        expect(result.prompt).not.toMatch(/@Audio|unchanged soundtrack/)
        expect(result.attachOrder.map((r) => r.tag)).toEqual(['@Image1', '@Image2'])
      }
      check('voiceVsSilent')
      s.references.push({ id: 'track', role: 'soundtrack', name: '', note: '' })
      check('soundtrackVsSilent')
      s.audio.musicMode = 'none'
      check('voiceVsSoundtrack')
      s.references = s.references.filter((r) => r.role !== 'voice')
      const result = buildPrompt(s)
      expect(result.prompt.endsWith('Use @Audio1 as the unchanged soundtrack.')).toBe(true)
      expect(result.attachOrder.map((r) => r.tag)).toEqual(['@Image1', '@Image2', '@Audio1'])
    }
  })

  it('flags soundtrack conflicts and limits', () => {
    const s = applyPreset('animeMv') // music on
    s.references = [{ id: 't', role: 'soundtrack', name: '', note: '' }]
    expect(codes(s)).toContain('soundtrackVsMusic')
    s.audio.musicMode = 'none'
    expect(codes(s)).not.toContain('soundtrackVsMusic')
    s.audio.musicMode = 'silentVideo'
    expect(buildPrompt(s).warnings.find((w) => w.code === 'soundtrackVsSilent')?.level).toBe('error')
    s.audio.musicMode = 'none'
    s.references.push({ id: 'u', role: 'soundtrack', name: '', note: '' })
    expect(buildPrompt(s).warnings.find((w) => w.code === 'oneSoundtrack')?.level).toBe('error')
    s.references = Array.from({ length: 6 }, (_, i) => ({ id: `a${i}`, role: 'voice' as const, name: `V${i}`, note: '' }))
    expect(buildPrompt(s).warnings.find((w) => w.code === 'tooManyAudios')?.level).toBe('error')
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
    s.format.duration = 10
    s.timeline[2] = { ...s.timeline[2], action: '', expression: '', line: '끝.' }
    s.audio.musicMode = 'silentVideo'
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

  it('flags a removed reference by media kind without changing quoted words', () => {
    const s = sampleUgc()
    s.situation = 'Follow "@Video1" and show "@Image2".'
    s.onScreenText = [{ id: 't', text: 'Read "@Image9"', surface: 'sign', from: null }]
    s.timeline[0].line = 'Read @Audio3.'
    s.references.push({ id: 'motion', role: 'motion', name: '', note: '' })
    expect(codes(s)).not.toContain('missingReference')
    s.references.splice(1, 1)
    const r = buildPrompt(s)
    expect(r.warnings.filter((w) => w.code === 'missingReference').map((w) => w.message.en)).toEqual([expect.stringContaining('@Image2')])
    expect(r.prompt).toContain('Read @Audio3.')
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
    expect(out).toContain('Keep every @Image, @Video and @Audio tag')
  })

  it('expand instruction embeds the prompt and a preset-specific focus', () => {
    for (const s of [...PRESETS.map((p) => applyPreset(p.id)), emptyFormState()]) {
      const { prompt } = buildPrompt(s)
      const out = buildExpandInstruction(prompt, s)
      expect(out.endsWith(prompt)).toBe(true)
      expect(out).toContain('Do not add, remove, reorder or translate any spoken line')
      expect(out).toMatch(/do not delete or shorten any of them/i)
      expect(out).not.toMatch(/\{(guidance|prompt)\}/)
    }
    const s = sampleUgc()
    expect(buildExpandInstruction(buildPrompt(s).prompt, s)).toContain('talking head')
  })

  it('offers concrete expansion only for compatible settings and translates directions only', () => {
    const s = applyPreset('animeMv')
    s.outputMode = 'concise'
    s.timeline[0].line = '아라  안녕'
    const { prompt } = buildPrompt(s)
    const expanded = buildExpandInstruction(prompt, s)
    for (const instruction of [expanded, buildRefineInstruction(prompt)]) {
      expect(instruction).toContain('directions in English')
      expect(instruction).toContain('proper names, reference tags, dialogue and on-screen text verbatim')
      expect(instruction.endsWith(prompt)).toBe(true)
    }
    for (const detail of ['main action', 'what the camera sees', 'audible source', 'necessary prop', '"Avoid"']) {
      expect(expanded.split('Draft:')[0]).toContain(detail)
    }
    s.references = [{ id: 't', role: 'soundtrack', name: '', note: '' }, { id: 'm', role: 'cameraMove', name: '', note: '' }]
    const locked = buildExpandInstruction(buildPrompt(s).prompt, s).split('Draft:')[0]
    expect(locked).toContain('unchanged soundtrack as the only audio')
    expect(locked).toContain('referenced camera move')
    expect(expanded).toContain('selected framing and movement')
    expect(locked).not.toMatch(/audible source|what the camera sees|selected framing and movement/)
  })

  it('respects silence, a fixed camera and referenced motion instead of prescribing sound or choreography', () => {
    const s = applyPreset('animeMv')
    s.camera.movement = 'static'
    s.audio.musicMode = 'silentVideo'
    s.references = [{ id: 'm', role: 'motion', name: 'the spin', note: '' }]
    const guide = buildExpandInstruction(buildPrompt(s).prompt, s).split('Draft:')[0]
    expect(guide).toContain('completely silent')
    expect(guide).toContain('Keep the camera fixed')
    expect(guide).toContain('Do not add steps')
    expect(guide).not.toMatch(/audible source|what the camera sees|dynamic camerawork|synced to the music/)
  })

  it('preserves the final soundtrack line and all media bindings in both chatbot paths', () => {
    const s = sampleUgc()
    s.references.push({ id: 'm', role: 'cameraMove', name: 'the pan', note: '' }, { id: 'a', role: 'soundtrack', name: '', note: '' })
    const { prompt } = buildPrompt(s)
    expect(prompt).not.toMatch(/propped on a stand|camera stays still|Voice:|Each line is spoken/)
    expect(prompt).toContain('잠깐만, 이거 진짜 말해야 돼.')
    for (const out of [buildRefineInstruction(prompt), buildExpandInstruction(prompt, s)]) {
      expect(out).toContain('@Image, @Video and @Audio')
      expect(out).toContain('own final line')
      expect(out.endsWith('Use @Audio1 as the unchanged soundtrack.')).toBe(true)
    }
  })

  it('is deterministic', () => {
    expect(buildPrompt(sampleUgc()).prompt).toBe(buildPrompt(sampleUgc()).prompt)
  })
})
