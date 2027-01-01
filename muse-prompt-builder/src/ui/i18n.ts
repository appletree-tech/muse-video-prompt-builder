import { createContext, useContext } from 'react'
import type { FormGroupId, Locale, Localized, ReferenceKind } from '../data/types'

const L = (ko: string, en: string): Localized => ({ ko, en })

export const UI = {
  importReference: L('참고 영상 JSON 불러오기', 'Import reference JSON'),
  importSchema: L('JSON 규격 다운로드', 'Download JSON schema'),
  importBusy: L('파일 확인 중…', 'Checking file…'),
  importLoaded: L('참고 영상 분석 결과를 불러왔어요. 내용을 확인하고 수정하세요.', 'Reference analysis loaded. Review and edit the fields.'),
  importFailed: L('JSON을 불러올 수 없어요. 규격·버전·값을 확인하세요. 기존 입력은 유지했어요.', 'Could not import JSON. Check schema, version and values. Existing input was preserved.'),
  importReplaceConfirm: L('현재 수정한 입력을 분석 결과로 바꿀까요?', 'Replace your current edits with the imported analysis?'),
  importReview: L('분석 시 확인이 필요한 항목', 'Analysis review notes'),
  brand: L('Muse 프롬프트 빌더', 'Muse Prompt Builder'),
  heroTitle: L('숏폼 영상 프롬프트를\n항목만 채워서', 'Short-form video prompts,\nfield by field'),
  steps: L('단계', 'Steps'),
  prev: L('이전', 'Back'),
  next: L('다음', 'Next'),
  doneHint: L('마지막 단계예요. 미리보기에서 프롬프트를 복사하세요.', 'Last step. Copy your prompt from the preview.'),
  appTitle: L('숏폼 영상 프롬프트 빌더', 'Short-form Video Prompt Builder'),
  appSubtitle: L('Meta Muse Video 2용 프롬프트를 항목별로 만들어요', 'Build Meta Muse Video 2 prompts field by field'),
  docTitle: L('Muse Video 2 프롬프트 빌더', 'Muse Video 2 Prompt Builder'),
  languageGroup: L('화면 언어', 'Interface language'),
  pickPreset: L('어떤 영상을 만들 건가요?', 'What are you making?'),
  blankStart: L('빈 폼으로 시작', 'Start from a blank form'),
  changePreset: L('프리셋 다시 고르기', 'Change preset'),
  reset: L('초기화', 'Reset'),
  resetConfirm: L('입력한 내용을 모두 지우고 이 프리셋의 기본값으로 되돌릴까요?', 'Clear everything and go back to this preset’s defaults?'),
  changeConfirm: L('입력한 내용이 사라져요. 프리셋을 다시 고를까요?', 'Your input will be lost. Pick a preset again?'),
  none: L('선택 안 함', 'None'),
  preview: L('프롬프트 미리보기', 'Prompt preview'),
  skipToPreview: L('미리보기로 건너뛰기', 'Skip to the preview'),
  viewPreview: L('미리보기 보기', 'View preview'),
  copyPrompt: L('프롬프트 복사', 'Copy prompt'),
  copyRefine: L('다듬기 지시문 복사', 'Copy refine instruction'),
  copyExpand: L('살 붙이기 지시문 복사', 'Copy flesh-out instruction'),
  recommended: L('동작 보완', 'Action detail'),
  expandRecommendHelp: L(
    '행동·구도·소리를 더 구체화할 때 살 붙이기를 써 보세요. 장면이 분명하면 바로 복사해도 돼요.',
    'Use flesh-out for action, framing or sound details. If the scene is clear, copy the prompt directly.',
  ),
  copied: L('복사했어요', 'Copied'),
  copiedPrompt: L('프롬프트를 복사했어요.', 'Prompt copied.'),
  copiedRefine: L('다듬기 지시문을 복사했어요.', 'Refine instruction copied.'),
  copiedExpand: L('살 붙이기 지시문을 복사했어요.', 'Flesh-out instruction copied.'),
  copyShare: L('공유 링크 복사', 'Copy share link'),
  copiedShare: L('공유 링크를 복사했어요.', 'Share link copied.'),
  shareHelp: L(
    '공유 링크에는 입력한 내용이 그대로 들어 있어요. 보여 줄 사람에게만 보내세요. 내용은 주소의 # 뒤에만 담겨 서버로 가지 않고, 앱은 아무것도 저장하지 않아요.',
    'A share link holds everything you entered, so send it only to people who should see it. It lives after the # in the address, which never reaches a server, and the app stores nothing.',
  ),
  shareTooLong: L('입력이 너무 길어서 링크로 만들 수 없어요.', 'This form is too long to fit in a link.'),
  shareUnsupported: L('이 브라우저에서는 공유 링크를 만들 수 없어요.', 'This browser can’t make share links.'),
  shareOpening: L('공유 링크를 여는 중…', 'Opening the share link…'),
  shareLoaded: L(
    '공유 링크에서 불러왔어요. 다른 사람이 쓴 내용이니 복사하기 전에 확인하세요. 주소창의 링크 내용은 지웠어요.',
    'Loaded from a share link. Someone else wrote this, so check it before you copy. The link data was cleared from the address bar.',
  ),
  shareFailed: L(
    '공유 링크를 읽지 못했어요. 링크가 잘렸거나 다른 버전에서 만든 것일 수 있어요.',
    'Couldn’t read this share link. It may be cut off or come from another version.',
  ),
  shareReplaceConfirm: L('공유 링크를 열면 지금 입력한 내용이 바뀌어요. 열까요?', 'Opening the share link replaces what you entered. Open it?'),
  dismiss: L('닫기', 'Dismiss'),
  variantsTitle: L('A/B 변형과 테스트 시트', 'A/B variants and test sheet'),
  variantsHelp: L(
    '한 항목만 바꾼 변형을 만들어 각각 여러 번 생성해 비교하세요. 같은 프롬프트도 결과가 매번 달라서 한 번으로는 판단하기 어려워요.',
    'Change one setting, then generate each version a few times. The same prompt gives a different video every time, so one take says little.',
  ),
  variantAxis: L('바꿀 항목', 'Setting to vary'),
  variantValues: L('비교할 값 (최대 3개)', 'Values to compare (up to 3)'),
  variantNoChoices: L('이 항목은 지금 설정에서는 프롬프트를 바꾸지 않아요.', 'With the current form, this setting does not change the prompt.'),
  variantBase: L('A는 지금 폼 그대로예요.', 'A is the form as it is.'),
  variantTakes: L('변형마다 생성 횟수', 'Takes per variant'),
  copySheet: L('테스트 시트 복사', 'Copy test sheet'),
  copiedSheet: L('테스트 시트를 복사했어요.', 'Test sheet copied.'),
  copyFailed: L(
    '복사하지 못했어요. 아래 칸의 내용을 선택해 두었으니 Ctrl+C(Mac은 ⌘C)를 누르거나 길게 눌러 복사하세요.',
    'Couldn’t copy. The text is selected in the box below: press Ctrl+C (⌘C on a Mac) or long-press to copy it.',
  ),
  manualCopy: L('직접 복사할 내용', 'Text to copy by hand'),
  promptText: L('생성된 프롬프트', 'Generated prompt'),
  refineHelp: L(
    '지시문은 사용 중인 챗봇에 붙여 넣으세요. 다듬기는 문장을 연결하고, 살 붙이기는 선택한 소리와 참조를 유지하며 필요한 행동·구도·소리 등을 구체화해요.',
    'Paste the instruction into your chatbot. Refine smooths transitions. Flesh-out clarifies action, framing and sound where compatible with the settings and references.',
  ),
  attachTitle: L('Muse에서 종류별로 이 순서대로 첨부하세요', 'Attach in Muse in this order, per kind'),
  charCount: L('글자 수', 'Characters'),
  wordCount: L('단어', 'words'),
  warnings: L('확인할 점', 'Things to check'),
  source: L('근거', 'Source'),
  outputMode: L('출력 길이', 'Output length'),
  concise: L('간결', 'Concise'),
  detailed: L('상세', 'Detailed'),
  removeTagsFirst: L('참조 대상이 바뀝니다. 설명에서 다음 태그를 먼저 지운 뒤 번호를 확인해 다시 입력하세요.', 'This would change a reference. Remove these tags from the description first, then reinsert them with the new numbers.'),
  conciseHelp: L(
    '상황·동작·화면 문구와 생성할 대사의 언어·말투를 유지해요. 별도 카메라 설명, 조명·색감, 연기 톤, 사실감과 끝의 참조 목록을 생략해요. 무음에서는 대사가 빠지고 원본 사운드트랙에서는 대사를 타이밍 표시로만 남겨요.',
    'Keeps the situation, actions, on-screen text and spoken delivery and language. Omits the camera block, lighting, color, acting tone, realism and final reference list. Silent video omits lines. With an unchanged soundtrack, lines are timing cues only.',
  ),

  // format
  ratio: L('화면 비율', 'Aspect ratio'),
  duration: L('길이 (초)', 'Length (s)'),
  continuous: L('컷 없이 한 번에 찍은 연속 샷', 'One continuous shot, no cuts'),
  // situation
  situationLabel: L('이 장면은 어떤 순간인가요?', 'What moment is this?'),
  situationPlaceholder: L('예: 퇴근하고 막 집에 와서, 새로 산 립오일 얘기를 팔로워에게 하려고 폰을 켠 순간', 'e.g. She just got home and grabs her phone to tell followers about a new lip oil'),
  // references
  refHelp: L(
    '앱에는 이미지, 영상, 오디오를 올리지 않아요. 여기에는 역할과 이름만 적고, 실제 파일은 Muse에서 종류별로 같은 순서로 첨부하세요. 태그는 종류마다 1부터 세요(@Image1, @Video1, @Audio1).',
    'Nothing is uploaded here. Set the role and name, then attach the files in Muse in the same order for each kind. Tags count from 1 per kind (@Image1, @Video1, @Audio1).',
  ),
  refTipVoice: L(
    '이름을 대사의 화자 이름과 똑같이 쓰세요(예: Mina). 그 화자의 첫 대사에 이 목소리가 연결돼요. 10~12초 길이에 한 사람 목소리만 있는 클립이 가장 좋아요.',
    'Use the exact speaker name from the timeline (e.g. Mina); that speaker’s first line gets this voice. A 10–12 second clip with one voice works best.',
  ),
  refTipMotion: L(
    '트렌드 원본 영상이 있으면 역할을 "모션"으로 두고 추가하세요. 동작과 타이밍은 영상이 정하니 구간 설명은 짧게 써도 돼요.',
    'Have the original trend video? Add it with the "Motion" role; the video sets the moves and timing, so the beats can stay short.',
  ),
  addReference: L('참조 추가', 'Add reference'),
  role: L('역할', 'Role'),
  name: L('이름', 'Name'),
  namePlaceholder: L('예: Mina', 'e.g. Mina'),
  note: L('보충 설명 (선택)', 'Extra detail (optional)'),
  notePlaceholder: L('이미지에 없는 부분. 예: 오늘은 빨간 모자를 씀', 'What the image doesn’t show, e.g. wearing a red cap today'),
  refTipProduct: L(
    '제품 이름과 설명은 사진 속 제품 그대로 쓰세요. 예: 사진이 립밤이면 "the lip balm". 사진은 제품 하나만, 단색 배경에서, 뚜껑이나 구성품을 따로 놓지 않은 것이 좋아요.',
    'Name and describe the product exactly as it is in the photo, e.g. "the lip balm" for a balm. Use a photo of one product on a plain background, with no separate caps or parts.',
  ),
  refTipCharacter: L(
    '보충 설명은 이미지에 없는 것만 쓰세요. 머리 모양이나 옷처럼 사진에 보이는 것을 다르게 쓰면 얼굴 일관성이 흔들릴 수 있어요. 실존 인물 사진은 생성이 거절되거나 초상권 문제가 생길 수 있어요.',
    'Only add what the image doesn’t show. Changing visible things like hair or clothes can weaken face consistency. Photos of real people may be refused and raise likeness rights issues.',
  ),
  hideSheet: L('설정화의 회색 배경, 여러 각도, 그리드가 화면에 나오지 않게', 'Keep sheet backgrounds, multiple views and grids off screen'),
  remove: L('삭제', 'Remove'),
  moveUp: L('위로', 'Up'),
  moveDown: L('아래로', 'Down'),
  // scene
  location: L('장소', 'Location'),
  locationPlaceholder: L('예: 생활감 있는 작은 원룸', 'e.g. a small lived-in studio apartment'),
  timeOfDay: L('시간대', 'Time of day'),
  weather: L('날씨', 'Weather'),
  lighting: L('조명', 'Lighting'),
  colorTemp: L('색온도', 'Color temperature'),
  mood: L('분위기', 'Mood'),
  // pov/camera
  pov: L('누가, 무엇으로 찍나요?', 'Who is filming, with what?'),
  shotSize: L('샷 크기', 'Shot size'),
  angle: L('앵글', 'Angle'),
  movement: L('카메라 움직임', 'Camera movement'),
  lens: L('렌즈', 'Lens'),
  phoneTexture: L('폰 영상 질감', 'Phone footage texture'),
  povFilterHelp: L('촬영 시점에 맞는 선택지만 보여요.', 'Only options that fit the shooting POV are shown.'),
  // style
  visual: L('시각 스타일', 'Visual style'),
  color: L('색감', 'Color'),
  texture: L('화면 질감', 'Texture'),
  // timeline
  timelineHelp: L('아래 예시는 바꿔 써도 돼요. 필요한 동작, 표정, 대사만 적고 이어지는 구간은 끝 자세와 시작 자세를 맞춰요.', 'Use the hints as ideas. Add only the actions, expressions or lines you need. Match poses across continuous action.'),
  start: L('시작', 'Start'),
  end: L('끝', 'End'),
  action: L('동작', 'Action'),
  actionPlaceholder: L('예: 렌즈 쪽으로 몸을 기울이며 립오일을 들어 보인다', 'e.g. She leans into the lens, holding up the lip oil'),
  expression: L('표정', 'Expression'),
  speaker: L('화자', 'Speaker'),
  speakerPlaceholder: L('비우면 첫 인물', 'Blank = first character'),
  line: L('대사', 'Line'),
  linePlaceholder: L('말할 문장을 그대로', 'Exact words to be spoken'),
  addBeat: L('구간 추가', 'Add beat'),
  resplit: L('길이에 맞춰 다시 나누기', 'Re-split to length'),
  resplitHelp: L('내용은 순서대로 유지하고 시간만 고르게 다시 나눠요.', 'Keeps the content in order and evenly re-times the beats.'),
  // performance & voice
  tone: L('연기 톤', 'Acting tone'),
  emotion: L('감정', 'Emotion'),
  emotionPlaceholder: L('예: 차갑게 통제하다가 한 번 감정이 무너짐', 'e.g. cold and controlled, then one crack of feeling'),
  delivery: L('말투', 'Delivery'),
  language: L('대사 언어', 'Spoken language'),
  voiceDescription: L('목소리 설명', 'Voice description'),
  voicePlaceholder: L('예: 20대 초반 여성, 밝고 약간 허스키', 'e.g. early-20s woman, bright, slightly husky'),
  // realism
  realismToggle: L('UGC 사실감 문장 넣기 (피부 질감, 뷰티필터 없음, 자연스러운 깜빡임, 손 정확도)', 'Add UGC realism lines (skin texture, no beauty filter, natural blinking, accurate hands)'),
  // on-screen text
  ostHelp: L(
    '화면에 나올 글자를 정확히 적고, 어디에 쓰이는지 적어요. 시점을 비우면 처음부터 인쇄된 글자로, 적으면 그 시점부터 끝까지 나와요(엔드카드). 나머지 면은 비어 있게 처리돼요.',
    'Write the exact words and where they appear. Leave the time blank for lettering that is there from the start, or set it for text that appears later, like an end card. Every other surface stays blank.',
  ),
  ostText: L('문구', 'Text'),
  ostSurface: L('위치', 'Surface'),
  ostSurfacePlaceholder: L('예: the can label, the phone screen', 'e.g. the can label, the phone screen'),
  ostFrom: L('나오는 시점 (초, 비우면 처음부터)', 'Appears at (s, blank = from the start)'),
  addText: L('문구 추가', 'Add text'),
  // audio
  sfx: L('효과음, 환경음', 'Sound effects, ambience'),
  sfxPlaceholder: L('예: 실링팬 소리, 멀리서 압력솥 소리', 'e.g. ceiling fan hum, a distant pressure cooker'),
  musicMode: L('음악', 'Music'),
  musicOn: L('음악 넣기', 'With music'),
  musicNone: L('음악 없음', 'No music'),
  musicSilent: L('완전 무음 (음악은 편집할 때 따로)', 'Fully silent (add music in editing)'),
  genre: L('장르', 'Genre'),
  bpm: L('BPM', 'BPM'),
  musicMood: L('음악 분위기', 'Music mood'),
  musicFromStart: L('첫 프레임부터 음악 시작 (끄면 모델이 인트로를 둘 수 있어요)', 'Music starts on the first frame (off lets the model add an intro)'),
  syncCuts: L('컷과 주요 동작을 비트에 맞추기', 'Land cuts and key moves on the beat'),
  syncMoves: L('주요 동작을 비트에 맞추기', 'Land key moves on the beat'),
  // ending & exclusions
  ending: L('끝맺음', 'Ending'),
  standardExclusions: L('기본 제외 항목', 'Standard exclusions'),
  customExclusions: L('직접 쓰는 제외 항목', 'Custom exclusions'),
  customExclusionsPlaceholder: L('가능하면 원하는 상태로 쓰세요. 예: "파란 정장을 입고"', 'Prefer describing what you want, e.g. "in a blue suit"'),
  footer: L(
    '입력한 내용은 저장하지 않고 이 브라우저 밖으로 보내지 않아요. "공유 링크 복사"를 누르면 그 링크 안에만 담겨요.',
    'Nothing you type is saved or leaves this browser. "Copy share link" puts it in that link only.',
  ),
} satisfies Record<string, Localized>

export const REFERENCE_KIND_LABELS: Record<ReferenceKind, Localized> = {
  image: L('이미지', 'Image'),
  video: L('영상', 'Video'),
  audio: L('오디오', 'Audio'),
}

export const VARIANT_TEXT = {
  changed: (n: number) => L(`A와 다른 줄 ${n}개 (형광펜 표시)`, `${n} ${n === 1 ? 'line differs' : 'lines differ'} from A (highlighted)`),
  prompt: (letter: string) => L(`변형 ${letter} 프롬프트`, `Variant ${letter} prompt`),
  copy: (letter: string) => L(`${letter} 복사`, `Copy ${letter}`),
  copied: (letter: string) => L(`변형 ${letter} 프롬프트를 복사했어요.`, `Variant ${letter} prompt copied.`),
  total: (variants: number, takes: number, seconds: number) =>
    L(
      `생성할 총 길이: 변형 ${variants}개 × ${takes}회 × ${seconds}초 = ${variants * takes * seconds}초`,
      `Total to generate: ${variants} variants × ${takes} takes × ${seconds} s = ${variants * takes * seconds} s`,
    ),
}

export const SHARE_TEXT = {
  long: (chars: number) =>
    L(`링크가 ${chars.toLocaleString()}자라 일부 메신저에서 잘릴 수 있어요.`, `At ${chars.toLocaleString()} characters, some messengers may cut this link.`),
}

/** Labels that name the item a button acts on, so each button reads differently. */
export const ITEM_LABELS = {
  removeReference: (tag: string) => L(`${tag} 삭제`, `Remove ${tag}`),
  removeBeat: (n: number) => L(`${n}번 구간 삭제`, `Remove beat ${n}`),
  removeText: (n: number) => L(`문구 ${n} 삭제`, `Remove text ${n}`),
  moveReferenceUp: (tag: string) => L(`${tag} 위로 이동`, `Move ${tag} up`),
  moveReferenceDown: (tag: string) => L(`${tag} 아래로 이동`, `Move ${tag} down`),
  moveBeatUp: (n: number) => L(`${n}번 구간 내용 위로 이동`, `Move beat ${n} content up`),
  moveBeatDown: (n: number) => L(`${n}번 구간 내용 아래로 이동`, `Move beat ${n} content down`),
}

export const GROUP_LABELS: Record<FormGroupId, Localized> = {
  format: L('기본 설정', 'Basics'),
  situation: L('상황', 'Situation'),
  references: L('참조', 'References'),
  scene: L('장소, 조명', 'Place and light'),
  pov: L('촬영 시점', 'Shooting POV'),
  camera: L('카메라', 'Camera'),
  style: L('스타일', 'Style'),
  timeline: L('타임라인', 'Timeline'),
  performance: L('연기', 'Performance'),
  voice: L('목소리', 'Voice'),
  realism: L('사실감', 'Realism'),
  onScreenText: L('화면 속 텍스트', 'On-screen text'),
  audio: L('소리', 'Sound'),
  ending: L('엔딩', 'Ending'),
  exclusions: L('제외 항목', 'Exclusions'),
  output: L('출력', 'Output'),
}

export const LocaleContext = createContext<Locale>('ko')

/** Returns a translator for Localized values in the current locale. */
export function useT() {
  const locale = useContext(LocaleContext)
  return (v: Localized) => v[locale]
}

export function initialLocale(): Locale {
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en'
}
