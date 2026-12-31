import type { PresetId } from '../data/types'

// Simple 24px line icons (1.6 stroke) so every OS renders the same set.
const paths: Record<PresetId, string[]> = {
  ugcTalkingHead: ['M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z', 'M6 11a6 6 0 0 0 12 0', 'M12 17v4', 'M9 21h6'],
  productAd: ['M6 8h12l-1 12H7L6 8Z', 'M9 8V6a3 3 0 0 1 6 0v2'],
  danceTrend: ['M9 18V6l10-2v12', 'M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z', 'M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z'],
  animeMv: ['M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3L12 3Z', 'M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z'],
  cinematicActing: ['M4 9h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9Z', 'M4 9l1.5-4.5 14 3L19 9', 'M9 5.5l2 3.5', 'M14 6.5l2 3'],
}

export function PresetIcon({ id }: { id: PresetId }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[id].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
