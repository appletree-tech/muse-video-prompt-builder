import { useCallback, useEffect, useMemo, useState } from 'react'
import { emptyFormState } from './data/defaults'
import { PRESETS, applyPreset, getPreset } from './data/presets'
import type { FormGroupId, FormState, Locale, PresetId } from './data/types'
import { buildPrompt } from './engine/buildPrompt'
import { Segmented } from './ui/fields'
import { Form, type Update } from './ui/Form'
import { Preview } from './ui/Preview'
import { LocaleContext, UI, initialLocale } from './ui/i18n'
import './App.css'

const ALL_GROUPS: FormGroupId[] = [
  'format', 'situation', 'references', 'scene', 'pov', 'camera', 'style', 'timeline',
  'performance', 'voice', 'realism', 'onScreenText', 'audio', 'ending', 'exclusions',
]

/** Format and POV are always open; the rest follow the preset. */
const ALWAYS_OPEN: FormGroupId[] = ['format', 'pov']

export default function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [form, setForm] = useState<FormState | null>(null)
  // Bumped on preset/reset so <details> sections remount with the preset's open state.
  const [formKey, setFormKey] = useState(0)
  const t = (v: { ko: string; en: string }) => v[locale]

  // Screen readers and the browser follow the UI language (index.html starts as "ko").
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = UI.docTitle[locale]
  }, [locale])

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
    setFormKey((k) => k + 1)
  }

  const result = useMemo(() => (form ? buildPrompt(form) : null), [form])
  const openGroups = form?.presetId ? [...ALWAYS_OPEN, ...getPreset(form.presetId).openGroups] : ALL_GROUPS
  const presetLabel = form?.presetId ? t(getPreset(form.presetId).label) : t(UI.blankStart)

  return (
    <LocaleContext.Provider value={locale}>
      <header className="topbar">
        <div>
          <h1>{t(UI.appTitle)}</h1>
          <p className="subtitle">{t(UI.appSubtitle)}</p>
        </div>
        <div className="topbar-actions">
          {form && (
            <>
              <span className="badge">{presetLabel}</span>
              <button type="button" onClick={() => confirm(t(UI.changeConfirm)) && setForm(null)}>
                {t(UI.changePreset)}
              </button>
              <button type="button" onClick={() => confirm(t(UI.resetConfirm)) && start(form.presetId)}>
                {t(UI.reset)}
              </button>
            </>
          )}
          <Segmented<Locale>
            label={t(UI.languageGroup)}
            options={[
              { value: 'ko', label: '한국어', lang: 'ko' },
              { value: 'en', label: 'English', lang: 'en' },
            ]}
            value={locale}
            onChange={setLocale}
          />
        </div>
      </header>

      {!form || !result ? (
        <main className="picker">
          <h2>{t(UI.pickPreset)}</h2>
          <div className="preset-grid">
            {PRESETS.map((p) => (
              <button key={p.id} type="button" className="preset-card" onClick={() => start(p.id)}>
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
          <Form key={formKey} state={form} update={update} openGroups={openGroups} />
          <Preview state={form} update={update} result={result} />
        </main>
      )}
      <footer className="footer">{t(UI.footer)}</footer>
    </LocaleContext.Provider>
  )
}
