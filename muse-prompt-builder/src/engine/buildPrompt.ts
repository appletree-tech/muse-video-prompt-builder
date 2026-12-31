// Template engine: FormState -> Muse Video 2 prompt.
// Pure functions, no randomness. Block order follows PLAN.md "출력 규칙".

import {
  findOption,
  KIND_TAG,
  kindOf,
  LANGUAGES,
  NON_PHOTOREAL_VISUALS,
  NOTE_ROLES,
  optionsForPov,
  REFERENCE_KINDS,
  REFERENCE_ROLES,
  type CatalogKey,
} from '../data/options'
import {
  CONTINUOUS_SHOT,
  DIALOGUE_RULE,
  EXPAND_FOCUS,
  EXPAND_INSTRUCTION,
  HIDE_SHEET_LAYOUT,
  NO_EXTRA_TEXT_WITH_OST,
  NO_MUSIC,
  MUSIC_FROM_START,
  NO_SPEECH,
  ON_SCREEN_TEXT_BLANK,
  ON_SCREEN_TEXT_BLANK_EXCEPT,
  ON_SCREEN_TEXT_LINE,
  ON_SCREEN_TEXT_PRINTED,
  ON_SCREEN_TEXT_TIMED,
  ON_SCREEN_TEXT_TIMED_HOLD,
  REALISM_BLOCK,
  REFERENCE_LIST_LINE,
  REFERENCE_ROLE_SENTENCE,
  REFINE_INSTRUCTION,
  SILENT_VIDEO,
  SOUNDTRACK_LINE,
  SYNC_CUTS_TO_BEAT,
  SYNC_MOVES_TO_BEAT,
  VOICE_LINE,
} from '../data/phrases'
import {
  DIALOGUE_SPLIT_WARN_SECONDS,
  MAX_REFERENCE_AUDIOS,
  MAX_REFERENCE_IMAGES,
  MAX_REFERENCE_VIDEOS,
  MOTION_PROMPT_MAX_WORDS,
  OUTPUT_SIZES,
  type Beat,
  type FormState,
  type OnScreenText,
  type PresetId,
  type Ratio,
  type ReferenceItem,
  type ReferenceKind,
  type ReferenceRole,
} from '../data/types'
import { researchChecks } from './checks'
import { languageMismatch, type Script } from './language'
import { makeWarning, type Warning } from './warnings'

export const MAX_PROMPT_CHARS = 32_000

export interface AttachItem {
  tag: string
  name: string
  role: ReferenceRole
  kind: ReferenceKind
}

export interface BuildResult {
  prompt: string
  warnings: Warning[]
  /** Order in which the user must attach files in Muse so the tags line up: images, videos, audio. */
  attachOrder: AttachItem[]
}

// ---------- text helpers ----------

const clean = (s: string | null | undefined): string => (s ?? '').trim().replace(/\s+/g, ' ')

/** Ends a free-text fragment with a period unless it already ends with punctuation. */
export function sentence(s: string): string {
  const t = clean(s)
  if (!t) return ''
  return /[.!?。！？…"'”’)]$/.test(t) ? t : `${t}.`
}

const capitalize = (s: string): string => (s ? s[0].toUpperCase() + s.slice(1) : s)

/** Closes a sentence that ends in a quote: no extra period when the quoted words already end one. */
const closeQuote = (line: string, quoted: string): string => (/[.!?…。！？]$/.test(clean(quoted)) ? line : `${line}.`)

/** "a", "a and b", "a, b and c" */
const joinAnd = (items: string[]): string =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const joinList = (parts: (string | null | undefined)[]): string =>
  parts.map(clean).filter(Boolean).join(', ')

const fill = (template: string, vars: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '')

const fmtSeconds = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(1))

const RATIO_WORDS: Record<Ratio, string> = {
  '9:16': 'vertical 9:16',
  '16:9': 'horizontal 16:9',
  '1:1': 'square 1:1',
  '4:3': '4:3',
  '3:4': 'vertical 3:4',
  '21:9': 'widescreen 21:9',
}

// ---------- derived pieces ----------

interface ResolvedRef {
  tag: string
  name: string
  role: ReferenceRole
  kind: ReferenceKind
  /** "Mina from @Image1" */
  label: string
  /** Empty for roles without a note field, even if the state still holds one. */
  note: string
}

/** @tag per reference: each media kind counts from 1 in list order (@Image1, @Image2, @Video1). */
export function referenceTags(references: ReferenceItem[]): string[] {
  const count: Partial<Record<ReferenceKind, number>> = {}
  return references.map((r) => {
    const kind = kindOf(r.role)
    count[kind] = (count[kind] ?? 0) + 1
    return `@${KIND_TAG[kind]}${count[kind]}`
  })
}

/** Images, then videos, then audio, each kind in list order (the order Muse numbers them). */
function resolveReferences(state: FormState, warnings: Warning[]): ResolvedRef[] {
  const tags = referenceTags(state.references)
  const refs = state.references.map((r, i) => {
    const name = clean(r.name) || REFERENCE_ROLES.find((x) => x.id === r.role)!.defaultName
    const note = NOTE_ROLES.includes(r.role) ? clean(r.note) : ''
    return { tag: tags[i], name, role: r.role, kind: kindOf(r.role), label: `${name} from ${tags[i]}`, note }
  })
  const audio = refs.filter((r) => r.kind === 'audio')
  const tracks = audio.filter((r) => r.role === 'soundtrack').length
  const voices = audio.length > tracks
  const silent = state.audio.musicMode === 'silentVideo'
  if (audio.length > MAX_REFERENCE_AUDIOS) warnings.push(makeWarning('tooManyAudios', { count: audio.length }))
  if (tracks > 1) warnings.push(makeWarning('oneSoundtrack', { count: tracks }))
  if (silent && tracks) warnings.push(makeWarning('soundtrackVsSilent'))
  if (silent && voices) warnings.push(makeWarning('voiceVsSilent'))
  if (!silent && tracks && voices) warnings.push(makeWarning('voiceVsSoundtrack'))

  const omitAudio = silent || tracks > 1 || (tracks > 0 && voices)
  return REFERENCE_KINDS.flatMap((kind) => (kind === 'audio' && omitAudio ? [] : refs.filter((r) => r.kind === kind)))
}

/** Prompt text for an option, dropping (and reporting) options that don't fit the POV. */
function povOption(key: CatalogKey, id: string | null, state: FormState, warnings: Warning[]): string {
  const found = findOption(key, id)
  if (!found) return ''
  if (!optionsForPov(key, state.pov).some((o) => o.id === found.id)) {
    warnings.push(makeWarning('povMismatch', { optionKo: found.label.ko, optionEn: found.label.en }))
    return ''
  }
  return found.prompt
}

const opt = (key: CatalogKey, id: string | null): string => findOption(key, id)?.prompt ?? ''

const beatHasContent = (b: Beat): boolean =>
  [b.action, b.expression, b.line].some((s) => clean(s) !== '')

/**
 * `defaultSpeaker` is used when the beat has no speaker (the first character reference, if any).
 * `voiceTag` binds a voice reference to this line ("speaks with the voice of @Audio1").
 */
function dialogueLine(b: Beat, defaultSpeaker: string | null, voiceTag?: string): string {
  const line = clean(b.line).replace(/^["“]|["”]$/g, '')
  if (!line) return ''
  const speaker = clean(b.speaker) || defaultSpeaker
  if (speaker && voiceTag) return fill(VOICE_LINE, { speaker: capitalize(speaker), tag: voiceTag, line })
  return speaker ? `${capitalize(speaker)} says: "${line}"` : `They say: "${line}"`
}

/** Voice references by lower-cased speaker name (the reference name is the speaker's name). */
const voicesOf = (refs: ResolvedRef[]): Map<string, string> =>
  new Map(refs.filter((r) => r.role === 'voice').map((r) => [r.name.toLowerCase(), r.tag]))

const speakerOf = (b: Beat, defaultSpeaker: string | null): string => (clean(b.speaker) || defaultSpeaker || '').toLowerCase()

const defaultSpeakerOf = (refs: ResolvedRef[]): string | null =>
  refs.find((r) => r.role === 'character')?.name ?? null

function validateTimeline(state: FormState, warnings: Warning[]) {
  const beats = state.timeline
  beats.forEach((b, i) => {
    const index = i + 1
    if (b.end <= b.start) warnings.push(makeWarning('beatInvalid', { index }))
    if (b.end > state.format.duration) warnings.push(makeWarning('beatOutOfRange', { index, duration: state.format.duration }))
    if (i > 0 && b.start < beats[i - 1].end) warnings.push(makeWarning('beatOverlap', { index }))
  })
  const last = beats[beats.length - 1]
  if (last && beats.some(beatHasContent) && last.end < state.format.duration) {
    const rest = Math.round((state.format.duration - last.end) * 10) / 10
    warnings.push(makeWarning('timelineShort', { end: fmtSeconds(last.end), rest: fmtSeconds(rest) }))
  }
}

// ---------- block builders ----------

function formatLine(state: FormState): string {
  const { duration, ratio, continuous } = state.format
  const head = `A ${duration}-second ${RATIO_WORDS[ratio]} video`
  return `${continuous ? `${head}, ${CONTINUOUS_SHOT}` : head}. ${capitalize(opt('pov', state.pov))}.`
}

/** Role sentence (plus note) per reference, then the sheet-hiding sentence if it applies. */
function referenceLines(refs: ResolvedRef[], state: FormState): string[] {
  // A motion reference is performed by the first character, introduced above as "Name from @ImageN".
  const subject = capitalize(defaultSpeakerOf(refs) ?? 'The person')
  const sentenceFor = (r: ResolvedRef) => {
    const base = fill(REFERENCE_ROLE_SENTENCE[r.role], { ref: r.label, subject })
    return r.note ? `${base} ${capitalize(r.name)}: ${sentence(r.note)}` : base
  }
  const lines = refs.filter((r) => r.kind === 'image').map(sentenceFor)
  const hasSheet = refs.some((r) => r.role === 'character' || r.role === 'product')
  if (state.hideSheetLayout && hasSheet) lines.push(HIDE_SHEET_LAYOUT)
  lines.push(...refs.filter((r) => r.kind !== 'image').map(sentenceFor).filter(Boolean))
  return lines
}

const referenceBlock = (refs: ResolvedRef[], state: FormState): string => referenceLines(refs, state).join('\n')

function sceneBlock(state: FormState): string {
  const s = state.scene
  const lines: string[] = []
  const setting = joinList([s.location, opt('timeOfDay', s.timeOfDay), opt('weather', s.weather)])
  if (setting) lines.push(`Setting: ${sentence(setting)}`)
  const light = joinList([opt('lighting', s.lighting), opt('colorTemp', s.colorTemp)])
  if (light) lines.push(`Light: ${sentence(light)}`)
  const mood = opt('mood', s.mood)
  if (mood) lines.push(`Mood: ${sentence(mood)}`)
  return lines.join('\n')
}

function cameraBlock(state: FormState, warnings: Warning[]): string {
  const c = state.camera
  const parts = joinList([
    opt('shotSize', c.shotSize),
    opt('angle', c.angle),
    povOption('movement', c.movement, state, warnings),
    povOption('lens', c.lens, state, warnings),
    ...c.phoneTexture.map((id) => povOption('phoneTexture', id, state, warnings)),
  ])
  const look = joinList([opt('visual', state.style.visual), opt('color', state.style.color), opt('texture', state.style.texture)])
  return [parts && `Camera: ${sentence(parts)}`, look && `Look: ${sentence(look)}`].filter(Boolean).join('\n')
}

function timelineBlock(beats: Beat[], includeDialogue: boolean, defaultSpeaker: string | null, voices = new Map<string, string>()): string {
  const bound = new Set<string>() // each voice goes on its speaker's first line only
  return beats
    .filter(beatHasContent)
    .map((b) => {
      let voiceTag: string | undefined
      const speaker = speakerOf(b, defaultSpeaker)
      if (includeDialogue && clean(b.line) && voices.has(speaker) && !bound.has(speaker)) {
        voiceTag = voices.get(speaker)
        bound.add(speaker)
      }
      const body = [capitalize(sentence(b.action)), capitalize(sentence(b.expression)), includeDialogue ? dialogueLine(b, defaultSpeaker, voiceTag) : '']
        .filter(Boolean)
        .join(' ')
      return body ? `${fmtSeconds(b.start)}–${fmtSeconds(b.end)}s: ${body}` : ''
    })
    .filter(Boolean)
    .join('\n')
}

function performanceBlock(state: FormState, hasDialogue: boolean): string {
  const p = state.performance
  const lines: string[] = []
  const tone = opt('tone', p.tone)
  if (tone) lines.push(tone)
  if (clean(p.emotion)) lines.push(`Emotion: ${sentence(p.emotion)}`)
  if (hasDialogue) {
    const delivery = joinList(p.delivery.map((id) => opt('delivery', id)))
    const language = opt('language', state.voice.language)
    const voice = joinList([clean(state.voice.description), language && `speaking ${language}`, delivery])
    if (voice) lines.push(`Voice: ${sentence(voice)}`)
    lines.push(DIALOGUE_RULE)
  }
  return lines.join('\n')
}

const onScreenItems = (state: FormState): OnScreenText[] => state.onScreenText.filter((t) => clean(t.text))
/** Text with a start time appears partway; the rest is printed before the shot begins. */
const isTimed = (t: OnScreenText): boolean => t.from !== null && t.from > 0
const surfaceOf = (t: OnScreenText): string => clean(t.surface) || 'the screen'
const secondsPhrase = (n: number): string => `${fmtSeconds(n)} ${n === 1 ? 'second' : 'seconds'}`

function onScreenTextBlock(state: FormState, refs: ResolvedRef[]): string {
  const items = onScreenItems(state)
  if (items.length === 0) return ''
  const lines: string[] = []
  const printed = items.filter((t) => !isTimed(t))
  for (const t of printed) {
    const text = clean(t.text)
    lines.push(closeQuote(fill(ON_SCREEN_TEXT_LINE, { surface: capitalize(surfaceOf(t)), text }), text))
  }
  if (printed.length > 0) lines.push(ON_SCREEN_TEXT_PRINTED)
  for (const t of items.filter(isTimed)) {
    const text = clean(t.text)
    const surface = surfaceOf(t)
    lines.push(closeQuote(fill(ON_SCREEN_TEXT_TIMED, { from: secondsPhrase(t.from!), surface, text }), text))
    lines.push(fill(ON_SCREEN_TEXT_TIMED_HOLD, { surface }))
  }
  // Products and screens carry their own lettering, which the reference sentence keeps.
  const lettered = [...new Set(refs.filter((r) => r.role === 'product' || r.role === 'screen').map((r) => r.name))]
  lines.push(lettered.length > 0 ? fill(ON_SCREEN_TEXT_BLANK_EXCEPT, { names: joinAnd(lettered) }) : ON_SCREEN_TEXT_BLANK)
  return lines.join(' ')
}

function validateOnScreenText(state: FormState, warnings: Warning[]) {
  onScreenItems(state).forEach((t, i) => {
    const index = i + 1
    if (!clean(t.surface)) warnings.push(makeWarning('ostNoSurface', { index }))
    if (isTimed(t) && t.from! >= state.format.duration) {
      warnings.push(makeWarning('ostTimeOutOfRange', { index, from: fmtSeconds(t.from!), duration: state.format.duration }))
    }
  })
}

function soundBlock(state: FormState, refs: ResolvedRef[], hasDialogue: boolean, warnings: Warning[]): string {
  const a = state.audio
  const soundtrack = refs.some((r) => r.role === 'soundtrack')
  if (a.musicMode === 'silentVideo') {
    if (clean(a.sfx)) warnings.push(makeWarning('silentWithSfx'))
    return SILENT_VIDEO
  }
  if (soundtrack) {
    // The copied audio is the whole soundtrack: no generated music, effects or "No speech."
    if (a.musicMode === 'music') warnings.push(makeWarning('soundtrackVsMusic'))
    if (clean(a.sfx)) warnings.push(makeWarning('soundtrackDropsSfx'))
    return ''
  }
  const parts: string[] = []
  if (clean(a.sfx)) parts.push(`Sound: ${sentence(a.sfx)}`)
  if (a.musicMode === 'music') {
    const music = joinList([opt('genre', a.genre), a.bpm ? `${a.bpm} BPM` : '', a.musicMood, a.musicFromStart ? MUSIC_FROM_START : ''])
    if (music) parts.push(`Music: ${sentence(music)}`)
    // A continuous shot has no cuts, so only the moves follow the beat.
    if (a.syncCutsToBeat) parts.push(state.format.continuous ? SYNC_MOVES_TO_BEAT : SYNC_CUTS_TO_BEAT)
  } else {
    parts.push(NO_MUSIC)
  }
  if (!hasDialogue) parts.push(NO_SPEECH)
  return parts.join(' ')
}

function exclusionLines(state: FormState, warnings: Warning[]): string[] {
  const lines: string[] = []
  for (const id of state.exclusions.standard) {
    if (id === 'cuts') {
      // Continuous shots already say "no cuts" in the format line.
      if (!state.format.continuous) warnings.push(makeWarning('cutsConflict'))
      continue
    }
    if (id === 'extraText' && onScreenItems(state).length > 0) {
      lines.push(NO_EXTRA_TEXT_WITH_OST)
      continue
    }
    const p = opt('exclusion', id)
    if (p) lines.push(p)
  }
  if (clean(state.exclusions.custom)) {
    lines.push(sentence(state.exclusions.custom))
    warnings.push(makeWarning('customExclusionTip'))
  }
  return lines
}

/** Endings that describe the last moment differently from a last-frame reference. */
const LAST_FRAME_CONFLICTS = ['cutOff', 'loop', 'stillMoving']

/** The ending sentence, left out (with a note) when it contradicts the rest of the form. */
function endingSentence(state: FormState, refs: ResolvedRef[], hasDialogue: boolean, warnings: Warning[]): string {
  const ending = findOption('ending', state.ending)
  if (!ending) return ''
  if (ending.id === 'silentHold' && !hasDialogue) {
    warnings.push(makeWarning('endingNeedsDialogue', { endingKo: ending.label.ko, endingEn: ending.label.en }))
    return ''
  }
  if (LAST_FRAME_CONFLICTS.includes(ending.id) && refs.some((r) => r.role === 'lastFrame')) {
    warnings.push(makeWarning('endingVsLastFrame', { endingKo: ending.label.ko, endingEn: ending.label.en }))
    return ''
  }
  return ending.prompt
}

/** Voice references: adjectives that override them, clip length, and voices no line uses. */
function validateVoices(state: FormState, refs: ResolvedRef[], hasDialogue: boolean, warnings: Warning[]) {
  const voices = refs.filter((r) => r.role === 'voice')
  if (voices.length === 0) return
  warnings.push(makeWarning('voiceClipTip'))
  if (clean(state.voice.description)) warnings.push(makeWarning('voiceAdjectives'))
  const defaultSpeaker = defaultSpeakerOf(refs)
  const speakers = new Set(hasDialogue ? state.timeline.filter((b) => clean(b.line)).map((b) => speakerOf(b, defaultSpeaker)) : [])
  for (const v of voices) {
    if (!speakers.has(v.name.toLowerCase())) warnings.push(makeWarning('voiceUnbound', { tag: v.tag, name: v.name }))
  }
}

const SCRIPT_LABELS: Record<Script, { ko: string; en: string }> = {
  hangul: { ko: '한글', en: 'Korean script' },
  japanese: { ko: '일본어', en: 'Japanese script' },
  han: { ko: '한자', en: 'Chinese characters' },
  latin: { ko: '로마자', en: 'Latin letters' },
}

/** Detailed mode writes "speaking {language}": flag it when the lines are in another script. */
function validateLanguage(state: FormState, warnings: Warning[]) {
  const language = LANGUAGES.find((l) => l.id === state.voice.language)
  const found = languageMismatch(state.timeline.map((b) => clean(b.line)).filter(Boolean), state.voice.language)
  if (!language || !found) return
  warnings.push(
    makeWarning('languageMismatch', {
      scriptKo: SCRIPT_LABELS[found].ko,
      scriptEn: SCRIPT_LABELS[found].en,
      languageKo: language.label.ko,
      languageEn: language.label.en,
      prompt: language.prompt,
    }),
  )
}

function referenceList(refs: ResolvedRef[]): string {
  if (refs.length === 0) return ''
  return ['References:', ...refs.map((r) => fill(REFERENCE_LIST_LINE[r.role], { tag: r.tag, name: r.name }))].join('\n')
}

// ---------- concise mode ----------

/** Concise performance paragraph: only what the user typed, plus the dialogue rule. */
function concisePerformance(state: FormState, hasDialogue: boolean): string {
  const lines: string[] = []
  if (clean(state.performance.emotion)) lines.push(`Emotion: ${sentence(state.performance.emotion)}`)
  if (hasDialogue) {
    if (clean(state.voice.description)) lines.push(`Voice: ${sentence(state.voice.description)}`)
    lines.push(DIALOGUE_RULE)
  }
  return lines.join(' ')
}

function buildConcise(state: FormState, refs: ResolvedRef[], hasDialogue: boolean, warnings: Warning[]): string {
  const where = joinList([state.scene.location, opt('timeOfDay', state.scene.timeOfDay)])
  const look = opt('visual', state.style.visual)
  const first = [formatLine(state), where && `Setting: ${sentence(where)}`, look && `${sentence(capitalize(look))}`]
    .filter(Boolean)
    .join(' ')

  // Concise mode drops the selected style vocabulary (camera, weather, light, mood,
  // color, texture, acting tone, delivery, language, realism, References list) but
  // never what the user typed: notes, emotion, voice description and on-screen text
  // stay, and so do the dialogue rule and the sheet-hiding toggle. Validation run A
  // (docs/validation-results.md): per-beat timestamps and an explicit ending were
  // followed more closely, so concise mode keeps both.
  const paragraphs = [
    first,
    sentence(state.situation),
    referenceLines(refs, state).join(' '),
    timelineBlock(state.timeline, hasDialogue, defaultSpeakerOf(refs), voicesOf(refs)),
    concisePerformance(state, hasDialogue),
    onScreenTextBlock(state, refs),
    soundBlock(state, refs, hasDialogue, warnings),
    endingSentence(state, refs, hasDialogue, warnings),
    exclusionLines(state, warnings).join(' '),
  ]
  return paragraphs.filter((p) => clean(p)).join('\n\n')
}

// ---------- public API ----------

export function buildPrompt(state: FormState): BuildResult {
  const warnings: Warning[] = []
  const refs = resolveReferences(state, warnings)

  const images = refs.filter((r) => r.kind === 'image').length
  const videos = refs.filter((r) => r.kind === 'video')
  if (images > MAX_REFERENCE_IMAGES) warnings.push(makeWarning('tooManyReferences', { count: images }))
  if (videos.length > MAX_REFERENCE_VIDEOS) warnings.push(makeWarning('tooManyVideos', { count: videos.length }))
  if (videos.length > 0) warnings.push(makeWarning('videoInputRules', { size: OUTPUT_SIZES[state.format.ratio] }))
  if (videos.some((r) => r.role === 'cameraMove')) warnings.push(makeWarning('castFromVideo'))
  validateTimeline(state, warnings)
  validateOnScreenText(state, warnings)
  const visual = findOption('visual', state.style.visual)
  if (state.realism && visual && NON_PHOTOREAL_VISUALS.includes(visual.id)) {
    warnings.push(makeWarning('realismWithStylized', { styleKo: visual.label.ko, styleEn: visual.label.en }))
  }

  const anyDialogue = state.timeline.some((b) => clean(b.line) !== '')
  const silent = state.audio.musicMode === 'silentVideo'
  if (silent && anyDialogue) warnings.push(makeWarning('silentWithDialogue'))
  const hasDialogue = anyDialogue && !silent
  if (!hasDialogue && clean(state.voice.description)) warnings.push(makeWarning('voiceWithoutDialogue'))
  if (hasDialogue && state.format.duration > DIALOGUE_SPLIT_WARN_SECONDS) {
    warnings.push(makeWarning('dialogueTooLong', { duration: state.format.duration }))
  }

  const hasContent =
    clean(state.situation) !== '' || refs.length > 0 || state.timeline.some(beatHasContent)
  if (!hasContent) warnings.push(makeWarning('nearlyEmpty'))

  let prompt: string
  if (state.outputMode === 'concise') {
    prompt = buildConcise(state, refs, hasDialogue, warnings)
  } else {
    if (hasDialogue) validateLanguage(state, warnings)
    const blocks = [
      formatLine(state),
      sentence(state.situation),
      referenceBlock(refs, state),
      sceneBlock(state),
      cameraBlock(state, warnings),
      timelineBlock(state.timeline, hasDialogue, defaultSpeakerOf(refs), voicesOf(refs)),
      performanceBlock(state, hasDialogue),
      state.realism ? REALISM_BLOCK : '',
      onScreenTextBlock(state, refs),
      soundBlock(state, refs, hasDialogue, warnings),
      endingSentence(state, refs, hasDialogue, warnings),
      exclusionLines(state, warnings).join(' '),
      referenceList(refs),
    ]
    prompt = blocks.filter((b) => clean(b)).join('\n\n')
  }

  // An audio copy goes on its own final line (official guide §4); Muse copies one soundtrack.
  const soundtracks = refs.filter((r) => r.role === 'soundtrack')
  if (soundtracks.length > 0) prompt = [prompt, fill(SOUNDTRACK_LINE, { tag: soundtracks[0].tag })].filter((p) => clean(p)).join('\n\n')
  validateVoices(state, refs, hasDialogue, warnings)

  warnings.push(...researchChecks(state, hasDialogue, prompt))
  const words = prompt.split(/\s+/).filter(Boolean).length
  if (videos.some((r) => r.role === 'motion') && words > MOTION_PROMPT_MAX_WORDS) {
    warnings.push(makeWarning('motionPromptLong', { words }))
  }
  if (prompt.length > MAX_PROMPT_CHARS) warnings.push(makeWarning('promptTooLong', { length: prompt.length }))

  return {
    prompt,
    warnings: dedupeWarnings(warnings),
    attachOrder: refs.map(({ tag, name, role, kind }) => ({ tag, name, role, kind })),
  }
}

function dedupeWarnings(ws: Warning[]): Warning[] {
  const seen = new Set<string>()
  return ws.filter((w) => {
    const key = `${w.code}:${w.message.en}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/** Instruction the user pastes into their own chatbot (ChatGPT, Claude, Gemini...). */
export function buildRefineInstruction(prompt: string): string {
  return fill(REFINE_INSTRUCTION, { prompt })
}

/**
 * "Flesh out" instruction: asks the user's chatbot to add scene-specific detail
 * (per-beat action, camera, sound, scene-specific guards) around the fixed skeleton.
 */
export function buildExpandInstruction(prompt: string, presetId: PresetId | null): string {
  const focus = EXPAND_FOCUS[presetId ?? 'default'] ?? EXPAND_FOCUS.default
  return fill(EXPAND_INSTRUCTION, { focus, prompt })
}
