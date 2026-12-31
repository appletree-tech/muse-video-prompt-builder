// List and timeline editing helpers (pure). Used by the form's reference and timeline editors.

import { newId } from '../data/defaults'
import { splitTimeline } from '../data/presets'
import type { Beat } from '../data/types'

const hasContent = (b: Beat) => [b.action, b.expression, b.speaker, b.line].some((s) => s.trim() !== '')

export function emptyBeat(start: number, end: number): Beat {
  return { id: newId(), start, end, action: '', expression: '', speaker: '', line: '' }
}

/**
 * Evenly re-times beats to fit `duration`, keeping content in order.
 * Never drops a beat that has content: the beat count grows if needed.
 * Preset hints describe the original slots, so they are dropped when the count changes.
 */
export function resplitBeats(beats: Beat[], duration: number): Beat[] {
  const lastWithContent = beats.reduce((acc, b, i) => (hasContent(b) ? i : acc), -1)
  const target = splitTimeline(duration)
  const count = Math.max(target.length, lastWithContent + 1)
  const slots = count === target.length ? target : evenSlots(duration, count)
  return slots.map((slot, i) => {
    const old = beats[i]
    if (!old) return emptyBeat(slot.start, slot.end)
    const beat: Beat = { ...old, start: slot.start, end: slot.end }
    if (slots.length !== beats.length) delete beat.hint
    return beat
  })
}

/** Copy of `list` with the item at `from` moved to `to`; the same list if either index is out of range. */
export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return list
  const out = [...list]
  const [item] = out.splice(from, 1)
  out.splice(to, 0, item)
  return out
}

/**
 * Swaps what happens in two beats (action, expression, speaker, line). Times, ids and
 * hints stay in place, so the timeline keeps its order of timestamps.
 */
export function swapBeatContent(beats: Beat[], i: number, j: number): Beat[] {
  if (i === j || !beats[i] || !beats[j]) return beats
  const content = (b: Beat) => ({ action: b.action, expression: b.expression, speaker: b.speaker, line: b.line })
  const out = [...beats]
  out[i] = { ...beats[i], ...content(beats[j]) }
  out[j] = { ...beats[j], ...content(beats[i]) }
  return out
}

function evenSlots(duration: number, count: number) {
  const r = (n: number) => Math.round(n * 10) / 10
  return Array.from({ length: count }, (_, i) => ({ start: r((duration * i) / count), end: r((duration * (i + 1)) / count) }))
}

/**
 * Adds a beat at the end. If the timeline already reaches the duration,
 * the last beat is split in half to make room.
 */
export function appendBeat(beats: Beat[], duration: number): Beat[] {
  if (beats.length === 0) return [emptyBeat(0, duration)]
  const last = beats[beats.length - 1]
  if (last.end < duration) return [...beats, emptyBeat(last.end, duration)]
  const mid = Math.round(((last.start + last.end) / 2) * 10) / 10
  if (mid <= last.start || mid >= last.end) return beats
  return [...beats.slice(0, -1), { ...last, end: mid }, emptyBeat(mid, last.end)]
}
