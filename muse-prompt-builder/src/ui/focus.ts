// Focus helpers shared by the skip link, the mobile bar and the preview.

export const PREVIEW_HEADING_ID = 'preview-title'

/** Scrolls the preview into view and moves focus to its heading. */
export function focusPreview() {
  const heading = document.getElementById(PREVIEW_HEADING_ID)
  if (!heading) return
  heading.scrollIntoView({ block: 'start' })
  heading.focus({ preventScroll: true })
}
