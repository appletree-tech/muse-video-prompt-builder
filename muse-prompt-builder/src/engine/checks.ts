// Advisory checks from the research (research/analysis.md and the official Muse
// Video 2 prompting guide). Pure functions; they only add warnings and never change
// the prompt, so the user's wording stays as written.

import { NOTE_ROLES } from '../data/options'
import {
  LINE_OVERRUN_RATIO,
  LINE_OVERRUN_SECONDS,
  LONG_CLIP_SPLIT_SECONDS,
  MANY_REFERENCES,
  MAX_REFERENCE_IMAGES,
  SPEECH_RATE,
  TALKING_HEAD_MAX_WORDS,
  type Beat,
  type FormState,
} from '../data/types'
import { countScripts } from './language'
import { makeWarning, type Warning } from './warnings'

const fmt = (n: number): string => {
  const r = Math.round(n * 10) / 10
  return Number.isInteger(r) ? String(r) : r.toFixed(1)
}

const beatHasContent = (b: Beat): boolean => [b.action, b.expression, b.line].some((s) => s.trim() !== '')

/** Rough seconds needed to say a line (see SPEECH_RATE). Digits count as words. */
export function estimateSpeechSeconds(line: string): number {
  const c = countScripts(line)
  return (
    c.hangul / SPEECH_RATE.hangulSyllablesPerSecond +
    c.kana / SPEECH_RATE.kanaPerSecond +
    c.han / SPEECH_RATE.hanPerSecond +
    (c.latinWords + c.numbers) / SPEECH_RATE.latinWordsPerSecond
  )
}

// Production notes ("add music later") get rendered into the video (guide §1, PLAN.md).
const PRODUCTION_NOTE_PATTERNS = [
  /\b(?:add(?:ed)? (?:later|in post)|in post(?:-production)?|post-production|narration goes|voice-?over goes|title card later|placeholder text|TBD)\b/gi,
  /(?:나중에\s*(?:넣|추가|붙)|편집(?:할 때|에서)\s*(?:넣|추가)|후반\s*작업|자막은\s*나중)/g,
]
// Layout vocabulary makes people look like mannequins (guide §3).
const LAYOUT_PATTERNS = [/\b(?:blender|render(?:s|ed|ing)?|mannequins?|placeholders?)\b/gi, /(?:블렌더|렌더|마네킹|플레이스홀더)/g]

/**
 * Free text the form shows, except quoted words (dialogue lines, on-screen text),
 * which are meant to be said or printed as written.
 */
export function describedText(state: FormState): string[] {
  const a = state.audio
  return [
    state.situation,
    ...state.references.flatMap((r) => [r.name, NOTE_ROLES.includes(r.role) ? r.note : '']),
    state.scene.location,
    ...state.timeline.flatMap((b) => [b.action, b.expression, b.speaker]),
    state.performance.emotion,
    state.voice.description,
    a.musicMode === 'silentVideo' ? '' : a.sfx,
    a.musicMode === 'music' ? a.musicMood : '',
    state.exclusions.custom,
    ...state.onScreenText.map((t) => t.surface),
  ].filter((s) => s.trim() !== '')
}

/** Distinct matches (first spelling wins), quoted for the message. */
function findPhrases(texts: string[], patterns: RegExp[]): string[] {
  const seen = new Map<string, string>()
  for (const text of texts) {
    for (const re of patterns) {
      for (const m of text.matchAll(re)) if (!seen.has(m[0].toLowerCase())) seen.set(m[0].toLowerCase(), `"${m[0]}"`)
    }
  }
  return [...seen.values()]
}

function dialogueChecks(state: FormState, hasDialogue: boolean, out: Warning[]) {
  if (hasDialogue) {
    state.timeline.forEach((b, i) => {
      const have = b.end - b.start
      if (!b.line.trim() || have <= 0) return
      const need = estimateSpeechSeconds(b.line)
      if (need > have * LINE_OVERRUN_RATIO && need - have >= LINE_OVERRUN_SECONDS) {
        out.push(makeWarning('lineTooLongForBeat', { index: i + 1, need: fmt(need), have: fmt(have) }))
      }
    })
  } else if (state.format.duration > LONG_CLIP_SPLIT_SECONDS) {
    // With dialogue, dialogueTooLong already covers this.
    out.push(makeWarning('longClip', { duration: state.format.duration }))
  }
}

function timelineChecks(state: FormState, out: Warning[]) {
  const beats = state.timeline
  if (!beats.some(beatHasContent)) return
  if (beats[0].start > 0) out.push(makeWarning('timelineLateStart', { start: fmt(beats[0].start) }))
  for (let i = 1; i < beats.length; i++) {
    const prev = beats[i - 1]
    const b = beats[i]
    if (b.start < prev.start) out.push(makeWarning('beatOrder', { index: i + 1 }))
    else if (b.start - prev.end > 0.05) out.push(makeWarning('timelineGap', { from: fmt(prev.end), to: fmt(b.start) }))
  }
}

function referenceChecks(state: FormState, out: Warning[]) {
  const refs = state.references
  const subjects = refs.filter((r) => r.role === 'character' || r.role === 'product').length
  // Past the hard limit the error already says so.
  if (subjects > MANY_REFERENCES && refs.length <= MAX_REFERENCE_IMAGES) out.push(makeWarning('manyReferences', { count: subjects }))
  const people = refs.filter((r) => r.role === 'character').length
  if (people >= 3) out.push(makeWarning('groupPositions', { count: people }))
}

/** Research-based advisory warnings for a built prompt. */
export function researchChecks(state: FormState, hasDialogue: boolean, prompt: string): Warning[] {
  const out: Warning[] = []
  dialogueChecks(state, hasDialogue, out)
  timelineChecks(state, out)
  referenceChecks(state, out)
  const text = describedText(state)
  const notes = findPhrases(text, PRODUCTION_NOTE_PATTERNS)
  if (notes.length > 0) out.push(makeWarning('productionNote', { phrases: notes.join(', ') }))
  const layout = findPhrases(text, LAYOUT_PATTERNS)
  if (layout.length > 0) out.push(makeWarning('layoutWords', { words: layout.join(', ') }))
  const words = prompt.split(/\s+/).filter(Boolean).length
  if (state.presetId === 'ugcTalkingHead' && words > TALKING_HEAD_MAX_WORDS) out.push(makeWarning('talkingHeadLength', { words }))
  return out
}
