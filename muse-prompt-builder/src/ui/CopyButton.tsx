import { useState } from 'react'
import type { Localized } from '../data/types'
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
