import { describe, expect, it } from 'vitest'
import { countScripts, dominantScript, languageMismatch } from './language'

describe('countScripts', () => {
  it('counts CJK by character and Latin by word', () => {
    expect(countScripts('잠깐만, 이거 진짜 말해야 돼.')).toMatchObject({ hangul: 11, latinWords: 0 })
    expect(countScripts("Okay, I can't stop.")).toMatchObject({ latinWords: 4, hangul: 0 })
    expect(countScripts('これ本当')).toMatchObject({ kana: 2, han: 2 })
    expect(countScripts('50% OFF')).toMatchObject({ numbers: 1, latinWords: 1 })
  })
})

describe('dominantScript', () => {
  it('picks the main script and tolerates a brand name or a loanword', () => {
    expect(dominantScript('이 Glossier 립오일 진짜 최고야')).toBe('hangul')
    expect(dominantScript('I love 떡볶이 so much')).toBe('latin')
    expect(dominantScript('ちょっと待って、これ本当に言わなきゃ。')).toBe('japanese')
    expect(dominantScript('我们走吧')).toBe('han')
  })
  it('returns null for no letters or a tie', () => {
    expect(dominantScript('')).toBeNull()
    expect(dominantScript('…!?')).toBeNull()
    expect(dominantScript('네, OK 알겠어')).toBe('hangul')
    expect(dominantScript('a 가')).toBeNull()
  })
})

describe('languageMismatch', () => {
  it('flags lines in another script than the setting', () => {
    expect(languageMismatch(['Okay, so listen.'], 'ko')).toBe('latin')
    expect(languageMismatch(['잠깐만요'], 'enUS')).toBe('hangul')
    expect(languageMismatch(['ちょっと待って'], 'ko')).toBe('japanese')
  })
  it('accepts matching scripts, kanji-only Japanese and unknown settings', () => {
    expect(languageMismatch(['잠깐만요'], 'ko')).toBeNull()
    expect(languageMismatch(['¿Dónde está?'], 'es')).toBeNull()
    expect(languageMismatch(['東京駅'], 'ja')).toBeNull()
    expect(languageMismatch(['我们走吧'], 'zh')).toBeNull()
    expect(languageMismatch(['ちょっと待って'], 'zh')).toBe('japanese')
    expect(languageMismatch(['anything'], null)).toBeNull()
    expect(languageMismatch([], 'ko')).toBeNull()
  })
})
