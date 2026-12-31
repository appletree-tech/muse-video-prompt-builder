import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { Localized, Option } from '../data/types'
import { UI, useT } from './i18n'

export function Section(props: { title: Localized; defaultOpen: boolean; children: ReactNode; flat?: boolean }) {
  const t = useT()
  if (props.flat) return <div className="section flat">{props.children}</div>
  return (
    <details className="section" open={props.defaultOpen}>
      <summary>{t(props.title)}</summary>
      <div className="section-body">{props.children}</div>
    </details>
  )
}

export function Field(props: { label: Localized; help?: Localized; children: (id: string) => ReactNode }) {
  const t = useT()
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{t(props.label)}</label>
      {props.children(id)}
      {props.help && <p className="help">{t(props.help)}</p>}
    </div>
  )
}

export function OptionSelect(props: {
  label: Localized
  options: Option[]
  value: string | null
  onChange: (id: string | null) => void
  allowNone?: boolean
}) {
  const t = useT()
  return (
    <Field label={props.label}>
      {(id) => (
        <select id={id} value={props.value ?? ''} onChange={(e) => props.onChange(e.target.value || null)}>
          {props.allowNone !== false && <option value="">{t(UI.none)}</option>}
          {props.options.map((o) => (
            <option key={o.id} value={o.id}>
              {t(o.label)}
            </option>
          ))}
        </select>
      )}
    </Field>
  )
}

export function ChipMulti(props: { label: Localized; options: Option[]; value: string[]; onChange: (ids: string[]) => void }) {
  const t = useT()
  const toggle = (id: string) =>
    props.onChange(props.value.includes(id) ? props.value.filter((v) => v !== id) : [...props.value, id])
  return (
    <fieldset className="field chips">
      <legend>{t(props.label)}</legend>
      {props.options.map((o) => (
        <button
          type="button"
          key={o.id}
          className={props.value.includes(o.id) ? 'chip on' : 'chip'}
          aria-pressed={props.value.includes(o.id)}
          onClick={() => toggle(o.id)}
        >
          {t(o.label)}
        </button>
      ))}
    </fieldset>
  )
}

export function TextInput(props: {
  label: Localized
  value: string
  onChange: (v: string) => void
  placeholder?: Localized
  multiline?: boolean
  help?: Localized
}) {
  const t = useT()
  const ph = props.placeholder ? t(props.placeholder) : undefined
  return (
    <Field label={props.label} help={props.help}>
      {(id) =>
        props.multiline ? (
          <textarea id={id} rows={2} value={props.value} placeholder={ph} onChange={(e) => props.onChange(e.target.value)} />
        ) : (
          <input id={id} type="text" value={props.value} placeholder={ph} onChange={(e) => props.onChange(e.target.value)} />
        )
      }
    </Field>
  )
}

/**
 * Number input that keeps the raw text while typing and only commits
 * (parsed and clamped) on blur or Enter, so "25" isn't clamped at "2".
 */
export function NumberInput(props: {
  id?: string
  value: number | null
  onCommit: (v: number | null) => void
  min: number
  max: number
  step?: number
  allowEmpty?: boolean
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    if (draft === null) return
    const n = Number(draft)
    if (draft.trim() === '' && props.allowEmpty) props.onCommit(null)
    else if (Number.isFinite(n) && draft.trim() !== '') {
      const step = props.step ?? 1
      const rounded = Math.round(n / step) * step
      props.onCommit(Math.min(props.max, Math.max(props.min, Math.round(rounded * 10) / 10)))
    }
    setDraft(null)
  }
  return (
    <input
      id={props.id}
      type="number"
      inputMode="decimal"
      min={props.min}
      max={props.max}
      step={props.step ?? 1}
      value={draft ?? (props.value ?? '')}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => e.key === 'Enter' && commit()}
    />
  )
}

export function Toggle(props: { label: Localized; checked: boolean; onChange: (v: boolean) => void }) {
  const t = useT()
  return (
    <label className="toggle">
      <input type="checkbox" checked={props.checked} onChange={(e) => props.onChange(e.target.checked)} />
      <span>{t(props.label)}</span>
    </label>
  )
}

/**
 * Single-choice button group with the ARIA radio pattern: one Tab stop (the
 * selected button), arrow keys and Home/End move the selection and the focus.
 * Labels arrive translated; `lang` marks a label written in another language.
 */
export function Segmented<T extends string>(props: {
  label: string
  options: { value: T; label: string; lang?: string }[]
  value: T
  onChange: (value: T) => void
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const n = props.options.length
  const selected = Math.max(0, props.options.findIndex((o) => o.value === props.value))
  const select = (i: number) => {
    const next = (i + n) % n
    props.onChange(props.options[next].value)
    buttons.current[next]?.focus()
  }
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const target: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }
    if (!(e.key in target)) return
    e.preventDefault()
    select(target[e.key])
  }
  return (
    <div className="segmented" role="radiogroup" aria-label={props.label}>
      {props.options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => void (buttons.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={i === selected}
          tabIndex={i === selected ? 0 : -1}
          lang={o.lang}
          className={i === selected ? 'on' : undefined}
          onClick={() => props.onChange(o.value)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
