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
  type Ratio,
  type ReferenceItem,
  type ReferenceKind,
  type ReferenceRole,
} from '../data/types'
import { describedText, researchChecks } from './checks'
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

export function writtenTags(fields: string[]): Set<string> {
  return new Set(fields.flatMap((text) => text.match(/@(?:Image|Video|Audio)\d+(?![a-zA-Z0-9_])/g) ?? []))
}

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

  const omitAudio = silent || tracks > 1 || (tracks > 0 && voices) || (voices && !validateVoices(state, refs, warnings))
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

const beatHasContent = (b: Beat, includeDialogue: boolean): boolean =>
  !!(clean(b.action) || clean(b.expression) || (includeDialogue && clean(b.line)))

/**
 * `defaultSpeaker` is used when the beat has no speaker (the first character reference, if any).
 * `voiceTag` binds a voice reference to this line ("speaks with the voice of @Audio1").
 */
function dialogueLine(b: Beat, defaultSpeaker: string | null, voiceTag?: string): string {
  if (!b.line.trim()) return ''
  const line = b.line.replace(/^(?:"([\s\S]*)"|“([\s\S]*)”)$/, (_, straight, curly) => straight ?? curly)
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
  const last = beats.findLast((beat) => beatHasContent(beat, state.audio.musicMode !== 'silentVideo'))
  if (last && last.end < state.format.duration) {
    const rest = Math.round((state.format.duration - last.end) * 10) / 10
    warnings.push(makeWarning('timelineShort', { end: fmtSeconds(last.end), rest: fmtSeconds(rest) }))
  }
}

// ---------- block builders ----------

function formatLine(state: FormState, cameraFromVideo: boolean): string {
  const { duration, ratio, continuous } = state.format
  const head = `A ${duration}-second ${RATIO_WORDS[ratio]} video${continuous ? `, ${CONTINUOUS_SHOT}` : ''}.`
  if (cameraFromVideo) return head
  const pov = capitalize(opt('pov', state.pov))
  const framing = state.outputMode === 'concise' ? joinList([
    opt('shotSize', state.camera.shotSize),
    opt('angle', state.camera.angle),
    state.camera.movement === 'static' && state.pov !== 'proppedPhone' ? opt('movement', 'static') : '',
  ]) : ''
  return `${head} ${joinList([pov, framing])}.`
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

function cameraBlock(state: FormState, cameraFromVideo: boolean, warnings: Warning[]): string {
  const c = state.camera
  const parts = cameraFromVideo ? '' : joinList([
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
  if (state.outputMode === 'detailed' && tone) lines.push(tone)
  if (clean(p.emotion)) lines.push(`Emotion: ${sentence(p.emotion)}`)
  if (hasDialogue) {
    const delivery = joinList(p.delivery.map((id) => opt('delivery', id)))
    const language = opt('language', state.voice.language)
    const voice = joinList([clean(state.voice.description), language && `speaking ${language}`, delivery])
    if (voice) lines.push(`Voice: ${sentence(voice)}`)
    lines.push(DIALOGUE_RULE)
  }
  return lines.join(state.outputMode === 'concise' ? ' ' : '\n')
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
    const text = t.text
    lines.push(closeQuote(fill(ON_SCREEN_TEXT_LINE, { surface: capitalize(surfaceOf(t)), text }), text))
  }
  if (printed.length > 0) lines.push(ON_SCREEN_TEXT_PRINTED)
  for (const t of items.filter(isTimed)) {
    const text = t.text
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

function soundBlock(state: FormState, soundtrack: boolean, hasDialogue: boolean, warnings: Warning[]): string {
  const a = state.audio
  if (a.musicMode === 'silentVideo') {
    if (clean(a.sfx)) warnings.push(makeWarning('silentWithSfx'))
    return SILENT_VIDEO
  }
  if (soundtrack) {
    // The copied audio is the whole soundtrack: no generated music, effects or "No speech."
    if (hasDialogue || clean(state.voice.description)) warnings.push(makeWarning('soundtrackVoice'))
    if (a.musicMode === 'music') warnings.push(makeWarning('soundtrackVsMusic'))
    if (clean(a.sfx)) warnings.push(makeWarning('soundtrackDropsSfx'))
    return ''
  }
  const parts: string[] = []
  if (clean(a.sfx)) parts.push(`Sound: ${sentence(a.sfx)}`)
  if (a.musicMode === 'music') {
    const music = joinList([opt('genre', a.genre), a.bpm ? `${a.bpm} BPM` : '', a.musicMood, a.musicFromStart ? MUSIC_FROM_START : ''])
    parts.push(`Music: ${sentence(music || 'background music')}`)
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
function validateVoices(state: FormState, refs: ResolvedRef[], warnings: Warning[]): boolean {
  const voices = refs.filter((r) => r.role === 'voice')
  warnings.push(makeWarning('voiceClipTip'))
  if (clean(state.voice.description)) warnings.push(makeWarning('voiceAdjectives'))
  const defaultSpeaker = defaultSpeakerOf(refs)
  const speakers = new Set(state.timeline.filter((b) => clean(b.line)).map((b) => speakerOf(b, defaultSpeaker)))
  const assigned = new Set<string>()
  for (const v of voices) {
    const speaker = v.name.toLowerCase()
    if (!speakers.has(speaker)) warnings.push(makeWarning('voiceUnbound', { tag: v.tag, name: v.name }))
    else if (assigned.has(speaker)) warnings.push(makeWarning('duplicateVoice', { name: v.name }))
    else assigned.add(speaker)
  }
  return assigned.size === voices.length
}

const SCRIPT_LABELS: Record<Script, { ko: string; en: string }> = {
  hangul: { ko: '한글', en: 'Korean script' },
  japanese: { ko: '일본어', en: 'Japanese script' },
  han: { ko: '한자', en: 'Chinese characters' },
  latin: { ko: '로마자', en: 'Latin letters' },
}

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

function conciseSetting(state: FormState): string {
  const where = joinList([state.scene.location, opt('timeOfDay', state.scene.timeOfDay)])
  const look = opt('visual', state.style.visual)
  return [where && `Setting: ${sentence(where)}`, look && sentence(capitalize(look))].filter(Boolean).join(' ')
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
  const cameraFromVideo = videos.some((r) => r.role === 'cameraMove')
  if (cameraFromVideo) warnings.push(makeWarning('castFromVideo'))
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
  const soundtrack = refs.find((r) => r.role === 'soundtrack')
  const generateSpeech = hasDialogue && !soundtrack
  if (generateSpeech) validateLanguage(state, warnings)
  if (!hasDialogue && clean(state.voice.description)) warnings.push(makeWarning('voiceWithoutDialogue'))
  if (hasDialogue && state.format.duration > DIALOGUE_SPLIT_WARN_SECONDS) {
    warnings.push(makeWarning('dialogueTooLong', { duration: state.format.duration }))
  }

  const hasContent =
    clean(state.situation) !== '' || refs.length > 0 || state.timeline.some((beat) => beatHasContent(beat, hasDialogue))
  if (!hasContent) warnings.push(makeWarning('nearlyEmpty'))

  const concise = state.outputMode === 'concise'
  const format = formatLine(state, cameraFromVideo)
  const blocks = [
    concise ? [format, conciseSetting(state)].filter(Boolean).join(' ') : format,
    sentence(state.situation),
    referenceLines(refs, state).join(concise ? ' ' : '\n'),
    !concise && sceneBlock(state),
    !concise && cameraBlock(state, cameraFromVideo, warnings),
    timelineBlock(state.timeline, hasDialogue, defaultSpeakerOf(refs), generateSpeech ? voicesOf(refs) : undefined),
    performanceBlock(state, generateSpeech),
    !concise && state.realism && REALISM_BLOCK,
    onScreenTextBlock(state, refs),
    soundBlock(state, !!soundtrack, hasDialogue, warnings),
    endingSentence(state, refs, hasDialogue, warnings),
    exclusionLines(state, warnings).join(' '),
    !concise && referenceList(refs),
    soundtrack && fill(SOUNDTRACK_LINE, { tag: soundtrack.tag }),
  ]
  const prompt = blocks.filter(Boolean).join('\n\n')

  for (const tag of writtenTags(describedText(state))) {
    if (!refs.some((r) => r.tag === tag)) warnings.push(makeWarning('missingReference', { tag }))
  }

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

export function buildExpandInstruction(prompt: string, state: FormState): string {
  const roles = new Set(state.references.map((ref) => ref.role))
  const guidance: string[] = []
  if (state.audio.musicMode === 'silentVideo') guidance.push('Keep the clip completely silent. Describe only visible action.')
  else if (roles.has('soundtrack')) guidance.push('Use the unchanged soundtrack as the only audio. Treat any dialogue as timing cues.')
  else {
    if (state.audio.musicMode === 'none') guidance.push('Keep music off.')
    guidance.push('Where sound is implied, specify the audible source and timing. Preserve quiet beats and existing audio choices.')
  }

  if (roles.has('cameraMove')) guidance.push('Follow the referenced camera move and framing without adding another move.')
  else if (state.camera.movement === 'static' || state.pov === 'proppedPhone') guidance.push('Keep the camera fixed.')
  else guidance.push('Where framing is unclear, describe what the camera sees during the action. Respect the chosen POV and movement.')

  if (state.outputMode === 'concise' && !roles.has('cameraMove')) {
    const framing = joinList([opt('shotSize', state.camera.shotSize), opt('angle', state.camera.angle), povOption('movement', state.camera.movement, state, [])])
    if (framing) guidance.push('Keep the selected framing and movement: ' + sentence(framing))
  }

  if (roles.has('product') || state.presetId === 'productAd') {
    guidance.push('Preserve the product, materials and label. Do not invent features, claims, accessories or results.')
  }
  if (roles.has('motion')) guidance.push('Let the motion reference supply choreography and timing. Do not add steps or retime the action.')
  else guidance.push('Clarify the main action in each unclear beat and the position it leaves for the next beat.')

  if (state.presetId && !(roles.has('motion') && state.presetId === 'danceTrend')) guidance.push(EXPAND_FOCUS[state.presetId])
  return fill(EXPAND_INSTRUCTION, { guidance: guidance.map((line) => `- ${line}`).join('\n'), prompt })
}
