import { useCallback, useMemo, useRef, useEffect, useState } from 'react'
import { emptyFormState } from './data/defaults'
import { PRESETS, applyPreset, getPreset } from './data/presets'
import type { FormGroupId, FormState, Locale, PresetId } from './data/types'
import { buildPrompt } from './engine/buildPrompt'
import { Form, type Update } from './ui/Form'
import { Preview } from './ui/Preview'
import { LocaleContext, UI, initialLocale } from './ui/i18n'
import { PresetIcon } from './ui/icons'
import { STEPS } from './ui/steps'
import './App.css'

const ALL_GROUPS: FormGroupId[] = STEPS.flatMap((s) => s.groups)

/** Format and POV are always open; the rest follow the preset. */
const ALWAYS_OPEN: FormGroupId[] = ['format', 'pov']


export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [form, setForm] = useState<FormState | null>(null)
  const [step, setStep] = useState(0)
  // Bumped on preset/reset so <details> sections remount with the preset's open state.
  const [formKey, setFormKey] = useState(0)
  const t = (v: { ko: string; en: string }) => v[locale]

  const update: Update = useCallback((fn) => {
    setForm((prev) => {
      if (!prev) return prev
      const draft = structuredClone(prev)
      fn(draft)
      return draft
    })
  }, [])

  const start = (id: PresetId | null) => {
    setForm(id ? applyPreset(id) : emptyFormState())
    setStep(0)
    setFormKey((k) => k + 1)
  }

  const focusStep = useRef(false)
  useEffect(() => {
    if (focusStep.current) document.querySelector<HTMLElement>('.step-head h2')?.focus()
    focusStep.current = false
  }, [step])

  const goTo = (i: number) => {
    if (i === step) return
    setStep(i)
    focusStep.current = true
  }

  const result = useMemo(() => (form ? buildPrompt(form) : null), [form])
  const openGroups = form?.presetId ? [...ALWAYS_OPEN, ...getPreset(form.presetId).openGroups] : ALL_GROUPS
  const presetLabel = form?.presetId ? t(getPreset(form.presetId).label) : t(UI.blankStart)
  const warningCodes = new Set(result?.warnings.filter((w) => w.level !== 'info').map((w) => w.code))
  const current = STEPS[step]

  return (
    <LocaleContext.Provider value={locale}>
      <header className="topbar">
        <button type="button" className="brand" onClick={() => form && confirm(t(UI.changeConfirm)) && setForm(null)}>
          <span className="brand-mark" aria-hidden />
          <span>{t(UI.brand)}</span>
        </button>
        <div className="topbar-actions">
          {form && (
            <>
              <span className="badge">{presetLabel}</span>
              <button type="button" className="ghost" onClick={() => confirm(t(UI.changeConfirm)) && setForm(null)}>
                {t(UI.changePreset)}
              </button>
              <button type="button" className="ghost" onClick={() => confirm(t(UI.resetConfirm)) && start(form.presetId)}>
                {t(UI.reset)}
              </button>
            </>
          )}
          <div className="segmented" role="radiogroup" aria-label="Language">
            {(['ko', 'en'] as Locale[]).map((l) => (
              <button key={l} type="button" role="radio" aria-checked={locale === l} className={locale === l ? 'on' : undefined} onClick={() => setLocale(l)}>
                {l === 'ko' ? '한국어' : 'EN'}
              </button>
            ))}
          </div>
        </div>
      </header>

      {!form || !result ? (
        <main className="hero">
          <div className="hero-bg" aria-hidden />
          <p className="eyebrow">Muse Video 2</p>
          <h1>{t(UI.heroTitle)}</h1>
          <p className="hero-sub">{t(UI.appSubtitle)}</p>
          <h2 className="pick-title">{t(UI.pickPreset)}</h2>
          <div className="preset-grid">
            {PRESETS.map((p) => (
              <button key={p.id} type="button" className="preset-card" onClick={() => start(p.id)}>
                <span className="preset-icon">
                  <PresetIcon id={p.id} />
                </span>
                <strong>{t(p.label)}</strong>
                <span>{t(p.description)}</span>
              </button>
            ))}
          </div>
          <button type="button" className="link" onClick={() => start(null)}>
            {t(UI.blankStart)} →
          </button>
        </main>
      ) : (
        <main className="workspace">
          <div className="wizard">
            <nav className="stepper" aria-label={t(UI.steps)}>
              <ol>
                {STEPS.map((s, i) => {
                  const flagged = s.warnings.some((c) => warningCodes.has(c))
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        className={i === step ? 'step on' : i < step ? 'step done' : 'step'}
                        aria-current={i === step ? 'step' : undefined}
                        onClick={() => goTo(i)}
                      >
                        <span className="step-num">{i + 1}</span>
                        <span className="step-label">{t(s.label)}</span>
                        {flagged && <span className="step-flag" aria-label={t(UI.warnings)} />}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>

            <div className="step-head">
              <p className="step-count">
                {step + 1} / {STEPS.length}
              </p>
              <h2 tabIndex={-1}>{t(current.label)}</h2>
              <p className="help">{t(current.description)}</p>
            </div>

            <Form key={`${formKey}-${step}`} state={form} update={update} openGroups={openGroups} visibleGroups={current.groups} />

            <div className="step-nav">
              <button type="button" className="ghost" disabled={step === 0} onClick={() => goTo(step - 1)}>
                ← {t(UI.prev)}
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" className="primary" onClick={() => goTo(step + 1)}>
                  {t(UI.next)}: {t(STEPS[step + 1].label)} →
                </button>
              ) : (
                <span className="help">{t(UI.doneHint)}</span>
              )}
            </div>
          </div>
          <Preview state={form} update={update} result={result} />
        </main>
      )}
      <footer className="footer">{t(UI.footer)}</footer>
    </LocaleContext.Provider>
  )
}
