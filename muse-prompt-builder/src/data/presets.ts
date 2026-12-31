// The five use-case presets. Each is a starting point derived from the
// high-engagement prompts in research/analysis.md; every value stays editable.

import type { BeatTemplate, FormState, Localized, Preset, PresetId } from './types'
import { emptyFormState, newId } from './defaults'

const L = (ko: string, en: string): Localized => ({ ko, en })

export const PRESETS: Preset[] = [
  {
    id: 'ugcTalkingHead',
    label: L('UGC 토킹헤드', 'UGC talking head'),
    description: L('제품 리뷰, 셀카 브이로그처럼 카메라에 대고 말하는 영상', 'Talking to camera: product reviews, selfie vlogs'),
    values: {
      format: { ratio: '9:16', duration: 10, continuous: true },
      pov: 'proppedPhone',
      camera: { shotSize: 'chestUp', angle: 'eyeLevel', movement: 'static', lens: null, phoneTexture: ['wideDistortion', 'notCinematic'] },
      scene: { location: '', timeOfDay: null, weather: null, lighting: 'window', colorTemp: 'neutral', mood: null },
      style: { visual: 'ugcPhone', color: 'natural', texture: 'phoneCompression' },
      performance: { emotion: '', delivery: ['casualPace', 'normalVolume', 'fillers'], tone: 'natural' },
      voice: { language: 'ko', description: '' },
      realism: true,
      audio: { sfx: 'quiet room tone', musicMode: 'none', genre: null, bpm: null, musicMood: '', syncCutsToBeat: false, musicFromStart: true },
      ending: 'cutOff',
      exclusions: { standard: ['captions', 'extraText', 'cuts'], custom: '' },
      outputMode: 'concise',
    },
    timeline: [
      { start: 0, end: 2, hint: L('소리 없이도 상황이 보이는 첫 행동', 'Open with an action that reads on mute') },
      { start: 2, end: 7, hint: L('행동을 보여 주고 필요하면 평소 말투로 한마디', 'Show what happens, with a natural line if needed') },
      { start: 7, end: 10, hint: L('카메라를 끄기 전 작은 반응', 'A small reaction before recording stops') },
    ],
    recommendExpand: false,
    openGroups: ['situation', 'references', 'timeline', 'voice', 'performance'],
  },
  {
    id: 'productAd',
    label: L('제품 광고', 'Product ad'),
    description: L('제품이 주인공. 화면 속 문구와 엔드카드까지', 'The product is the hero, with on-screen copy and an end card'),
    values: {
      format: { ratio: '9:16', duration: 12, continuous: true },
      pov: 'cinematic',
      camera: { shotSize: 'productCloseUp', angle: 'eyeLevel', movement: 'orbit', lens: 'macro', phoneTexture: [] },
      scene: { location: '', timeOfDay: null, weather: null, lighting: 'softStudio', colorTemp: 'neutral', mood: 'luxurious' },
      style: { visual: 'commercial', color: 'vivid', texture: 'clean' },
      // End card row for the last beat; nothing is emitted until the user types the words.
      onScreenText: [{ text: '', surface: 'the end card', from: 9 }],
      audio: { sfx: '', musicMode: 'music', genre: 'upbeatPop', bpm: 120, musicMood: '', syncCutsToBeat: true, musicFromStart: true },
      ending: 'productSettle',
      exclusions: { standard: ['captions', 'watermark'], custom: '' },
      outputMode: 'detailed',
    },
    timeline: [
      { start: 0, end: 3, hint: L('궁금해지는 제품의 모양이나 움직임', 'What shape or movement invites a closer look?') },
      { start: 3, end: 9, hint: L('사용 모습을 보여 주거나 표면의 빛을 따라가기', 'Show the product in use or follow the light across its surface') },
      { start: 9, end: 12, hint: L('결과가 보이는 구도에 잠시 머물기. 문구는 선택', 'Hold on the result, with optional text') },
    ],
    recommendExpand: true,
    openGroups: ['references', 'onScreenText', 'camera', 'timeline', 'audio'],
  },
  {
    id: 'danceTrend',
    label: L('댄스/트렌드 재현', 'Dance / trend'),
    description: L('틱톡 챌린지처럼 동작 순서가 중요한 영상', 'TikTok-style challenges where the move order matters'),
    values: {
      format: { ratio: '9:16', duration: 12, continuous: true },
      pov: 'proppedPhone',
      camera: { shotSize: 'fullBody', angle: 'eyeLevel', movement: 'static', lens: null, phoneTexture: ['wideDistortion', 'motionBlur', 'notCinematic'] },
      scene: { location: '', timeOfDay: 'evening', weather: null, lighting: 'practicalRoom', colorTemp: 'warm', mood: 'playful' },
      style: { visual: 'ugcPhone', color: 'natural', texture: 'phoneCompression' },
      performance: { emotion: '', delivery: [], tone: 'energetic' },
      realism: true,
      audio: { sfx: '', musicMode: 'silentVideo', genre: null, bpm: null, musicMood: '', syncCutsToBeat: false, musicFromStart: true },
      ending: 'cutOff',
      exclusions: { standard: ['captions', 'extraText', 'cuts'], custom: '' },
      outputMode: 'detailed',
    },
    timeline: [
      { start: 0, end: 2, hint: L('시작 자세와 체중을 실은 발', 'Opening pose and supporting foot') },
      { start: 2, end: 5, hint: L('한눈에 읽히는 대표 동작', 'A recognizable signature move') },
      { start: 5, end: 8, hint: L('체중을 옮기며 다음 동작으로 연결', 'Shift weight into the next move') },
      { start: 8, end: 10, hint: L('손과 발의 모양이 함께 보이는 순간', 'A clear shape with both hands and feet visible') },
      { start: 10, end: 12, hint: L('마지막 동작의 여운 또는 처음으로 이어지는 자세', 'Follow through or return to the opening pose for a loop') },
    ],
    recommendExpand: true,
    openGroups: ['references', 'timeline', 'realism', 'audio'],
  },
  {
    id: 'animeMv',
    label: L('애니 MV', 'Anime MV'),
    description: L('캐릭터 설정화로 만드는 애니메이션 뮤직비디오', 'Anime music video from a character sheet'),
    values: {
      format: { ratio: '9:16', duration: 15, continuous: false },
      pov: 'cinematic',
      camera: { shotSize: 'waistUp', angle: 'low', movement: 'whipPan', lens: 'ultraWideClose', phoneTexture: [] },
      scene: { location: '', timeOfDay: null, weather: null, lighting: 'rimLight', colorTemp: 'warm', mood: 'lively' },
      style: { visual: 'animeFilm', color: 'pastel', texture: 'clean' },
      hideSheetLayout: true,
      performance: { emotion: '', delivery: [], tone: 'energetic' },
      audio: { sfx: '', musicMode: 'music', genre: 'futureBass', bpm: 160, musicMood: '', syncCutsToBeat: true, musicFromStart: true },
      ending: 'heroPose',
      exclusions: { standard: ['captions', 'extraText', 'watermark'], custom: '' },
      outputMode: 'detailed',
    },
    timeline: [
      { start: 0, end: 3, hint: L('실루엣이나 뚜렷한 자세로 캐릭터 소개', 'Introduce the character in silhouette or a clear pose') },
      { start: 3, end: 6, hint: L('동작이 커지는 순간의 핵심 포즈', 'A key pose as the movement builds') },
      { start: 6, end: 9, hint: L('잠시 멈춰 시선이나 작은 움직임 보여 주기', 'A quiet beat for a glance or a small movement') },
      { start: 9, end: 12, hint: L('앞 장면과 이어지는 동작으로 다시 고조', 'Build from the preceding movement') },
      { start: 12, end: 15, hint: L('마지막에 남기고 싶은 한 장면', 'The image to hold at the end') },
    ],
    recommendExpand: true,
    openGroups: ['references', 'scene', 'style', 'camera', 'timeline', 'audio'],
  },
  {
    id: 'cinematicActing',
    label: L('시네마틱 연기', 'Cinematic acting'),
    description: L('영화 한 장면처럼 대사와 감정이 중심인 영상', 'A film-like scene carried by dialogue and emotion'),
    values: {
      format: { ratio: '9:16', duration: 15, continuous: true },
      pov: 'cinematic',
      camera: { shotSize: 'closeUp', angle: 'eyeLevel', movement: 'slowPushIn', lens: 'portrait85', phoneTexture: [] },
      scene: { location: '', timeOfDay: 'night', weather: null, lighting: 'rimLight', colorTemp: 'cool', mood: 'tense' },
      style: { visual: 'photorealFilm', color: 'natural', texture: 'filmGrain' },
      performance: { emotion: '', delivery: ['slow', 'fillers'], tone: 'understated' },
      voice: { language: 'ko', description: '' },
      audio: { sfx: 'native production sound', musicMode: 'none', genre: null, bpm: null, musicMood: '', syncCutsToBeat: false, musicFromStart: true },
      ending: 'silentHold',
      exclusions: { standard: ['captions', 'extraText', 'cuts'], custom: '' },
      outputMode: 'detailed',
    },
    timeline: [
      { start: 0, end: 4, hint: L('말하기 전 시선과 침묵', 'A gaze or a pause before speaking') },
      { start: 4, end: 11, hint: L('마음을 드러내는 한마디 또는 삼킨 말', 'A revealing line or a thought left unspoken') },
      { start: 11, end: 15, hint: L('바뀐 시선이나 표정에 잠시 머물기', 'Linger on a change in gaze or expression') },
    ],
    recommendExpand: false,
    openGroups: ['situation', 'references', 'timeline', 'performance', 'voice'],
  },
]

export function getPreset(id: PresetId): Preset {
  const preset = PRESETS.find((p) => p.id === id)
  if (!preset) throw new Error(`Unknown preset: ${id}`)
  return preset
}

function beatsFromTemplate(templates: BeatTemplate[]) {
  return templates.map((t) => ({
    id: newId(),
    start: t.start,
    end: t.end,
    action: '',
    expression: '',
    speaker: '',
    line: '',
    hint: t.hint,
  }))
}

/** Fresh form state for a preset. Nested groups are merged over the empty state. */
export function applyPreset(id: PresetId): FormState {
  const preset = getPreset(id)
  const base = emptyFormState()
  // Deep copy so editing the form never mutates the preset's arrays.
  const v = structuredClone(preset.values)
  return {
    ...base,
    ...v,
    format: { ...base.format, ...v.format },
    scene: { ...base.scene, ...v.scene },
    camera: { ...base.camera, ...v.camera },
    style: { ...base.style, ...v.style },
    performance: { ...base.performance, ...v.performance },
    voice: { ...base.voice, ...v.voice },
    audio: { ...base.audio, ...v.audio },
    exclusions: { ...base.exclusions, ...v.exclusions },
    onScreenText: (v.onScreenText ?? []).map((t) => ({ id: newId(), ...t })),
    presetId: id,
    timeline: beatsFromTemplate(preset.timeline),
  }
}

/**
 * Even split of a duration into beats, used when the user changes the length.
 * Aims for ~3 s beats (community norm), between 1 and 6 beats.
 */
export function splitTimeline(duration: number, targetBeatSeconds = 3): { start: number; end: number }[] {
  const count = Math.min(6, Math.max(1, Math.round(duration / targetBeatSeconds)))
  const out: { start: number; end: number }[] = []
  for (let i = 0; i < count; i++) {
    const start = Math.round(((duration * i) / count) * 10) / 10
    const end = Math.round(((duration * (i + 1)) / count) * 10) / 10
    out.push({ start, end })
  }
  return out
}
