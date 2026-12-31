// Script detection for dialogue lines (pure). Used to flag a spoken-language setting
// that does not match what the lines are written in.

export interface ScriptCounts {
  /** Hangul syllables and jamo. */
  hangul: number
  /** Hiragana and katakana characters. */
  kana: number
  /** CJK ideographs (kanji / hanzi). */
  han: number
  /** Words in Latin letters (English, Spanish...). */
  latinWords: number
  /** Runs of digits, e.g. "50" in "50% OFF". */
  numbers: number
}

const count = (text: string, re: RegExp) => (text.match(re) ?? []).length

export function countScripts(text: string): ScriptCounts {
  return {
    hangul: count(text, /[\uac00-\ud7a3\u1100-\u11ff\u3130-\u318f]/g),
    kana: count(text, /[\u3040-\u30ff\u31f0-\u31ff]/g),
    han: count(text, /[\u3400-\u4dbf\u4e00-\u9fff]/g),
    latinWords: count(text, /[a-z\u00c0-\u024f]+(?:['’][a-z\u00c0-\u024f]+)*/gi),
    numbers: count(text, /[0-9]+/g),
  }
}

export type Script = 'hangul' | 'japanese' | 'han' | 'latin'

/**
 * The script most of the text is written in, counting syllables / characters for
 * CJK scripts and words for Latin. Text with any kana counts its kanji as Japanese.
 * Returns null for empty text or a tie.
 */
export function dominantScript(text: string): Script | null {
  const c = countScripts(text)
  const scores: [Script, number][] = [
    ['hangul', c.hangul],
    ['japanese', c.kana > 0 ? c.kana + c.han : 0],
    ['han', c.kana > 0 ? 0 : c.han],
    ['latin', c.latinWords],
  ]
  scores.sort((a, b) => b[1] - a[1])
  if (scores[0][1] === 0 || scores[0][1] === scores[1][1]) return null
  return scores[0][0]
}

/** Scripts each spoken-language option (options.ts LANGUAGES) is normally written in. */
const LANGUAGE_SCRIPTS: Record<string, Script[]> = {
  ko: ['hangul'],
  // Japanese written only in kanji reads as han.
  ja: ['japanese', 'han'],
  zh: ['han'],
  enUS: ['latin'],
  enUK: ['latin'],
  es: ['latin'],
}

/**
 * The script the lines are written in when it does not fit the language setting,
 * else null (no setting, unknown setting, no clear script, or a match).
 */
export function languageMismatch(lines: string[], languageId: string | null): Script | null {
  const expected = languageId ? LANGUAGE_SCRIPTS[languageId] : undefined
  if (!expected) return null
  const found = dominantScript(lines.join(' '))
  return found && !expected.includes(found) ? found : null
}
