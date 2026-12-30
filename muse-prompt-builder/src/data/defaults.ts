import type { FormState } from './types'
import { DURATION_DEFAULT } from './types'

export function emptyFormState(): FormState {
  return {
    presetId: null,
    format: { ratio: '9:16', duration: DURATION_DEFAULT, continuous: true },
    situation: '',
    references: [],
    hideSheetLayout: false,
    scene: { location: '', timeOfDay: null, weather: null, lighting: null, colorTemp: null, mood: null },
    pov: 'proppedPhone',
    camera: { shotSize: null, angle: null, movement: null, lens: null, phoneTexture: [] },
    style: { visual: null, color: null, texture: null },
    timeline: [],
    performance: { emotion: '', delivery: [], tone: null },
    voice: { language: null, description: '' },
    realism: false,
    onScreenText: [],
    audio: { sfx: '', musicMode: 'none', genre: null, bpm: null, musicMood: '', syncCutsToBeat: false, musicFromStart: true },
    ending: null,
    exclusions: { standard: [], custom: '' },
    outputMode: 'detailed',
  }
}

let idCounter = 0

/**
 * Local id for list keys. `crypto.randomUUID` only exists in secure contexts
 * (HTTPS or localhost), so fall back to a counter elsewhere.
 */
export const newId = (): string =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `id-${Date.now().toString(36)}-${(idCounter++).toString(36)}`
