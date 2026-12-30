// Generates docs/validation-kit.md (step 6). Not part of `npm test`.
// Run: npm run gen:docs (CI checks that the committed file matches).

import { it } from 'vitest'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildExpandInstruction, buildPrompt } from '../src/engine/buildPrompt'
import { applyPreset } from '../src/data/presets'
import type { FormState } from '../src/data/types'

type BeatInput = { action?: string; expression?: string; speaker?: string; line?: string }
type Scenario = { title: string; refs: string[]; state: FormState }

function setBeats(s: FormState, beats: BeatInput[]) {
  s.timeline.forEach((b, i) => Object.assign(b, beats[i] ?? {}))
}

function scenarios(): Scenario[] {
  const out: Scenario[] = []

  {
    const s = applyPreset('ugcTalkingHead')
    s.situation = 'A real moment: she just got home from work and grabs her phone to tell her followers about a lip oil she has been using all week'
    s.references = [
      { id: 'a', role: 'character', name: 'Mina', note: 'hair tied up in a loose bun' },
      { id: 'b', role: 'product', name: 'the lip oil', note: '' },
    ]
    s.scene.location = 'a small lived-in studio apartment, a jacket thrown on the chair behind her'
    setBeats(s, [
      { action: 'Mina leans into the lens holding the lip oil up next to her face', line: '잠깐만, 이거 진짜 말해야 돼.' },
      { action: 'She twists the cap open, dabs a little on her lower lip and presses her lips together', expression: 'a small surprised smile', line: '하나도 안 끈적이는데 하루 종일 가.' },
      { action: 'She reaches toward the phone to stop recording', line: '링크는 프로필에. 안녕!' },
    ])
    out.push({ title: 'A. UGC 토킹헤드 (10초, 한국어 대사)', refs: ['@Image1: 여성 인물 사진 1장 (정면, 상반신)', '@Image2: 립오일 제품 사진 1장'], state: s })
  }

  {
    const s = applyPreset('productAd')
    s.situation = 'A playful ad for a sparkling yuzu drink on a hot summer afternoon'
    s.references = [{ id: 'a', role: 'product', name: 'the can', note: 'pale yellow can with a white wave logo' }]
    s.scene.location = 'a sunlit rooftop table with ice and halved yuzu fruit'
    s.onScreenText = [{ id: 't', text: 'Bright by nature.', surface: 'the end card', from: 9 }]
    setBeats(s, [
      { action: 'Close on the can from the side as cold droplets run down it' },
      { action: 'A hand lifts the can and cracks it open; fizz rises and ice clinks in a glass as it is poured' },
      { action: 'The can stands beside the full glass; the end card text appears to the left of the can' },
    ])
    out.push({ title: 'B. 제품 광고 (12초, 화면 속 문구)', refs: ['@Image1: 음료 캔 제품 사진 1장 (흰 배경이면 좋음)'], state: s })
  }

  {
    const s = applyPreset('danceTrend')
    s.situation = 'A short at-home dance clip for a trending challenge'
    s.references = [{ id: 'a', role: 'character', name: 'Jiwoo', note: 'oversized grey hoodie, black shorts' }]
    s.scene.location = 'a bedroom with fairy lights and a clothing rack'
    setBeats(s, [
      { action: 'Jiwoo steps back from the phone and sets her feet shoulder-width apart', expression: 'a confident grin' },
      { action: 'She rolls her shoulders twice to the left and twice to the right' },
      { action: 'She raises both arms overhead and claps once, then drops into a small bounce' },
      { action: 'She spins once on the spot, her hoodie flaring' },
      { action: 'She leans into the lens and makes a finger heart', expression: 'she laughs silently' },
    ])
    out.push({ title: 'C. 댄스/트렌드 (12초, 무음 생성)', refs: ['@Image1: 인물 전신 사진 1장'], state: s })
  }

  {
    const s = applyPreset('animeMv')
    s.situation = 'A cute, stylish anime music video of a part-timer at a packed maid café in Akihabara'
    s.references = [{ id: 'a', role: 'character', name: 'Ririka', note: 'light-blue maid dress with a white frilled apron' }]
    s.scene.location = 'a pop, pastel maid café with heart decorations, star-shaped lamps and a tiny live stage, almost every seat taken'
    setBeats(s, [
      { action: 'Ririka bows to the lens with a bright smile; the camera dives with the bow and rises with her' },
      { action: 'She weaves between busy tables carrying a tray of tea, leaning aside to dodge a coworker' },
      { action: 'She draws a ketchup heart on an omurice with a red squeeze bottle', expression: 'a focused profile' },
      { action: 'She makes a heart with both hands; hard cut to a small stage dance with a coworker' },
      { action: 'She leans over the table, taps the lens with one finger and winks' },
    ])
    out.push({ title: 'D. 애니 MV (15초, 음악)', refs: ['@Image1: 애니 캐릭터 설정화 1장 (정면/측면이 있으면 더 좋음)'], state: s })
  }

  {
    const s = applyPreset('cinematicActing')
    s.situation = 'A tired night-shift clerk realises the customer at the counter is his estranged younger brother'
    s.scene.location = 'a small convenience store at 3 a.m., fluorescent aisles behind the counter'
    setBeats(s, [
      { action: 'The clerk scans a can of coffee, then looks up and stops', expression: 'recognition arrives in his eyes before anything else' },
      { action: 'He puts the can down slowly', speaker: 'the clerk', line: '…너 언제 왔어?' },
      { action: 'He pushes the coffee across the counter without scanning the rest', speaker: 'the clerk', line: '이건 그냥 가져가.' },
    ])
    out.push({ title: 'E. 시네마틱 연기 (15초, 참조 없음)', refs: ['없음 (텍스트만)'], state: s })
  }

  return out
}

function section(sc: Scenario): string {
  const r = buildPrompt(sc.state)
  const alerts = r.warnings.filter((w) => w.level !== 'info')
  const words = r.prompt.split(/\s+/).filter(Boolean).length
  const lines = [
    `## ${sc.title}`,
    '',
    `- **Muse 설정:** 길이 ${sc.state.format.duration}초, 비율 ${sc.state.format.ratio}`,
    '- **첨부할 이미지 (이 순서대로):**',
    ...sc.refs.map((x) => `  - ${x}`),
  ]
  if (alerts.length) lines.push(`- **앱 경고:** ${alerts.map((w) => w.message.ko).join(' / ')}`)
  lines.push(
    '',
    `### 버전 1: 템플릿 그대로 (${sc.state.outputMode === 'concise' ? '간결' : '상세'} 모드, ${words}단어)`,
    '',
    '아래를 그대로 Muse에 붙여 넣으세요.',
    '',
    '```text',
    r.prompt,
    '```',
    '',
    '### 버전 2: 살 붙이기',
    '',
    '아래 지시문 전체를 ChatGPT, Claude, Gemini 중 하나에 붙여 넣고, 나온 결과를 Muse에 붙여 넣으세요.',
    '',
    '<details><summary>지시문 펼치기</summary>',
    '',
    '```text',
    buildExpandInstruction(r.prompt, sc.state.presetId),
    '```',
    '',
    '</details>',
  )
  return lines.join('\n')
}

it('generates docs/validation-kit.md', () => {
  const list = scenarios()
  const seconds = list.reduce((n, s) => n + s.state.format.duration, 0)
  const doc = `# 6단계 검증 키트

프리셋 5개마다 같은 장면을 두 버전으로 만들어 비교해요.

- **버전 1:** 앱이 만든 프롬프트 그대로
- **버전 2:** 버전 1을 "살 붙이기" 지시문으로 챗봇에 돌린 결과

## 진행 방법

1. 시나리오마다 버전 1과 버전 2를 **각각 2번씩** 생성해요. 같은 프롬프트도 결과가 매번 달라서 1번으로는 판단하기 어려워요.
2. 참조 이미지는 시나리오에 적힌 순서대로 첨부해요. 이미지가 없으면 Muse Image 2로 먼저 만들어도 돼요.
3. 아래 채점표대로 점수를 매겨 채팅으로 알려 주세요.
4. 다 하기 어려우면 **A(UGC)와 D(애니 MV)만** 해도 돼요. 짧은 프롬프트가 유리할 것 같은 쪽과 긴 프롬프트가 유리할 것 같은 쪽이라 비교 효과가 가장 커요.

**예상 비용 (API 기준):** 전체 ${seconds}초 × 2버전 × 2회 = ${seconds * 4}초 × $0.08 = 약 $${(seconds * 4 * 0.08).toFixed(2)}. A와 D만 하면 ${(25 * 4 * 0.08).toFixed(2)}달러예요. Muse 앱에서 생성하면 다를 수 있어요.

## 채점표 (항목마다 1~5점)

| 항목 | 보는 것 |
|---|---|
| 순서 | 타임라인 구간의 동작이 적힌 순서대로, 대략 적힌 시간에 나오나 |
| 일관성 | 참조 이미지의 얼굴, 의상, 제품이 끝까지 유지되나 |
| 대사 | 대사가 빠짐없이, 한 번씩, 정확한 발음과 립싱크로 나오나 (대사 없는 시나리오는 "말하지 않는가") |
| 소리 | 음악 있음/없음, 효과음이 지시대로인가 |
| 결함 | 손 변형, 얼굴 변형, 물체가 사라지거나 복제됨, 자막·글자 깨짐이 없나 (5 = 결함 없음) |
| 자연스러움 | 연기, 움직임이 어색하지 않은가 |
| 올릴 만한가 | 그대로 SNS에 올릴 수 있나 |

**함께 알려 주면 좋은 것:** 생성 거절(심의 차단) 여부, 특히 이상했던 장면 한 줄, 버전 2에서 챗봇이 대사나 \`@Image\` 태그를 바꿨는지

**답변 예시:** \`A-v1: 4/5/3/5/4/4/3, 립싱크 살짝 밀림. A-v2: 4/5/4/5/4/3/3, 손동작 과함\`

---

${list.map(section).join('\n\n---\n\n')}
`
  writeFileSync(fileURLToPath(new URL('../docs/validation-kit.md', import.meta.url)), doc)
})
