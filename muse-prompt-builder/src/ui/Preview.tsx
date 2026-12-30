import { useState } from 'react'
import { REFERENCE_ROLES } from '../data/options'
import { getPreset } from '../data/presets'
import type { FormState, Localized, OutputMode } from '../data/types'
import { buildExpandInstruction, buildRefineInstruction, type BuildResult } from '../engine/buildPrompt'
import type { Update } from './Form'
import { UI, useT } from './i18n'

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
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

function CopyButton(props: { label: Localized; text: () => string; primary?: boolean; disabled?: boolean; badge?: Localized }) {
  const t = useT()
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={props.primary ? 'primary' : undefined}
      disabled={props.disabled}
      onClick={async () => {
        if (await copyText(props.text())) {
          setDone(true)
          setTimeout(() => setDone(false), 1500)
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

  return (
    <aside className="preview" aria-label={t(UI.preview)}>
      <div className="preview-head">
        <h2>{t(UI.preview)}</h2>
        <div className="segmented" role="radiogroup" aria-label={t(UI.outputMode)}>
          {(['concise', 'detailed'] as OutputMode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={state.outputMode === m}
              className={state.outputMode === m ? 'on' : undefined}
              onClick={() => update((d) => void (d.outputMode = m))}
            >
              {t(m === 'concise' ? UI.concise : UI.detailed)}
            </button>
          ))}
        </div>
      </div>
      {state.outputMode === 'concise' && <p className="help">{t(UI.conciseHelp)}</p>}

      <pre className="prompt" tabIndex={0}>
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

      <div className="actions">
        <CopyButton primary label={UI.copyPrompt} text={() => result.prompt} disabled={hasError} />
        <CopyButton label={UI.copyRefine} text={() => buildRefineInstruction(result.prompt)} disabled={hasError} />
        <CopyButton
          label={UI.copyExpand}
          badge={recommendExpand ? UI.recommended : undefined}
          text={() => buildExpandInstruction(result.prompt, state.presetId)}
          disabled={hasError}
        />
      </div>
      {recommendExpand && <p className="help">{t(UI.expandRecommendHelp)}</p>}
      <p className="help">{t(UI.refineHelp)}</p>
    </aside>
  )
}
