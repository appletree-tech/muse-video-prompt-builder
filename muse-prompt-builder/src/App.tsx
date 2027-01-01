import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { emptyFormState } from './data/defaults'
import { PRESETS, applyPreset, getPreset } from './data/presets'
import type { FormGroupId, FormState, Locale, PresetId } from './data/types'
import { buildPrompt } from './engine/buildPrompt'
import { decodeShareState, readShareFragment } from './engine/share'
import { MAX_REFERENCE_IMPORT_BYTES, parseReferenceImport } from './engine/referenceImport'
import { Segmented } from './ui/fields'
import { focusPreview, PREVIEW_HEADING_ID } from './ui/focus'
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
  const localeRef = useRef(locale)
  useEffect(() => void (localeRef.current = locale), [locale])
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState | null>(null)
  // The form as it was when the preset was picked; anything else is unsaved input.
  const [baseline, setBaseline] = useState<string | null>(null)
  // Bumped on preset/reset so <details> sections remount with the preset's open state.
  const [formKey, setFormKey] = useState(0)
  // Share links (#s=...) are read once on load and on later hash changes.
  const [opening, setOpening] = useState(() => readShareFragment(window.location.hash) !== null)
  const [shareNotice, setShareNotice] = useState<'loaded' | 'failed' | null>(null)
  const [importNotice, setImportNotice] = useState<{ ok: boolean; path?: string } | null>(null)
  const [reviewNotes, setReviewNotes] = useState<string[]>([])
  const [importBusy, setImportBusy] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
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

  // Where focus goes after the screen changes: the first form group after a preset
  // pick or reset, the picker heading after "Change preset". Otherwise it would fall
  // back to <body> and keyboard users would start over from the top.
  const pendingFocus = useRef<string | null>(null)
  useEffect(() => {
    if (!pendingFocus.current) return
    document.querySelector<HTMLElement>(pendingFocus.current)?.focus()
    pendingFocus.current = null
  }, [form, formKey, step])

  const goTo = (i: number) => {
    if (i === step) document.querySelector<HTMLElement>('.step-head h2')?.focus()
    else {
      pendingFocus.current = '.step-head h2'
      setStep(i)
    }
  }

  const start = (id: PresetId | null) => {
    const next = id ? applyPreset(id) : emptyFormState()
    setForm(next)
    setBaseline(JSON.stringify(next))
    setStep(0)
    setFormKey((k) => k + 1)
    setShareNotice(null)
    setImportNotice(null)
    setReviewNotes([])
    pendingFocus.current = '.workspace .section > summary'
  }
  const backToPicker = () => {
    setForm(null)
    setShareNotice(null)
    setImportNotice(null)
    setReviewNotes([])
    pendingFocus.current = '.picker h2'
  }

  const dirtyRef = useRef(false)
  const importFile = async (file: File) => {
    setImportBusy(true)
    try {
      const imported = file.size > MAX_REFERENCE_IMPORT_BYTES
        ? { ok: false as const, path: 'file size (64 KiB)' }
        : parseReferenceImport(await file.text())
      if (!imported.ok) {
        setImportNotice(imported)
        return
      }
      if (dirtyRef.current && !confirm(t(UI.importReplaceConfirm))) return
      setForm(imported.state)
      setBaseline(JSON.stringify(imported.state))
      setStep(0)
      setFormKey(k => k + 1)
      setShareNotice(null)
      setReviewNotes(imported.reviewNotes)
      setImportNotice({ ok: true })
      pendingFocus.current = '.workspace .section > summary'
    } catch {
      setImportNotice({ ok: false, path: 'file' })
    } finally {
      setImportBusy(false)
    }
  }
  useEffect(() => {
    const open = async () => {
      const fragment = readShareFragment(window.location.hash)
      if (fragment === null) return
      // Clear the link data from the address bar and this history entry right away.
      history.replaceState(null, '', window.location.pathname + window.location.search)
      if (dirtyRef.current && !confirm(UI.shareReplaceConfirm[localeRef.current])) return
      setOpening(true)
      const state = await decodeShareState(fragment)
      if (state) {
        setReviewNotes([])
        setImportNotice(null)
        setForm(state)
        setBaseline(JSON.stringify(state))
        setStep(0)
        setFormKey((k) => k + 1)
        pendingFocus.current = '.workspace .section > summary'
      }
      setShareNotice(state ? 'loaded' : 'failed')
      setOpening(false)
    }
    void open()
    const onHashChange = () => void open()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const result = useMemo(() => (form ? buildPrompt(form) : null), [form])

  // Nothing is stored, so ask before a reload or tab close throws away input.
  // The browser shows its own wording and only asks after the user interacted.
  const dirty = useMemo(() => form !== null && JSON.stringify(form) !== baseline, [form, baseline])
  useEffect(() => void (dirtyRef.current = dirty), [dirty])
  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = true // older browsers
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])
  const openGroups = form?.presetId ? [...ALWAYS_OPEN, ...getPreset(form.presetId).openGroups] : ALL_GROUPS
  const presetLabel = form?.presetId ? t(getPreset(form.presetId).label) : t(UI.blankStart)

  const warningCodes = new Set(result?.warnings.filter((w) => w.level !== 'info').map((w) => w.code))
  const current = STEPS[step]

  return (
    <LocaleContext.Provider value={locale}>
      {form && (
        <a
          className="skip-link"
          href={`#${PREVIEW_HEADING_ID}`}
          onClick={(e) => {
            e.preventDefault() // no #fragment in the address bar
            focusPreview()
          }}
        >
          {t(UI.skipToPreview)}
        </a>
      )}
      <header className="topbar">
        <button type="button" className="brand" disabled={!form} onClick={() => confirm(t(UI.changeConfirm)) && backToPicker()}>
          <span className="brand-mark" aria-hidden />
          <span>{t(UI.brand)}</span>
        </button>
        <div className="topbar-actions">
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            aria-label={t(UI.importReference)}
            hidden
            disabled={opening || importBusy}
            onChange={(e) => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (file) void importFile(file)
            }}
          />
          <button type="button" className="ghost" disabled={opening || importBusy} onClick={() => fileInput.current?.click()}>
            {t(importBusy ? UI.importBusy : UI.importReference)}
          </button>
          <a className="link" href={import.meta.env.BASE_URL + 'reference-import.schema.json'} download>
            {t(UI.importSchema)}
          </a>
          {form && (
            <>
              <span className="badge">{presetLabel}</span>
              <button type="button" className="ghost" onClick={() => confirm(t(UI.changeConfirm)) && backToPicker()}>
                {t(UI.changePreset)}
              </button>
              <button type="button" className="ghost" onClick={() => confirm(t(UI.resetConfirm)) && start(form.presetId)}>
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

      {/* Always rendered so the share-link notice is announced when it appears. */}
      <div role="status" className="notice-region">
        {importNotice && (
          <div className={`notice ${importNotice.ok ? 'loaded' : 'failed'}`}>
            <span>{t(importNotice.ok ? UI.importLoaded : UI.importFailed)}{importNotice.path && ` (${importNotice.path})`}</span>
            <button type="button" className="link" onClick={() => setImportNotice(null)}>{t(UI.dismiss)}</button>
          </div>
        )}
        {reviewNotes.length > 0 && (
          <div className="notice loaded">
            <div>
              <strong>{t(UI.importReview)}</strong>
              <ul>{reviewNotes.map((note, i) => <li key={i}>{note}</li>)}</ul>
            </div>
            <button type="button" className="link" onClick={() => setReviewNotes([])}>{t(UI.dismiss)}</button>
          </div>
        )}
        {shareNotice && (
          <div className={`notice ${shareNotice}`}>
            <span>{t(shareNotice === 'loaded' ? UI.shareLoaded : UI.shareFailed)}</span>
            <button type="button" className="link" onClick={() => setShareNotice(null)}>
              {t(UI.dismiss)}
            </button>
          </div>
        )}
      </div>

      {opening ? (
        <main className="picker">
          <p>{t(UI.shareOpening)}</p>
        </main>
      ) : !form || !result ? (
        <main className="picker hero">
          <div className="hero-bg" aria-hidden />
          <p className="eyebrow">Muse Video 2</p>
          <h1>{t(UI.heroTitle)}</h1>
          <p className="hero-sub">{t(UI.appSubtitle)}</p>
          <h2 className="pick-title" tabIndex={-1}>{t(UI.pickPreset)}</h2>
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
