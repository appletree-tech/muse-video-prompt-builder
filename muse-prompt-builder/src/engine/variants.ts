// A/B variants (pure): the same form with one setting changed, a line diff against A,
// and a test sheet for generating each variant a few times and scoring it the same way.
// The official guide: one generation says little, results vary from take to take.

import { ACTING_TONES, DELIVERY, ENDINGS, REFERENCE_ROLES, optionsForPov, resolveDelivery } from '../data/options'
import type { FormState, Locale, Localized, MusicMode, Option } from '../data/types'
import { buildPrompt, type BuildResult } from './buildPrompt'

export const VARIANT_AXES = ['outputMode', 'tone', 'delivery', 'movement', 'ending', 'realism', 'musicMode'] as const
export type VariantAxis = (typeof VARIANT_AXES)[number]
export const MAX_VARIANTS = 4
export const VARIANT_LETTERS = ['A', 'B', 'C', 'D'] as const

const L = (ko: string, en: string): Localized => ({ ko, en })
const NONE = L('선택 안 함', 'None')
const MUSIC_MODE_LABELS: Record<MusicMode, Localized> = {
  music: L('음악 넣기', 'With music'),
  none: L('음악 없음', 'No music'),
  silentVideo: L('완전 무음', 'Fully silent'),
}
const OUTPUT_MODE_LABELS = { concise: L('간결', 'Concise'), detailed: L('상세', 'Detailed') }
const ON_OFF = { true: L('켬', 'On'), false: L('끔', 'Off') }

/** One alternative value for an axis; `apply` changes only that axis. */
export interface AxisChoice {
  key: string
  label: Localized
  apply: (draft: FormState) => void
}

export interface Variant {
  letter: (typeof VARIANT_LETTERS)[number]
  /** Value of the axis in this variant, e.g. "Understated, award-level". */
  label: Localized
  state: FormState
  result: BuildResult
}

const single = (options: Option[], current: string | null, set: (d: FormState, id: string | null) => void): AxisChoice[] =>
  [...options.map((o) => ({ key: o.id, label: o.label, id: o.id as string | null })), { key: 'none', label: NONE, id: null }]
    .filter((o) => o.id !== current)
    .map((o) => ({ key: o.key, label: o.label, apply: (d: FormState) => set(d, o.id) }))

/** Every value the axis can take other than the form's current one. */
function allChoices(base: FormState, axis: VariantAxis): AxisChoice[] {
  switch (axis) {
    case 'outputMode': {
      const other = base.outputMode === 'concise' ? 'detailed' : 'concise'
      return [{ key: other, label: OUTPUT_MODE_LABELS[other], apply: (d) => void (d.outputMode = other) }]
    }
    case 'tone':
      return single(ACTING_TONES, base.performance.tone, (d, id) => void (d.performance.tone = id))
    case 'delivery':
      return DELIVERY.map((o) => {
        const current = base.performance.delivery
        const on = current.includes(o.id)
        const next = on ? current.filter((id) => id !== o.id) : resolveDelivery([...current, o.id])
        const prefix = on ? '− ' : next.length > current.length ? '+ ' : ''
        return {
          key: o.id,
          label: L(prefix + o.label.ko, prefix + o.label.en),
          apply: (d: FormState) => void (d.performance.delivery = next),
        }
      })
    case 'movement':
      return single(optionsForPov('movement', base.pov), base.camera.movement, (d, id) => void (d.camera.movement = id))
    case 'ending':
      return single(ENDINGS, base.ending, (d, id) => void (d.ending = id))
    case 'realism':
      return [{ key: String(!base.realism), label: ON_OFF[String(!base.realism) as 'true' | 'false'], apply: (d) => void (d.realism = !base.realism) }]
    case 'musicMode':
      return (Object.keys(MUSIC_MODE_LABELS) as MusicMode[])
        .filter((m) => m !== base.audio.musicMode)
        .map((m) => ({ key: m, label: MUSIC_MODE_LABELS[m], apply: (d: FormState) => void (d.audio.musicMode = m) }))
  }
}

/** Label of the form's current value on an axis (variant A). */
export function currentLabel(base: FormState, axis: VariantAxis): Localized {
  switch (axis) {
    case 'outputMode':
      return OUTPUT_MODE_LABELS[base.outputMode]
    case 'tone':
      return ACTING_TONES.find((o) => o.id === base.performance.tone)?.label ?? NONE
    case 'delivery': {
      const on = DELIVERY.filter((o) => base.performance.delivery.includes(o.id))
      return on.length ? L(on.map((o) => o.label.ko).join(', '), on.map((o) => o.label.en).join(', ')) : NONE
    }
    case 'movement':
      return optionsForPov('movement', base.pov).find((o) => o.id === base.camera.movement)?.label ?? NONE
    case 'ending':
      return ENDINGS.find((o) => o.id === base.ending)?.label ?? NONE
    case 'realism':
      return ON_OFF[String(base.realism) as 'true' | 'false']
    case 'musicMode':
      return MUSIC_MODE_LABELS[base.audio.musicMode]
  }
}

function withChoice(base: FormState, choice: AxisChoice): FormState {
  const draft = structuredClone(base)
  choice.apply(draft)
  return draft
}

export function axisChoices(base: FormState, axis: VariantAxis): AxisChoice[] {
  const a = buildPrompt(base).prompt
  return allChoices(base, axis).filter((c) => {
    const result = buildPrompt(withChoice(base, c))
    return result.prompt !== a && !result.warnings.some((w) => w.level === 'error')
  })
}

/** A (the form as it is) plus one variant per chosen key, at most MAX_VARIANTS in all. */
export function buildVariants(base: FormState, axis: VariantAxis, keys: string[]): Variant[] {
  const choices = axisChoices(base, axis)
  const picked = keys
    .map((k) => choices.find((c) => c.key === k))
    .filter((c): c is AxisChoice => !!c)
    .slice(0, MAX_VARIANTS - 1)
  const states: [Localized, FormState][] = [[currentLabel(base, axis), base], ...picked.map((c): [Localized, FormState] => [c.label, withChoice(base, c)])]
  return states.map(([label, state], i) => ({ letter: VARIANT_LETTERS[i], label, state, result: buildPrompt(state) }))
}

export interface DiffLine {
  text: string
  /** True when the line is not in variant A (added or changed). */
  changed: boolean
}

/** Lines of `b`, each marked when it is not part of the longest common subsequence with `a`. */
export function diffLines(a: string, b: string): DiffLine[] {
  const x = a.split('\n')
  const y = b === '' ? [] : b.split('\n')
  // lcs[i][j] = LCS length of x[i..] and y[j..]; prompts are tens of lines, so O(n·m) is fine.
  const lcs = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0))
  for (let i = x.length - 1; i >= 0; i--) {
    for (let j = y.length - 1; j >= 0; j--) lcs[i][j] = x[i] === y[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1])
  }
  const out: DiffLine[] = []
  let i = 0
  let j = 0
  while (j < y.length) {
    if (i < x.length && x[i] === y[j]) {
      out.push({ text: y[j], changed: false })
      i++
      j++
    } else if (i < x.length && lcs[i + 1][j] >= lcs[i][j + 1]) {
      i++ // line only in A
    } else {
      out.push({ text: y[j], changed: true })
      j++
    }
  }
  return out
}

/** The validation kit's score items (docs/validation-kit.md). */
const SCORE_ITEMS: Localized[] = [
  L('순서', 'Order'),
  L('일관성', 'Consistency'),
  L('대사', 'Dialogue'),
  L('소리', 'Sound'),
  L('결함', 'Glitches'),
  L('자연스러움', 'Naturalness'),
  L('올릴 만한가', 'Postable'),
]

/**
 * Plain-text (Markdown) sheet: setup, each variant's prompt, the total seconds to
 * generate, and an empty 1–5 score table with one column per take.
 */
export function buildTestSheet(variants: Variant[], axisLabel: Localized, locale: Locale, takes = 2): string {
  const t = (v: Localized) => v[locale]
  const ko = locale === 'ko'
  const base = variants[0].state
  const seconds = base.format.duration
  const total = variants.length * takes * seconds
  const attach = variants[0].result.attachOrder.map((a) => `${a.tag} ${a.name} (${t(REFERENCE_ROLES.find((r) => r.id === a.role)!.label)})`)
  const columns = variants.flatMap((v) => Array.from({ length: takes }, (_, k) => `${v.letter}-${k + 1}`))
  const lines = [
    ko ? '# A/B 테스트 시트' : '# A/B test sheet',
    '',
    ko ? `- Muse 설정: 길이 ${seconds}초, 비율 ${base.format.ratio}` : `- Muse settings: ${seconds} s, ratio ${base.format.ratio}`,
    ko ? `- 첨부 (이 순서대로): ${attach.join(', ') || '없음'}` : `- Attach in this order: ${attach.join(', ') || 'none'}`,
    ko ? `- 비교: ${t(axisLabel)}` : `- Comparing: ${t(axisLabel)}`,
    ko
      ? `- 생성: 변형 ${variants.length}개 × ${takes}회 × ${seconds}초 = ${total}초`
      : `- Generations: ${variants.length} variants × ${takes} takes × ${seconds} s = ${total} s`,
    '',
  ]
  for (const v of variants) {
    lines.push(`## ${v.letter}: ${t(axisLabel)} = ${t(v.label)}${v.letter === 'A' ? (ko ? ' (지금 설정)' : ' (current form)') : ''}`, '', '```text', v.result.prompt, '```', '')
  }
  lines.push(
    ko ? '## 채점표 (1~5점, 같은 기준으로)' : '## Scores (1–5, same criteria for every take)',
    '',
    `| ${ko ? '항목' : 'Item'} | ${columns.join(' | ')} |`,
    `|---|${columns.map(() => '---').join('|')}|`,
    ...SCORE_ITEMS.map((item) => `| ${t(item)} | ${columns.map(() => ' ').join(' | ')} |`),
    '',
  )
  return lines.join('\n')
}
