import { Fragment, useContext, useId, useRef, useState, type KeyboardEvent } from 'react'
import type { FormState, Localized } from '../data/types'
import { MAX_VARIANTS, VARIANT_AXES, axisChoices, buildTestSheet, buildVariants, diffLines, type VariantAxis } from '../engine/variants'
import { CopyButton, type CopyStatus } from './CopyButton'
import { GROUP_LABELS, LocaleContext, UI, VARIANT_TEXT, useT } from './i18n'

const AXIS_LABELS: Record<VariantAxis, Localized> = {
  outputMode: UI.outputMode,
  tone: UI.tone,
  delivery: UI.delivery,
  movement: UI.movement,
  ending: UI.ending,
  realism: GROUP_LABELS.realism,
  musicMode: UI.musicMode,
}

/** Collapsed section under the preview: A (the form) against up to three one-setting changes. */
export function Variants(props: { state: FormState; onCopy: (status: CopyStatus) => void }) {
  const { state } = props
  const t = useT()
  const locale = useContext(LocaleContext)
  const id = useId()
  const [axis, setAxis] = useState<VariantAxis>('outputMode')
  const [picked, setPicked] = useState<string[]>([])
  const [tab, setTab] = useState(0)
  const [takes, setTakes] = useState(2)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const choices = axisChoices(state, axis)
  // Keep the user's picks that still apply; start with the first alternative.
  const valid = picked.filter((k) => choices.some((c) => c.key === k))
  const keys = valid.length > 0 ? valid : choices.slice(0, 1).map((c) => c.key)
  const variants = buildVariants(state, axis, keys)
  const active = Math.min(tab, variants.length - 1)
  const shown = variants[active]
  const lines = diffLines(variants[0].result.prompt, shown.result.prompt).map((l) => (active === 0 ? { ...l, changed: false } : l))
  const changed = lines.filter((l) => l.changed).length
  const anyError = variants.some((v) => v.result.warnings.some((w) => w.level === 'error'))

  const toggle = (key: string) =>
    setPicked(keys.includes(key) ? keys.filter((k) => k !== key) : keys.length < MAX_VARIANTS - 1 ? [...keys, key] : keys)
  const selectTab = (i: number) => {
    const next = (i + variants.length) % variants.length
    setTab(next)
    tabs.current[next]?.focus()
  }
  const onTabKey = (e: KeyboardEvent, i: number) => {
    const target: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: variants.length - 1 }
    if (!(e.key in target)) return
    e.preventDefault()
    selectTab(target[e.key])
  }

  return (
    <details className="variants">
      <summary>{t(UI.variantsTitle)}</summary>
      <div className="variants-body">
        <p className="help">{t(UI.variantsHelp)}</p>
        <div className="field">
          <label htmlFor={`${id}-axis`}>{t(UI.variantAxis)}</label>
          <select
            id={`${id}-axis`}
            value={axis}
            onChange={(e) => {
              setAxis(e.target.value as VariantAxis)
              setPicked([])
              setTab(0)
            }}
          >
            {VARIANT_AXES.map((a) => (
              <option key={a} value={a}>
                {t(AXIS_LABELS[a])}
              </option>
            ))}
          </select>
        </div>
        {choices.length === 0 ? (
          <p className="help">{t(UI.variantNoChoices)}</p>
        ) : (
          <>
            <fieldset className="field chips">
              <legend>{t(UI.variantValues)}</legend>
              {choices.map((c) => (
                <button
                  type="button"
                  key={c.key}
                  className={keys.includes(c.key) ? 'chip on' : 'chip'}
                  aria-pressed={keys.includes(c.key)}
                  disabled={!keys.includes(c.key) && keys.length >= MAX_VARIANTS - 1}
                  onClick={() => toggle(c.key)}
                >
                  {t(c.label)}
                </button>
              ))}
            </fieldset>
            <div className="tabs" role="tablist" aria-label={t(UI.variantsTitle)}>
              {variants.map((v, i) => {
                const count = v.result.warnings.length
                return (
                  <button
                    key={v.letter}
                    ref={(el) => void (tabs.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${i}`}
                    aria-selected={i === active}
                    aria-controls={`${id}-panel`}
                    tabIndex={i === active ? 0 : -1}
                    className={i === active ? 'on' : undefined}
                    onClick={() => setTab(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                  >
                    {v.letter}: {t(v.label)}
                    {count > 0 && (
                      <span className="count">
                        <span className="visually-hidden">{t(UI.warnings)} </span>
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <div className="variant-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
              <p className="meta">{active === 0 ? t(UI.variantBase) : t(VARIANT_TEXT.changed(changed))}</p>
              <pre className="variant-prompt" tabIndex={0} lang="en" aria-label={t(VARIANT_TEXT.prompt(shown.letter))}>
                {lines.map((l, i) => (
                  <Fragment key={i}>
                    {l.changed ? <mark>{l.text}</mark> : l.text}
                    {i < lines.length - 1 && '\n'}
                  </Fragment>
                ))}
              </pre>
              <div className="actions">
                <CopyButton
                  label={VARIANT_TEXT.copy(shown.letter)}
                  copied={VARIANT_TEXT.copied(shown.letter)}
                  text={() => shown.result.prompt}
                  prompt={variants[0].result.prompt}
                  onCopy={props.onCopy}
                  disabled={shown.result.warnings.some((w) => w.level === 'error')}
                />
              </div>
            </div>
            <div className="row">
              <div className="field">
                <label htmlFor={`${id}-takes`}>{t(UI.variantTakes)}</label>
                <select id={`${id}-takes`} value={takes} onChange={(e) => setTakes(Number(e.target.value))}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <CopyButton
                label={UI.copySheet}
                copied={UI.copiedSheet}
                text={() => buildTestSheet(variants, AXIS_LABELS[axis], locale, takes)}
                prompt={variants[0].result.prompt}
                onCopy={props.onCopy}
                disabled={anyError}
              />
            </div>
            <p className="help">{t(VARIANT_TEXT.total(variants.length, takes, state.format.duration))}</p>
          </>
        )}
      </div>
    </details>
  )
}
