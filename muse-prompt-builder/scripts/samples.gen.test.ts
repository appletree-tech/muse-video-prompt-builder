// Generates docs/samples.md from the current engine. Not part of `npm test`.
// Run: npm run gen:docs (CI checks that the committed file matches).

import { it } from 'vitest'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildPrompt } from '../src/engine/buildPrompt'
import { sampleAnimeMv, sampleUgc } from '../src/engine/fixtures'
import type { FormState } from '../src/data/types'

function sample(title: string, state: FormState): string {
  return [`## ${title}`, '', '```text', buildPrompt(state).prompt, '```'].join('\n')
}

it('generates docs/samples.md', () => {
  const ugc = sampleUgc()
  const doc = `# 템플릿 엔진 출력 예시

\`npm run gen:docs\`로 만든 파일이에요. 입력은 \`src/engine/fixtures.ts\`에 있어요.

${[
    sample('UGC 토킹헤드 (상세 모드)', { ...ugc, outputMode: 'detailed' }),
    sample('UGC 토킹헤드 (간결 모드)', { ...ugc, outputMode: 'concise' }),
    sample('애니 MV (상세 모드)', sampleAnimeMv()),
  ].join('\n\n')}
`
  writeFileSync(fileURLToPath(new URL('../docs/samples.md', import.meta.url)), doc)
})
