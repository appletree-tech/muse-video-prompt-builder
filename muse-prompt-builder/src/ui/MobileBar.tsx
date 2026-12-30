import type { ReactNode } from 'react'
import { focusPreview } from './focus'
import { UI, useT } from './i18n'

/**
 * Bottom bar for narrow screens (CSS shows it at 900px and below), where the
 * preview sits below a long form: jump to the preview or copy from anywhere.
 */
export function MobileBar(props: { hidden: boolean; warningCount: number; copyButton: ReactNode }) {
  const t = useT()
  return (
    <div className="mobile-bar" hidden={props.hidden}>
      <button type="button" onClick={focusPreview}>
        {t(UI.viewPreview)}
        {props.warningCount > 0 && (
          <span className="count">
            <span className="visually-hidden">{t(UI.warnings)} </span>
            {props.warningCount}
          </span>
        )}
      </button>
      {props.copyButton}
    </div>
  )
}
