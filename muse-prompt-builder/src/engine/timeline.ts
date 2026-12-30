// Timeline editing helpers (pure). Used by the timeline editor UI.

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
 */
export function resplitBeats(beats: Beat[], duration: number): Beat[] {
  const lastWithContent = beats.reduce((acc, b, i) => (hasContent(b) ? i : acc), -1)
  const target = splitTimeline(duration)
  const count = Math.max(target.length, lastWithContent + 1)
  const slots = count === target.length ? target : evenSlots(duration, count)
  return slots.map((slot, i) => {
    const old = beats[i]
    return old ? { ...old, start: slot.start, end: slot.end } : emptyBeat(slot.start, slot.end)
  })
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
  if (mid <= last.start) return beats
  return [...beats.slice(0, -1), { ...last, end: mid }, emptyBeat(mid, last.end)]
}
