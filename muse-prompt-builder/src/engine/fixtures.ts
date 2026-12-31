// Shared sample inputs for tests and the docs generators (docs/samples.md).
// Not imported by the app.

import { applyPreset } from '../data/presets'
import type { FormState } from '../data/types'

/** UGC talking head, filled in the way a user would. */
export function sampleUgc(): FormState {
  const s = applyPreset('ugcTalkingHead')
  s.outputMode = 'detailed' // the preset defaults to concise
  s.situation = 'A real moment: she just got home and grabs her phone to tell her followers about a new lip oil'
  s.references = [
    { id: 'r1', role: 'character', name: 'Mina', note: '머리를 하나로 묶음' },
    { id: 'r2', role: 'product', name: 'the lip oil', note: '' },
  ]
  s.scene.location = 'a small lived-in studio apartment'
  s.timeline[0] = { ...s.timeline[0], action: 'Mina leans into the lens, holding the lip oil', line: '잠깐만, 이거 진짜 말해야 돼.' }
  s.timeline[1] = { ...s.timeline[1], action: 'She dabs it on her lower lip and presses her lips together', expression: 'Small surprised smile', line: '하나도 안 끈적여.' }
  s.timeline[2] = { ...s.timeline[2], action: 'She reaches toward the phone', line: '링크는 나중에, 안녕!' }
  return s
}

/** Anime music video from a character sheet, no dialogue. */
export function sampleAnimeMv(): FormState {
  const s = applyPreset('animeMv')
  s.situation = 'A cute, stylish anime music video of a part-timer at a packed maid café in Akihabara'
  s.references = [{ id: 'r1', role: 'character', name: 'Ririka', note: 'light-blue maid dress with a white frilled apron' }]
  s.scene.location = 'a pop, pastel maid café with heart decorations and a tiny live stage'
  const actions = [
    'Ririka bows to the lens with a bright smile; the camera dives with the bow and rises with her',
    'She weaves between busy tables carrying a tray of tea, dodging a coworker',
    'She draws a ketchup heart on an omurice with a squeeze bottle, focused profile',
    'She makes a heart with both hands; hard cut to a small stage dance with a coworker',
    'She leans over the table, taps the lens with one finger and winks',
  ]
  s.timeline.forEach((b, i) => (b.action = actions[i]))
  return s
}
