import type { Localized } from '../data/types'

export type WarningLevel = 'error' | 'warn' | 'info'

export type WarningCode =
  | 'promptTooLong'
  | 'tooManyReferences'
  | 'dialogueTooLong'
  | 'beatOutOfRange'
  | 'beatInvalid'
  | 'beatOverlap'
  | 'timelineShort'
  | 'povMismatch'
  | 'silentWithDialogue'
  | 'silentWithSfx'
  | 'cutsConflict'
  | 'customExclusionTip'
  | 'voiceWithoutDialogue'
  | 'nearlyEmpty'

export interface Warning {
  code: WarningCode
  level: WarningLevel
  message: Localized
}

const L = (ko: string, en: string): Localized => ({ ko, en })

export const WARNING_DEFS: Record<WarningCode, { level: WarningLevel; message: (p: Record<string, string | number>) => Localized }> = {
  promptTooLong: {
    level: 'error',
    message: (p) => L(`프롬프트가 ${p.length}자예요. Muse Video 2는 32,000자까지 받아요.`, `The prompt is ${p.length} characters. Muse Video 2 accepts up to 32,000.`),
  },
  tooManyReferences: {
    level: 'error',
    message: (p) => L(`참조 이미지가 ${p.count}개예요. 최대 20개까지 첨부할 수 있어요.`, `${p.count} reference images. The limit is 20.`),
  },
  dialogueTooLong: {
    level: 'warn',
    message: (p) =>
      L(
        `대사가 있는 ${p.duration}초 클립이에요. 20초를 넘으면 대사가 빠지거나 립싱크가 어긋나기 쉬워요. 나눠서 만드는 걸 권해요.`,
        `A ${p.duration}-second clip with dialogue. Past 20 seconds lines get dropped or lip sync drifts; consider splitting it.`,
      ),
  },
  beatOutOfRange: {
    level: 'warn',
    message: (p) => L(`${p.index}번 구간이 영상 길이(${p.duration}초)를 넘어요.`, `Beat ${p.index} runs past the clip length (${p.duration}s).`),
  },
  beatInvalid: {
    level: 'warn',
    message: (p) => L(`${p.index}번 구간의 끝 시간이 시작 시간보다 늦어야 해요.`, `Beat ${p.index} must end after it starts.`),
  },
  beatOverlap: {
    level: 'warn',
    message: (p) => L(`${p.index}번 구간이 앞 구간과 겹쳐요.`, `Beat ${p.index} overlaps the previous beat.`),
  },
  timelineShort: {
    level: 'info',
    message: (p) =>
      L(
        `타임라인이 ${p.end}초에서 끝나요. 남은 ${p.rest}초는 모델이 알아서 채워요. "길이에 맞춰 다시 나누기"로 맞출 수 있어요.`,
        `The timeline ends at ${p.end}s; the model improvises the last ${p.rest}s. Use "Re-split to length" to fit it.`,
      ),
  },
  povMismatch: {
    level: 'info',
    message: (p) =>
      L(`"${p.optionKo}"은(는) 지금 촬영 시점과 맞지 않아 프롬프트에서 뺐어요.`, `"${p.optionEn}" doesn't fit the current shooting POV and was left out.`),
  },
  silentWithDialogue: {
    level: 'warn',
    message: () => L('무음 생성인데 대사가 있어요. 대사는 프롬프트에서 뺐어요.', 'Silent video is on, but there is dialogue. The lines were left out.'),
  },
  silentWithSfx: {
    level: 'info',
    message: () => L('무음 생성이라 효과음은 프롬프트에서 뺐어요.', 'Silent video is on, so sound effects were left out.'),
  },
  cutsConflict: {
    level: 'warn',
    message: () =>
      L('"컷 없음"을 골랐지만 연속 샷이 꺼져 있어요. 컷 없음 문장은 뺐어요.', '"No cuts" is checked but continuous shot is off. The no-cuts line was left out.'),
  },
  customExclusionTip: {
    level: 'info',
    message: () =>
      L(
        '원치 않는 것을 이름으로 쓰면 오히려 나타날 수 있어요. 가능하면 원하는 상태로 바꿔 써 보세요. 예: "빨간 옷 말고" 대신 "파란 정장을 입고".',
        'Naming an unwanted item can make it appear. Where you can, describe what you want instead, e.g. "in a blue suit" rather than "not in red".',
      ),
  },
  voiceWithoutDialogue: {
    level: 'info',
    message: () =>
      L(
        '말하는 대사가 없어서 목소리 설명은 프롬프트에 넣지 않았어요.',
        'There are no spoken lines, so the voice description was left out.',
      ),
  },
  nearlyEmpty: {
    level: 'info',
    message: () => L('상황, 참조, 타임라인 중 하나 이상을 채우면 결과가 좋아져요.', 'Fill in the situation, references or timeline for a better result.'),
  },
}

export function makeWarning(code: WarningCode, params: Record<string, string | number> = {}): Warning {
  const def = WARNING_DEFS[code]
  return { code, level: def.level, message: def.message(params) }
}
