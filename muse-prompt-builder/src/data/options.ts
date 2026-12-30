// Option catalogs. Labels are shown in the UI; `prompt` is emitted in English.
// Phrasing follows research/analysis.md: positive descriptions, short standard exclusions.

import type { Localized, Option, PovId, ReferenceKind, ReferenceRole } from './types'
import { PHONE_POVS } from './types'

const L = (ko: string, en: string): Localized => ({ ko, en })

// ---------- Shooting POV ----------
// Phrasing avoids "secretly"/"hidden camera": community reports such wording gets refused.
export const POVS: (Option & { id: PovId })[] = [
  {
    id: 'selfie',
    label: L('셀카 (전면 카메라, 손에 듦)', 'Selfie (front camera, handheld)'),
    prompt: 'handheld smartphone front-camera selfie video, filmed at arm’s length',
  },
  {
    id: 'proppedPhone',
    label: L('거치한 폰 (전면 카메라)', 'Propped phone (front camera)'),
    prompt: 'smartphone front-camera video, the phone propped on a stand out of view, fixed in place',
  },
  {
    id: 'friendFilming',
    label: L('친구가 폰으로 찍음', 'Friend filming on a phone'),
    prompt: 'casual smartphone video filmed by a friend standing nearby',
  },
  {
    id: 'firstPerson',
    label: L('1인칭 시점 (POV)', 'First-person POV'),
    prompt: 'first-person point of view; the viewer is the person the subject is with',
  },
  {
    id: 'cinematic',
    label: L('시네마틱 카메라', 'Cinematic camera'),
    prompt: 'cinematic camerawork, framed like a feature film',
  },
]

// ---------- Camera ----------
export const SHOT_SIZES: Option[] = [
  { id: 'extremeCloseUp', label: L('익스트림 클로즈업', 'Extreme close-up'), prompt: 'extreme close-up' },
  { id: 'closeUp', label: L('클로즈업 (얼굴)', 'Close-up (face)'), prompt: 'close-up on the face' },
  { id: 'productCloseUp', label: L('제품 클로즈업', 'Product close-up'), prompt: 'close-up on the product' },
  { id: 'chestUp', label: L('가슴 위', 'Chest-up'), prompt: 'chest-up framing' },
  { id: 'waistUp', label: L('허리 위 (미디엄)', 'Waist-up (medium)'), prompt: 'waist-up medium shot' },
  { id: 'fullBody', label: L('전신', 'Full body'), prompt: 'full-body framing, head to feet in frame' },
  { id: 'wide', label: L('와이드 (배경 위주)', 'Wide'), prompt: 'wide shot showing the whole place' },
]

export const ANGLES: Option[] = [
  { id: 'eyeLevel', label: L('눈높이', 'Eye level'), prompt: 'eye-level angle' },
  { id: 'slightlyHigh', label: L('살짝 위에서', 'Slightly high'), prompt: 'camera slightly above, looking down a little' },
  { id: 'low', label: L('로우 앵글', 'Low angle'), prompt: 'low angle looking up' },
  { id: 'topDown', label: L('부감 (위에서 아래로)', 'Top-down'), prompt: 'top-down overhead angle' },
  { id: 'dutch', label: L('더치 앵글 (기울임)', 'Dutch angle'), prompt: 'tilted Dutch angle' },
]

const CINEMATIC: PovId[] = ['cinematic']
const ALL_BUT_FIXED: PovId[] = ['selfie', 'friendFilming', 'firstPerson', 'cinematic']

export const MOVEMENTS: Option[] = [
  { id: 'static', label: L('고정', 'Static'), prompt: 'the camera stays still' },
  {
    id: 'subtleHandheld',
    label: L('약한 손떨림', 'Subtle handheld drift'),
    prompt: 'subtle natural handheld drift',
    povs: ['selfie', 'friendFilming', 'firstPerson', 'cinematic'],
  },
  {
    id: 'followsLate',
    label: L('한 박자 늦게 따라감', 'Follows a beat late'),
    prompt: 'the framing follows the subject a beat late, like a real phone video',
    povs: ['friendFilming', 'firstPerson'],
  },
  { id: 'slowPushIn', label: L('천천히 다가감 (푸시인)', 'Slow push-in'), prompt: 'a very slow push-in', povs: ALL_BUT_FIXED },
  { id: 'pullBack', label: L('뒤로 빠짐', 'Pull back'), prompt: 'the camera slowly pulls back', povs: ALL_BUT_FIXED },
  { id: 'tracking', label: L('따라가기 (트래킹)', 'Tracking'), prompt: 'the camera tracks alongside the subject', povs: ALL_BUT_FIXED },
  { id: 'orbit', label: L('주위를 돎 (오빗)', 'Orbit'), prompt: 'the camera orbits around the subject', povs: CINEMATIC },
  { id: 'dolly', label: L('빠른 달리 인/아웃', 'Fast dolly in/out'), prompt: 'quick dolly-ins and dolly-outs', povs: CINEMATIC },
  { id: 'whipPan', label: L('휩팬', 'Whip pans'), prompt: 'fast whip pans between moments', povs: CINEMATIC },
]

export const LENSES: Option[] = [
  { id: 'wide24', label: L('광각 24mm', 'Wide 24mm'), prompt: '24mm wide lens', povs: CINEMATIC },
  { id: 'normal35', label: L('표준 35mm', 'Normal 35mm'), prompt: '35mm lens', povs: CINEMATIC },
  { id: 'portrait85', label: L('인물 85mm, 얕은 심도', 'Portrait 85mm, shallow depth'), prompt: '85mm lens, wide aperture, shallow depth of field', povs: CINEMATIC },
  { id: 'macro', label: L('매크로', 'Macro'), prompt: 'macro lens for close detail', povs: CINEMATIC },
  { id: 'ultraWideClose', label: L('초근접 광각', 'Ultra-wide, very close'), prompt: 'ultra-wide lens very close to the subject', povs: CINEMATIC },
  { id: 'fisheye', label: L('어안', 'Fisheye'), prompt: 'fisheye lens', povs: CINEMATIC },
]

export const PHONE_TEXTURES: Option[] = [
  { id: 'wideDistortion', label: L('폰 광각 왜곡', 'Phone wide-angle distortion'), prompt: 'slight smartphone wide-angle distortion', povs: PHONE_POVS },
  { id: 'autofocusHunt', label: L('오토포커스가 한 번 헤맴', 'Autofocus hunts once'), prompt: 'the autofocus hunts once', povs: PHONE_POVS },
  { id: 'autoExposure', label: L('자동 노출 변화', 'Auto-exposure shifts'), prompt: 'natural auto-exposure adjustments', povs: PHONE_POVS },
  { id: 'motionBlur', label: L('빠른 동작에 모션블러', 'Motion blur on fast moves'), prompt: 'natural motion blur on fast movements', povs: PHONE_POVS },
  { id: 'lowLightNoise', label: L('저조도 노이즈', 'Low-light noise'), prompt: 'mild low-light digital noise', povs: PHONE_POVS },
  { id: 'notCinematic', label: L('시네마틱 움직임 없이', 'No cinematic moves'), prompt: 'plain phone footage with no cinematic camera moves, zooms or stabilization', povs: PHONE_POVS },
]

// ---------- Scene ----------
export const TIMES_OF_DAY: Option[] = [
  { id: 'morning', label: L('아침', 'Morning'), prompt: 'morning' },
  { id: 'noon', label: L('한낮', 'Midday'), prompt: 'midday' },
  { id: 'goldenHour', label: L('해질녘 (골든아워)', 'Golden hour'), prompt: 'golden hour' },
  { id: 'blueHour', label: L('블루아워', 'Blue hour'), prompt: 'blue hour just after sunset' },
  { id: 'evening', label: L('저녁', 'Evening'), prompt: 'evening' },
  { id: 'night', label: L('밤', 'Night'), prompt: 'night' },
]

export const WEATHER: Option[] = [
  { id: 'clear', label: L('맑음', 'Clear'), prompt: 'clear weather' },
  { id: 'overcast', label: L('흐림', 'Overcast'), prompt: 'overcast sky' },
  { id: 'rain', label: L('비', 'Rain'), prompt: 'light rain, wet surfaces' },
  { id: 'snow', label: L('눈', 'Snow'), prompt: 'gentle snowfall' },
  { id: 'windy', label: L('바람', 'Windy'), prompt: 'a light breeze moving hair and fabric' },
]

export const LIGHTING: Option[] = [
  { id: 'window', label: L('창문 자연광', 'Window light'), prompt: 'soft natural light from a side window' },
  { id: 'practicalRoom', label: L('방 조명 그대로', 'Ordinary room lights'), prompt: 'ordinary room lighting, no studio lights' },
  { id: 'phoneFlash', label: L('폰 플래시', 'Phone flash'), prompt: 'harsh phone flash on the nearest faces' },
  { id: 'softStudio', label: L('부드러운 스튜디오', 'Soft studio'), prompt: 'soft diffused studio lighting' },
  { id: 'rimLight', label: L('역광 림라이트', 'Rim light'), prompt: 'warm rim light from behind' },
  { id: 'neon', label: L('네온', 'Neon'), prompt: 'colored neon light' },
  { id: 'hardSun', label: L('강한 햇빛', 'Hard sunlight'), prompt: 'hard direct sunlight with crisp shadows' },
]

export const COLOR_TEMPS: Option[] = [
  { id: 'warm', label: L('따뜻함', 'Warm'), prompt: 'warm color temperature' },
  { id: 'neutral', label: L('중립', 'Neutral'), prompt: 'neutral white balance' },
  { id: 'cool', label: L('차가움', 'Cool'), prompt: 'cool color temperature' },
]

export const MOODS: Option[] = [
  { id: 'cozy', label: L('아늑함', 'Cozy'), prompt: 'cozy' },
  { id: 'lively', label: L('활기참', 'Lively'), prompt: 'lively and bustling' },
  { id: 'calm', label: L('잔잔함', 'Calm'), prompt: 'calm and quiet' },
  { id: 'romantic', label: L('설렘', 'Romantic'), prompt: 'tender and romantic' },
  { id: 'tense', label: L('긴장감', 'Tense'), prompt: 'tense' },
  { id: 'melancholic', label: L('쓸쓸함', 'Melancholic'), prompt: 'melancholic' },
  { id: 'playful', label: L('장난스러움', 'Playful'), prompt: 'playful' },
  { id: 'luxurious', label: L('고급스러움', 'Luxurious'), prompt: 'sleek and luxurious' },
]

// ---------- Style ----------
export const VISUAL_STYLES: Option[] = [
  { id: 'ugcPhone', label: L('실사 폰 영상', 'Real phone footage'), prompt: 'photoreal, looks like an unedited phone video' },
  { id: 'photorealFilm', label: L('실사 영화', 'Photoreal live action'), prompt: 'photoreal live action' },
  { id: 'commercial', label: L('광고 촬영', 'Commercial'), prompt: 'polished photoreal commercial' },
  { id: 'animeFilm', label: L('극장판 애니메이션', 'Theatrical anime'), prompt: 'theatrical-quality hand-drawn cel anime with detailed painted backgrounds' },
  { id: 'stopMotion', label: L('스톱모션', 'Stop-motion'), prompt: 'handmade stop-motion animation with slightly stepped motion and tactile textures' },
  { id: 'claymation', label: L('클레이', 'Claymation'), prompt: 'claymation with visible fingerprints and tool marks' },
  { id: 'cg3d', label: L('3D 애니메이션', '3D animation'), prompt: 'stylized 3D animation' },
]

/** Styles the photoreal skin/blink realism lines clash with. */
export const NON_PHOTOREAL_VISUALS: readonly string[] = ['animeFilm', 'stopMotion', 'claymation', 'cg3d']

export const COLOR_LOOKS: Option[] = [
  { id: 'natural', label: L('자연스러운 색', 'Natural color'), prompt: 'natural color rendering' },
  { id: 'pastel', label: L('파스텔', 'Pastel'), prompt: 'pastel palette' },
  { id: 'vivid', label: L('선명함', 'Vivid'), prompt: 'vivid saturated colors' },
  { id: 'teal', label: L('틸 앤 오렌지', 'Teal and orange'), prompt: 'teal-and-orange grade' },
  { id: 'amber', label: L('앰버 톤', 'Amber'), prompt: 'warm amber grade with deep blacks' },
  { id: 'mono', label: L('흑백', 'Black and white'), prompt: 'black and white' },
]

export const TEXTURES: Option[] = [
  { id: 'clean', label: L('깨끗한 디지털', 'Clean digital'), prompt: 'clean digital image' },
  { id: 'filmGrain', label: L('은은한 필름 그레인', 'Fine film grain'), prompt: 'fine film grain' },
  { id: 'phoneCompression', label: L('폰 압축 질감', 'Phone compression'), prompt: 'slightly compressed phone textures and imperfect sharpness' },
  { id: 'vhs', label: L('VHS', 'VHS'), prompt: 'VHS tape texture' },
]

// ---------- Performance & voice ----------
export const DELIVERY: Option[] = [
  { id: 'casualPace', label: L('편한 속도', 'Casual pace'), prompt: 'casual natural pace' },
  { id: 'rushed', label: L('조금 급하게', 'Slightly rushed'), prompt: 'slightly rushed' },
  { id: 'slow', label: L('천천히', 'Slow'), prompt: 'slow, with real pauses' },
  { id: 'normalVolume', label: L('또렷한 보통 크기 (속삭이지 않음)', 'Clear normal volume'), prompt: 'every word fully voiced at a clear normal speaking volume' },
  { id: 'quiet', label: L('낮고 조용하게', 'Low and quiet'), prompt: 'low, quiet voice' },
  { id: 'fillers', label: L('군말·숨소리 포함', 'Fillers and breaths'), prompt: 'audible breaths and small hesitations between phrases' },
]

const DELIVERY_GROUPS = [['casualPace', 'rushed', 'slow'], ['normalVolume', 'quiet']]

export function resolveDelivery(ids: string[]): string[] {
  return ids.filter((id, index) => {
    const group = DELIVERY_GROUPS.find((members) => members.includes(id))
    return !group || !ids.slice(index + 1).some((later) => group.includes(later))
  })
}

export const ACTING_TONES: Option[] = [
  { id: 'natural', label: L('자연스럽게', 'Natural'), prompt: 'Natural and unforced; nothing feels rehearsed or posed.' },
  { id: 'understated', label: L('절제된 명연기', 'Understated, award-level'), prompt: 'Award-level screen acting: small and unforced, a shift of gaze reveals the thought, nothing theatrical.' },
  { id: 'energetic', label: L('밝고 에너지 있게', 'Bright and energetic'), prompt: 'Bright, energetic and expressive, still believable.' },
  { id: 'deadpan', label: L('무심한 코미디', 'Deadpan'), prompt: 'Dry, deadpan delivery; the humor is thrown away, never played for a laugh.' },
]

export const LANGUAGES: Option[] = [
  { id: 'ko', label: L('한국어', 'Korean'), prompt: 'Korean' },
  { id: 'enUS', label: L('영어 (미국)', 'English (American)'), prompt: 'American English' },
  { id: 'enUK', label: L('영어 (영국)', 'English (British)'), prompt: 'British English' },
  { id: 'ja', label: L('일본어', 'Japanese'), prompt: 'Japanese' },
  { id: 'zh', label: L('중국어 (표준어)', 'Mandarin Chinese'), prompt: 'Mandarin Chinese' },
  { id: 'es', label: L('스페인어', 'Spanish'), prompt: 'Spanish' },
]

// ---------- Audio ----------
export const MUSIC_GENRES: Option[] = [
  { id: 'lofi', label: L('로파이', 'Lo-fi'), prompt: 'lo-fi beat' },
  { id: 'kpop', label: L('K-팝 댄스', 'K-pop dance'), prompt: 'K-pop dance track' },
  { id: 'futureBass', label: L('카와이 퓨처베이스', 'Kawaii future bass'), prompt: 'kawaii future bass and electro pop' },
  { id: 'cityPop', label: L('시티팝', 'City pop'), prompt: 'city pop with cutting guitar and warm synths' },
  { id: 'techno', label: L('다크 테크노', 'Dark techno'), prompt: 'dark fashion techno' },
  { id: 'cinematicScore', label: L('영화 음악', 'Cinematic score'), prompt: 'cinematic orchestral score' },
  { id: 'acoustic', label: L('어쿠스틱', 'Acoustic'), prompt: 'light acoustic guitar' },
  { id: 'upbeatPop', label: L('경쾌한 팝', 'Upbeat pop'), prompt: 'upbeat instrumental pop' },
]

// ---------- Ending ----------
export const ENDINGS: Option[] = [
  { id: 'stillMoving', label: L('움직이는 중에 끝남', 'Ends mid-motion'), prompt: 'End on a lit frame that is still in motion.' },
  { id: 'cutOff', label: L('녹화가 중간에 끊김', 'Recording cuts off'), prompt: 'The recording stops mid-moment, with no final pose.' },
  { id: 'heroPose', label: L('결정 포즈로 마무리', 'Final hero pose'), prompt: 'It ends on a confident final pose, held for a beat.' },
  { id: 'loop', label: L('처음과 이어지는 루프', 'Seamless loop'), prompt: 'The last frame matches the first frame in framing, light and movement for a seamless loop.' },
  { id: 'silentHold', label: L('대사 후 잠시 정적', 'Quiet hold after last line'), prompt: 'The last word comes a few seconds before the end, and the scene finishes without words.' },
  { id: 'productSettle', label: L('제품에서 멈춰 마무리', 'Settles on the product'), prompt: 'The camera settles and ends on the product, held still for the last moment.' },
]

// ---------- Exclusions (short standard lines, per the official guide) ----------
export const STANDARD_EXCLUSIONS: Option[] = [
  { id: 'captions', label: L('자막 없음', 'No captions'), prompt: 'No captions or subtitles.' },
  { id: 'extraText', label: L('추가 글자 없음', 'No added text'), prompt: 'No titles or added text.' },
  { id: 'watermark', label: L('워터마크 없음', 'No watermark'), prompt: 'No watermark.' },
  { id: 'cuts', label: L('컷 없음', 'No cuts'), prompt: 'No cuts.' },
]

// ---------- References ----------
export const REFERENCE_ROLES: { id: ReferenceRole; kind: ReferenceKind; label: Localized; defaultName: string }[] = [
  { id: 'character', kind: 'image', label: L('인물/캐릭터', 'Character'), defaultName: 'the person' },
  { id: 'product', kind: 'image', label: L('제품', 'Product'), defaultName: 'the product' },
  { id: 'place', kind: 'image', label: L('장소', 'Place'), defaultName: 'the room' },
  { id: 'firstFrame', kind: 'image', label: L('첫 프레임', 'First frame'), defaultName: 'the first frame' },
  { id: 'lastFrame', kind: 'image', label: L('마지막 프레임', 'Last frame'), defaultName: 'the last frame' },
  { id: 'screen', kind: 'image', label: L('화면/UI', 'Screen / UI'), defaultName: 'the phone screen' },
  // Video references (official guide §6 motion reference, §3 camera move): roles only, files stay in Muse.
  { id: 'motion', kind: 'video', label: L('모션 (동작과 타이밍)', 'Motion (moves and timing)'), defaultName: 'the dance' },
  { id: 'cameraMove', kind: 'video', label: L('카메라 무브 (프레이밍과 움직임)', 'Camera move (framing and movement)'), defaultName: 'the camera move' },
  // Audio references (official guide §4): a voice bound to a speaker's lines, or audio copied as is.
  { id: 'voice', kind: 'audio', label: L('목소리 (화자의 목소리)', 'Voice (a speaker’s voice)'), defaultName: 'the speaker' },
  { id: 'soundtrack', kind: 'audio', label: L('사운드트랙 (그대로 쓸 음원)', 'Soundtrack (audio used as is)'), defaultName: 'the soundtrack' },
]

/** Tag word per kind, in the order Muse lists them: @Image1, @Video1, @Audio1. */
export const KIND_TAG: Record<ReferenceKind, string> = { image: 'Image', video: 'Video', audio: 'Audio' }
export const REFERENCE_KINDS = Object.keys(KIND_TAG) as ReferenceKind[]

export const kindOf = (role: ReferenceRole): ReferenceKind => REFERENCE_ROLES.find((r) => r.id === role)!.kind

/**
 * Roles that show the "extra detail" field. The note stays in the state when the
 * role changes, but it is only emitted for these roles (hidden input is never output).
 */
export const NOTE_ROLES: readonly ReferenceRole[] = ['character', 'product']

/** Every single-select catalog, keyed for validation and UI lookup. */
export const CATALOGS = {
  pov: POVS,
  shotSize: SHOT_SIZES,
  angle: ANGLES,
  movement: MOVEMENTS,
  lens: LENSES,
  phoneTexture: PHONE_TEXTURES,
  timeOfDay: TIMES_OF_DAY,
  weather: WEATHER,
  lighting: LIGHTING,
  colorTemp: COLOR_TEMPS,
  mood: MOODS,
  visual: VISUAL_STYLES,
  color: COLOR_LOOKS,
  texture: TEXTURES,
  delivery: DELIVERY,
  tone: ACTING_TONES,
  language: LANGUAGES,
  genre: MUSIC_GENRES,
  ending: ENDINGS,
  exclusion: STANDARD_EXCLUSIONS,
} as const satisfies Record<string, Option[]>

export type CatalogKey = keyof typeof CATALOGS

export function findOption(key: CatalogKey, id: string | null | undefined): Option | undefined {
  if (!id) return undefined
  return (CATALOGS[key] as readonly Option[]).find((o) => o.id === id)
}

/** Options usable with the given POV (options without `povs` apply to all). */
export function optionsForPov(key: CatalogKey, pov: PovId): Option[] {
  return (CATALOGS[key] as readonly Option[]).filter((o) => !o.povs || o.povs.includes(pov))
}
