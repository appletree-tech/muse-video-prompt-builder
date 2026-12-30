// Template engine: FormState -> Muse Video 2 prompt.
// Pure functions, no randomness. Block order follows PLAN.md "출력 규칙".

import { findOption, NOTE_ROLES, optionsForPov, REFERENCE_ROLES, type CatalogKey } from '../data/options'
import {
  CONTINUOUS_SHOT,
  DIALOGUE_RULE,
  EXPAND_FOCUS,
  EXPAND_INSTRUCTION,
  HIDE_SHEET_LAYOUT,
  NO_MUSIC,
  MUSIC_FROM_START,
  NO_SPEECH,
  ON_SCREEN_TEXT_LINE,
  ON_SCREEN_TEXT_RULE,
  REALISM_BLOCK,
  REFERENCE_LIST_LINE,
  REFERENCE_ROLE_SENTENCE,
  REFINE_INSTRUCTION,
  SILENT_VIDEO,
  SYNC_CUTS_TO_BEAT,
} from '../data/phrases'
import {
  DIALOGUE_SPLIT_WARN_SECONDS,
  MAX_REFERENCE_IMAGES,
  type Beat,
  type FormState,
  type PresetId,
  type Ratio,
  type ReferenceRole,
} from '../data/types'
import { makeWarning, type Warning } from './warnings'

export const MAX_PROMPT_CHARS = 32_000

export interface AttachItem {
  tag: string
  name: string
  role: ReferenceRole
}

export interface BuildResult {
  prompt: string
  warnings: Warning[]
  /** Order in which the user must attach images in Muse so @ImageN tags line up. */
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
  /** "Mina from @Image1" */
  label: string
  /** Empty for roles without a note field, even if the state still holds one. */
  note: string
}

function resolveReferences(state: FormState): ResolvedRef[] {
  return state.references.map((r, i) => {
    const tag = `@Image${i + 1}`
    const name = clean(r.name) || REFERENCE_ROLES.find((x) => x.id === r.role)!.defaultName
    const note = NOTE_ROLES.includes(r.role) ? clean(r.note) : ''
    return { tag, name, role: r.role, label: `${name} from ${tag}`, note }
  })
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

/** `defaultSpeaker` is used when the beat has no speaker (the first character reference, if any). */
function dialogueLine(b: Beat, defaultSpeaker: string | null): string {
  const line = clean(b.line).replace(/^["“]|["”]$/g, '')
  if (!line) return ''
  const speaker = clean(b.speaker) || defaultSpeaker
  return speaker ? `${capitalize(speaker)} says: "${line}"` : `They say: "${line}"`
}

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
  const lines = refs.map((r) => {
    const base = fill(REFERENCE_ROLE_SENTENCE[r.role], { ref: r.label })
    return r.note ? `${base} ${capitalize(r.name)}: ${sentence(r.note)}` : base
  })
  const hasSheet = refs.some((r) => r.role === 'character' || r.role === 'product')
  if (state.hideSheetLayout && hasSheet) lines.push(HIDE_SHEET_LAYOUT)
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

function timelineBlock(beats: Beat[], includeDialogue: boolean, defaultSpeaker: string | null): string {
  return beats
    .filter(beatHasContent)
    .map((b) => {
      const body = [capitalize(sentence(b.action)), capitalize(sentence(b.expression)), includeDialogue ? dialogueLine(b, defaultSpeaker) : '']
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

function onScreenTextBlock(state: FormState): string {
  const items = state.onScreenText.filter((t) => clean(t.text))
  if (items.length === 0) return ''
  const lines = items.map((t) =>
    fill(ON_SCREEN_TEXT_LINE, { surface: capitalize(clean(t.surface) || 'The screen'), text: clean(t.text) }),
  )
  lines.push(ON_SCREEN_TEXT_RULE)
  return lines.join(' ')
}

function soundBlock(state: FormState, hasDialogue: boolean, warnings: Warning[]): string {
  const a = state.audio
  if (a.musicMode === 'silentVideo') {
    if (clean(a.sfx)) warnings.push(makeWarning('silentWithSfx'))
    return SILENT_VIDEO
  }
  const parts: string[] = []
  if (clean(a.sfx)) parts.push(`Sound: ${sentence(a.sfx)}`)
  if (a.musicMode === 'music') {
    const music = joinList([opt('genre', a.genre), a.bpm ? `${a.bpm} BPM` : '', a.musicMood, a.musicFromStart ? MUSIC_FROM_START : ''])
    if (music) parts.push(`Music: ${sentence(music)}`)
    if (a.syncCutsToBeat) parts.push(SYNC_CUTS_TO_BEAT)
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
    const p = opt('exclusion', id)
    if (p) lines.push(p)
  }
  if (clean(state.exclusions.custom)) {
    lines.push(sentence(state.exclusions.custom))
    warnings.push(makeWarning('customExclusionTip'))
  }
  return lines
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
    timelineBlock(state.timeline, hasDialogue, defaultSpeakerOf(refs)),
    concisePerformance(state, hasDialogue),
    onScreenTextBlock(state),
    soundBlock(state, hasDialogue, warnings),
    opt('ending', state.ending),
    exclusionLines(state, warnings).join(' '),
  ]
  return paragraphs.filter((p) => clean(p)).join('\n\n')
}

// ---------- public API ----------

export function buildPrompt(state: FormState): BuildResult {
  const warnings: Warning[] = []
  const refs = resolveReferences(state)

  if (refs.length > MAX_REFERENCE_IMAGES) warnings.push(makeWarning('tooManyReferences', { count: refs.length }))
  validateTimeline(state, warnings)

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
    const ending = opt('ending', state.ending)
    const blocks = [
      formatLine(state),
      sentence(state.situation),
      referenceBlock(refs, state),
      sceneBlock(state),
      cameraBlock(state, warnings),
      timelineBlock(state.timeline, hasDialogue, defaultSpeakerOf(refs)),
      performanceBlock(state, hasDialogue),
      state.realism ? REALISM_BLOCK : '',
      onScreenTextBlock(state),
      soundBlock(state, hasDialogue, warnings),
      ending,
      exclusionLines(state, warnings).join(' '),
      referenceList(refs),
    ]
    prompt = blocks.filter((b) => clean(b)).join('\n\n')
  }

  if (prompt.length > MAX_PROMPT_CHARS) warnings.push(makeWarning('promptTooLong', { length: prompt.length }))

  return {
    prompt,
    warnings: dedupeWarnings(warnings),
    attachOrder: refs.map(({ tag, name, role }) => ({ tag, name, role })),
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
