import { describe, expect, it } from 'vitest'
import { appendBeat, emptyBeat, moveItem, resplitBeats, swapBeatContent } from './timeline'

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
  it('stops before splitting the last tenth of a second into a zero-length beat', () => {
    let beats = [emptyBeat(0, 4)]
    for (let i = 0; i < 10; i++) beats = appendBeat(beats, 4)
    expect(beats.every((b) => b.start < b.end)).toBe(true)
    expect(beats.at(-1)?.end).toBe(4)
  })

  it('starts a timeline from nothing', () => {
    expect(appendBeat([], 8)[0]).toMatchObject({ start: 0, end: 8 })
  })
})

describe('resplitBeats hints', () => {
  const hint = { ko: '훅', en: 'Hook' }
  it('drops preset hints when the beat count changes', () => {
    const beats = [{ ...withAction(0, 2, 'a'), hint }, { ...emptyBeat(2, 7), hint }, { ...emptyBeat(7, 10), hint }]
    expect(resplitBeats(beats, 30).map((b) => b.hint)).toEqual(Array(6).fill(undefined))
  })
  it('keeps them when the count stays the same', () => {
    const beats = [{ ...withAction(0, 2, 'a'), hint }, { ...emptyBeat(2, 7), hint }, { ...emptyBeat(7, 10), hint }]
    const out = resplitBeats(beats, 9)
    expect(out).toHaveLength(3)
    expect(out.map((b) => b.hint)).toEqual([hint, hint, hint])
    expect(beats[0].hint).toBe(hint) // input untouched
  })
})

describe('moveItem', () => {
  it('moves an item up or down', () => {
    expect(moveItem(['a', 'b', 'c'], 0, 1)).toEqual(['b', 'a', 'c'])
    expect(moveItem(['a', 'b', 'c'], 2, 1)).toEqual(['a', 'c', 'b'])
    expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a'])
  })
  it('returns the same list for out-of-range or equal indexes', () => {
    const list = ['a', 'b']
    expect(moveItem(list, 0, -1)).toBe(list)
    expect(moveItem(list, 1, 2)).toBe(list)
    expect(moveItem(list, 1, 1)).toBe(list)
  })
})

describe('swapBeatContent', () => {
  it('swaps what happens and keeps times, ids and hints in place', () => {
    const hint = { ko: '훅', en: 'Hook' }
    const a = { ...withAction(0, 2, 'wave'), line: 'Hi', speaker: 'Mina', hint }
    const b = { ...withAction(2, 5, 'clap'), expression: 'grin' }
    const [x, y] = swapBeatContent([a, b], 0, 1)
    expect(x).toMatchObject({ id: a.id, start: 0, end: 2, hint, action: 'clap', expression: 'grin', speaker: '', line: '' })
    expect(y).toMatchObject({ id: b.id, start: 2, end: 5, action: 'wave', line: 'Hi', speaker: 'Mina' })
    expect(y.hint).toBeUndefined()
    expect(a.action).toBe('wave') // input untouched
  })
  it('returns the same list for a missing index', () => {
    const beats = [withAction(0, 2, 'a')]
    expect(swapBeatContent(beats, 0, 1)).toBe(beats)
  })
})
