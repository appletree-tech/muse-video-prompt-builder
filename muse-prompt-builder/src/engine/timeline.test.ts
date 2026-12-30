import { describe, expect, it } from 'vitest'
import { appendBeat, emptyBeat, resplitBeats } from './timeline'

const withAction = (start: number, end: number, action: string) => ({ ...emptyBeat(start, end), action })

describe('resplitBeats', () => {
  it('re-times to the new duration and keeps content in order', () => {
    const beats = [withAction(0, 2, 'a'), withAction(2, 7, 'b'), withAction(7, 10, 'c')]
    const out = resplitBeats(beats, 15)
    expect(out).toHaveLength(5)
    expect(out.map((b) => b.action)).toEqual(['a', 'b', 'c', '', ''])
    expect(out[0].start).toBe(0)
    expect(out[out.length - 1].end).toBe(15)
    expect(out[0].id).toBe(beats[0].id)
  })

  it('never drops beats with content when shrinking', () => {
    const beats = [withAction(0, 3, 'a'), withAction(3, 6, 'b'), withAction(6, 9, 'c'), withAction(9, 12, 'd')]
    const out = resplitBeats(beats, 6) // target would be 2 beats
    expect(out.map((b) => b.action)).toEqual(['a', 'b', 'c', 'd'])
    expect(out[out.length - 1].end).toBe(6)
    for (let i = 1; i < out.length; i++) expect(out[i].start).toBe(out[i - 1].end)
  })

  it('drops trailing empty beats when shrinking', () => {
    const beats = [withAction(0, 3, 'a'), emptyBeat(3, 6), emptyBeat(6, 9), emptyBeat(9, 12)]
    expect(resplitBeats(beats, 6)).toHaveLength(2)
  })
})

describe('appendBeat', () => {
  it('fills the gap to the end when there is one', () => {
    const out = appendBeat([withAction(0, 4, 'a')], 10)
    expect(out[1]).toMatchObject({ start: 4, end: 10 })
  })
  it('splits the last beat when the timeline is full', () => {
    const out = appendBeat([withAction(0, 4, 'a'), withAction(4, 10, 'b')], 10)
    expect(out.map((b) => [b.start, b.end])).toEqual([[0, 4], [4, 7], [7, 10]])
    expect(out[1].action).toBe('b')
  })
  it('starts a timeline from nothing', () => {
    expect(appendBeat([], 8)[0]).toMatchObject({ start: 0, end: 8 })
  })
})
