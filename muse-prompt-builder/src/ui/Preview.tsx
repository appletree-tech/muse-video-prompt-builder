import { useEffect, useMemo, useRef, useState } from 'react'
import { REFERENCE_ROLES } from '../data/options'
import { getPreset } from '../data/presets'
import type { FormState, Localized, OutputMode } from '../data/types'
import { buildExpandInstruction, buildRefineInstruction, type BuildResult } from '../engine/buildPrompt'
import { createShareFragment, type ShareFragment } from '../engine/share'
import { Segmented } from './fields'
import { PREVIEW_HEADING_ID } from './focus'
import type { Update } from './Form'
import { SHARE_TEXT, UI, useT } from './i18n'
import { MobileBar } from './MobileBar'

/** Links past this length get cut by some messengers. */
const LONG_LINK = 8000

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    try {
      ta.select()
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      ta.remove()
    }
  }
}

/** Result of the last copy, announced in the preview's status line. */
export type CopyStatus = { ok: true; message: Localized } | { ok: false; message: Localized; text: string; prompt: string }

export function CopyButton(props: {
  label: Localized
  /** Status message on success, e.g. "Prompt copied." */
  copied: Localized
  text: () => string
  /** The prompt the text was built from, to drop a stale manual-copy box. */
  prompt: string
  onCopy: (status: CopyStatus) => void
  primary?: boolean
  disabled?: boolean
  badge?: Localized
}) {
  const t = useT()
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={props.primary ? 'primary' : undefined}
      disabled={props.disabled}
      onClick={async () => {
        const text = props.text()
        if (await copyText(text)) {
          setDone(true)
          setTimeout(() => setDone(false), 1500)
          props.onCopy({ ok: true, message: props.copied })
        } else {
          props.onCopy({ ok: false, message: UI.copyFailed, text, prompt: props.prompt })
        }
      }}
    >
      {done ? `✓ ${t(UI.copied)}` : t(props.label)}
      {props.badge && !done && <span className="rec">{t(props.badge)}</span>}
    </button>
  )
}

export function Preview(props: { state: FormState; update: Update; result: BuildResult }) {
  const { state, update, result } = props
  const t = useT()
  const words = result.prompt.split(/\s+/).filter(Boolean).length
  const hasError = result.warnings.some((w) => w.level === 'error')
  const recommendExpand = state.presetId ? getPreset(state.presetId).recommendExpand : false

  const [status, setStatus] = useState<CopyStatus | null>(null)
  const manualCopy = useRef<HTMLTextAreaElement>(null)
  // Copy failed: the text waits, selected, in a box the user can copy from by hand.
  const failed = status && !status.ok && status.prompt === result.prompt ? status : null
  useEffect(() => {
    if (!status) return
    if (!status.ok) {
      manualCopy.current?.focus()
      manualCopy.current?.select()
      return
    }
    const timer = setTimeout(() => setStatus(null), 4000)
    return () => clearTimeout(timer)
  }, [status])

  // The mobile bar steps aside while the preview's own buttons are on screen
  // and while the on-screen keyboard takes up the bottom of the viewport.
  const actions = useRef<HTMLDivElement>(null)
  const [actionsVisible, setActionsVisible] = useState(false)
  const [keyboardOpen, setKeyboardOpen] = useState(false)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || !actions.current) return
    const observer = new IntersectionObserver(([entry]) => setActionsVisible(entry.isIntersecting))
    observer.observe(actions.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    const onResize = () => setKeyboardOpen(viewport.height < window.innerHeight * 0.75)
    viewport.addEventListener('resize', onResize)
    return () => viewport.removeEventListener('resize', onResize)
  }, [])

  // The share link is built ahead of the click: some browsers only allow a clipboard
  // write right inside the click, with no waiting for compression.
  const [share, setShare] = useState<ShareFragment | null>(null)
  useEffect(() => {
    let current = true
    void createShareFragment(state).then((link) => current && setShare(link))
    return () => void (current = false)
  }, [state])
  const shareUrl = useMemo(() => {
    if (!share?.ok) return null
    const url = new URL(window.location.href)
    url.hash = share.fragment
    return url.toString()
  }, [share])

  const copyPrompt = (
    <CopyButton
      primary
      label={UI.copyPrompt}
      copied={UI.copiedPrompt}
      text={() => result.prompt}
      prompt={result.prompt}
      onCopy={setStatus}
      disabled={hasError}
    />
  )

  return (
    <>
      <aside className="preview" id="preview" aria-label={t(UI.preview)}>
        <div className="preview-head">
          <h2 id={PREVIEW_HEADING_ID} tabIndex={-1}>
            {t(UI.preview)}
          </h2>
          <Segmented<OutputMode>
            label={t(UI.outputMode)}
            options={[
              { value: 'concise', label: t(UI.concise) },
              { value: 'detailed', label: t(UI.detailed) },
            ]}
            value={state.outputMode}
            onChange={(m) => update((d) => void (d.outputMode = m))}
          />
        </div>
        {state.outputMode === 'concise' && <p className="help">{t(UI.conciseHelp)}</p>}

        <pre className="prompt" tabIndex={0} lang="en" aria-label={t(UI.promptText)}>
          {result.prompt}
        </pre>
        <p className="meta">
          {t(UI.charCount)}: {result.prompt.length.toLocaleString()} · {words} {t(UI.wordCount)}
        </p>

        {result.warnings.length > 0 && (
          <section className="warnings">
            <h3>{t(UI.warnings)}</h3>
            <ul>
              {result.warnings.map((w, i) => (
                <li key={i} className={`w-${w.level}`}>
                  {t(w.message)}
                  <span className="source">
                    {t(UI.source)}: {t(w.source)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {result.attachOrder.length > 0 && (
          <section className="attach">
            <h3>{t(UI.attachTitle)}</h3>
            <ol>
              {result.attachOrder.map((a) => (
                <li key={a.tag}>
                  <code>{a.tag}</code> {a.name} ({t(REFERENCE_ROLES.find((r) => r.id === a.role)!.label)})
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="actions" ref={actions}>
          {copyPrompt}
          <CopyButton
            label={UI.copyRefine}
            copied={UI.copiedRefine}
            text={() => buildRefineInstruction(result.prompt)}
            prompt={result.prompt}
            onCopy={setStatus}
            disabled={hasError}
          />
          <CopyButton
            label={UI.copyExpand}
            copied={UI.copiedExpand}
            badge={recommendExpand ? UI.recommended : undefined}
            text={() => buildExpandInstruction(result.prompt, state.presetId)}
            prompt={result.prompt}
            onCopy={setStatus}
            disabled={hasError}
          />
          <CopyButton
            label={UI.copyShare}
            copied={UI.copiedShare}
            text={() => shareUrl ?? ''}
            prompt={result.prompt}
            onCopy={setStatus}
            disabled={!shareUrl}
          />
        </div>
        {/* Always rendered so screen readers pick up each new message. */}
        <p className="visually-hidden" role="status">
          {status && (status.ok || failed) ? t(status.message) : ''}
        </p>
        {failed && (
          <div className="manual-copy">
            <p className="copy-failed">{t(UI.copyFailed)}</p>
            <textarea ref={manualCopy} readOnly rows={6} aria-label={t(UI.manualCopy)} value={failed.text} />
          </div>
        )}
        {recommendExpand && <p className="help">{t(UI.expandRecommendHelp)}</p>}
        <p className="help">{t(UI.refineHelp)}</p>
        <p className="help">
          {t(UI.shareHelp)}
          {shareUrl && shareUrl.length > LONG_LINK && ` ${t(SHARE_TEXT.long(shareUrl.length))}`}
          {share && !share.ok && ` ${t(share.reason === 'tooLong' ? UI.shareTooLong : UI.shareUnsupported)}`}
        </p>
      </aside>
      <MobileBar hidden={actionsVisible || keyboardOpen} warningCount={result.warnings.length} copyButton={copyPrompt} />
    </>
  )
}
