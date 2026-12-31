// Guard for reference work: prompts with image references only must stay byte-identical.
// Update deliberately with `npx vitest run -u` and review the .snap diff.
import { describe, expect, it } from 'vitest'
import { emptyFormState } from '../data/defaults'
import { PRESETS, applyPreset } from '../data/presets'
import type { FormState } from '../data/types'
import { buildPrompt } from './buildPrompt'
import { sampleAnimeMv, sampleUgc } from './fixtures'

/** One reference per image role, with a note on each so hidden notes would show. */
function everyImageRole(): FormState {
  const s = sampleUgc()
  s.hideSheetLayout = true
  s.references = [
    { id: 'a', role: 'character', name: 'Mina', note: 'red cap' },
    { id: 'b', role: 'product', name: 'the lip oil', note: 'glass bottle' },
    { id: 'c', role: 'place', name: '', note: 'hidden note' },
    { id: 'd', role: 'firstFrame', name: '', note: 'hidden note' },
    { id: 'e', role: 'lastFrame', name: '', note: '' },
    { id: 'f', role: 'screen', name: 'the phone screen', note: 'hidden note' },
  ]
  s.ending = 'heroPose'
  return s
}

const cases: [string, () => FormState][] = [
  ['sampleUgc', sampleUgc],
  ['sampleAnimeMv', sampleAnimeMv],
  ['everyImageRole', everyImageRole],
  ['emptyForm', emptyFormState],
  ...PRESETS.map((p): [string, () => FormState] => [`preset ${p.id}`, () => applyPreset(p.id)]),
]

describe('image-only prompts', () => {
  for (const [name, make] of cases) {
    for (const outputMode of ['detailed', 'concise'] as const) {
      it(`${name}, ${outputMode}`, () => {
        const r = buildPrompt({ ...make(), outputMode })
        expect({
          prompt: r.prompt,
          attachOrder: r.attachOrder.map((a) => `${a.tag} ${a.name} (${a.role})`),
          warnings: r.warnings.map((w) => w.code),
        }).toMatchSnapshot()
      })
    }
  }
})
