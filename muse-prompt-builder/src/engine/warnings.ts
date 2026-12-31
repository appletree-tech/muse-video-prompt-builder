import type { Localized } from '../data/types'

export type WarningLevel = 'error' | 'warn' | 'info'

export type WarningCode =
  | 'promptTooLong'
  | 'missingReference'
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
  | 'ostNoSurface'
  | 'ostTimeOutOfRange'
  | 'realismWithStylized'
  | 'endingNeedsDialogue'
  | 'endingVsLastFrame'
  | 'languageMismatch'
  | 'lineTooLongForBeat'
  | 'longClip'
  | 'timelineGap'
  | 'timelineLateStart'
  | 'beatOrder'
  | 'manyReferences'
  | 'groupPositions'
  | 'productionNote'
  | 'layoutWords'
  | 'talkingHeadLength'
  | 'tooManyVideos'
  | 'videoInputRules'
  | 'castFromVideo'
  | 'motionPromptLong'
  | 'tooManyAudios'
  | 'voiceClipTip'
  | 'voiceAdjectives'
  | 'duplicateVoice'
  | 'voiceUnbound'
  | 'soundtrackVoice'
  | 'soundtrackVsMusic'
  | 'soundtrackDropsSfx'
  | 'voiceVsSilent'
  | 'voiceVsSoundtrack'
  | 'soundtrackVsSilent'
  | 'oneSoundtrack'
  | 'nearlyEmpty'

export interface Warning {
  code: WarningCode
  level: WarningLevel
  message: Localized
  /** Where the rule comes from, shown under the message. */
  source: Localized
}

const L = (ko: string, en: string): Localized => ({ ko, en })

// Short labels for where each rule comes from. "Meta prompting guide §N" is the official
// Muse Video 2 prompting best-practices guide; "public prompt study" is research/analysis.md;
// "app rule" / "app setting" marks checks that follow from the form itself.
const SRC = {
  api: L('Muse Video 2 API 문서', 'Muse Video 2 API docs'),
  docsVideo: L('Muse Video 2 문서: 입력 영상 조건', 'Muse Video 2 docs: input video'),
  guideCameraMove: L('Meta 공식 가이드 §3 영상의 카메라 무브', 'Meta prompting guide §3, camera move from a video'),
  guideMotion: L('Meta 공식 가이드 §6 모션 참조', 'Meta prompting guide §6, motion reference'),
  guideVoice: L('Meta 공식 가이드 §4 목소리 참조', 'Meta prompting guide §4, voice references'),
  guideAudioCopy: L('Meta 공식 가이드 §4 오디오 그대로 쓰기', 'Meta prompting guide §4, copying audio'),
  guideWanted: L('Meta 공식 가이드 §1 원하는 상태로 쓰기', 'Meta prompting guide §1, describe what you want'),
  guideNotes: L('Meta 공식 가이드 §1 제작 메모', 'Meta prompting guide §1, production notes'),
  guideSurfaces: L('Meta 공식 가이드 §1 화면 속 글자', 'Meta prompting guide §1, on-screen text'),
  guideFrames: L('Meta 공식 가이드 §3 첫·마지막 프레임', 'Meta prompting guide §3, first and last frames'),
  guideSubjects: L('Meta 공식 가이드 §3 참조 대상 수', 'Meta prompting guide §3, number of subjects'),
  guideLayout: L('Meta 공식 가이드 §3 레이아웃 단어', 'Meta prompting guide §3, layout words'),
  guideLipSync: L('Meta 공식 가이드 §4 대사 타임스탬프, OpenArt 테스트', 'Meta prompting guide §4, timed lines; OpenArt test'),
  guideLong: L('Meta 공식 가이드 §9 긴 영상 나누기', 'Meta prompting guide §9, splitting long videos'),
  guideRow: L('Meta 공식 가이드 §10 모두 일렬로 섬', 'Meta prompting guide §10, everyone in a row'),
  studyBeats: L('공개 프롬프트 분석: 이어지는 시간대별 비트', 'Public prompt study: timed beats that follow on'),
  studyPov: L('공개 프롬프트 분석: 촬영 시점별 카메라 표현', 'Public prompt study: camera wording per POV'),
  studyRealism: L('공개 프롬프트 분석: 실사 UGC의 사실감 블록', 'Public prompt study: realism block of live-action UGC'),
  studyLanguage: L('공개 프롬프트 분석: 대사 언어와 억양', 'Public prompt study: spoken language and accent'),
  studyStructure: L('공개 프롬프트 분석: 상위 프롬프트의 공통 구조', 'Public prompt study: structure of top prompts'),
  studyShort: L('공개 프롬프트 분석 §4 짧은 프롬프트', 'Public prompt study §4, short prompts'),
  ruleTimes: L('앱 규칙: 시간은 영상 길이 안에서', 'App rule: times stay inside the clip'),
  ruleOrder: L('앱 규칙: 구간은 시간 순서대로', 'App rule: beats run in time order'),
  ruleVoice: L('앱 규칙: 목소리 설명은 대사에 붙음', 'App rule: the voice goes with spoken lines'),
  ruleEnding: L('앱 규칙: 이 엔딩은 마지막 대사 기준', 'App rule: this ending is timed from the last line'),
  settingSilent: L('앱 설정: 무음 생성', 'App setting: silent video'),
  settingContinuous: L('앱 설정: 연속 샷', 'App setting: continuous shot'),
}

type WarningDef = { level: WarningLevel; source: Localized; message: (p: Record<string, string | number>) => Localized }

export const WARNING_DEFS: Record<WarningCode, WarningDef> = {
  promptTooLong: {
    level: 'error',
    source: SRC.api,
    message: (p) => L(`프롬프트가 ${p.length}자예요. Muse Video 2는 32,000자까지 받아요.`, `The prompt is ${p.length} characters. Muse Video 2 accepts up to 32,000.`),
  },
  missingReference: {
    level: 'error',
    source: SRC.api,
    message: (p) =>
      L(
        `${p.tag}에 해당하는 참조가 없어요. 참조 목록과 본문의 번호를 맞춰 주세요.`,
        `No attachment matches ${p.tag}. Check the reference list and update the tag in your text.`,
      ),
  },
  tooManyReferences: {
    level: 'error',
    source: SRC.api,
    message: (p) => L(`참조 이미지가 ${p.count}개예요. 최대 20개까지 첨부할 수 있어요.`, `${p.count} reference images. The limit is 20.`),
  },
  dialogueTooLong: {
    level: 'warn',
    source: SRC.guideLong,
    message: (p) =>
      L(
        `대사가 있는 ${p.duration}초 클립이에요. 20초를 넘으면 대사가 빠지거나 립싱크가 어긋나기 쉬워요. 나눠서 만드는 걸 권해요.`,
        `A ${p.duration}-second clip with dialogue. Past 20 seconds lines get dropped or lip sync drifts; consider splitting it.`,
      ),
  },
  beatOutOfRange: {
    level: 'warn',
    source: SRC.ruleTimes,
    message: (p) => L(`${p.index}번 구간이 영상 길이(${p.duration}초)를 넘어요.`, `Beat ${p.index} runs past the clip length (${p.duration}s).`),
  },
  beatInvalid: {
    level: 'warn',
    source: SRC.ruleOrder,
    message: (p) => L(`${p.index}번 구간의 끝 시간이 시작 시간보다 늦어야 해요.`, `Beat ${p.index} must end after it starts.`),
  },
  beatOverlap: {
    level: 'warn',
    source: SRC.studyBeats,
    message: (p) => L(`${p.index}번 구간이 앞 구간과 겹쳐요.`, `Beat ${p.index} overlaps the previous beat.`),
  },
  timelineShort: {
    level: 'info',
    source: SRC.studyBeats,
    message: (p) =>
      L(
        `타임라인이 ${p.end}초에서 끝나요. 남은 ${p.rest}초는 모델이 알아서 채워요. 필요한 동작이 있다면 마지막 구간에 적어 주세요.`,
        `The timeline ends at ${p.end}s; the model improvises the last ${p.rest}s. Add any final action to the last beat.`,
      ),
  },
  povMismatch: {
    level: 'info',
    source: SRC.studyPov,
    message: (p) =>
      L(`"${p.optionKo}"은(는) 지금 촬영 시점과 맞지 않아 프롬프트에서 뺐어요.`, `"${p.optionEn}" doesn't fit the current shooting POV and was left out.`),
  },
  silentWithDialogue: {
    level: 'warn',
    source: SRC.settingSilent,
    message: () => L('무음 생성인데 대사가 있어요. 대사는 프롬프트에서 뺐어요.', 'Silent video is on, but there is dialogue. The lines were left out.'),
  },
  silentWithSfx: {
    level: 'info',
    source: SRC.settingSilent,
    message: () => L('무음 생성이라 효과음은 프롬프트에서 뺐어요.', 'Silent video is on, so sound effects were left out.'),
  },
  cutsConflict: {
    level: 'warn',
    source: SRC.settingContinuous,
    message: () =>
      L('"컷 없음"을 골랐지만 연속 샷이 꺼져 있어요. 컷 없음 문장은 뺐어요.', '"No cuts" is checked but continuous shot is off. The no-cuts line was left out.'),
  },
  customExclusionTip: {
    level: 'info',
    source: SRC.guideWanted,
    message: () =>
      L(
        '원치 않는 것을 이름으로 쓰면 오히려 나타날 수 있어요. 가능하면 원하는 상태로 바꿔 써 보세요. 예: "빨간 옷 말고" 대신 "파란 정장을 입고".',
        'Naming an unwanted item can make it appear. Where you can, describe what you want instead, e.g. "in a blue suit" rather than "not in red".',
      ),
  },
  voiceWithoutDialogue: {
    level: 'info',
    source: SRC.ruleVoice,
    message: () =>
      L(
        '말하는 대사가 없어서 목소리 설명은 프롬프트에 넣지 않았어요.',
        'There are no spoken lines, so the voice description was left out.',
      ),
  },
  ostNoSurface: {
    level: 'info',
    source: SRC.guideSurfaces,
    message: (p) =>
      L(
        `화면 속 문구 ${p.index}의 위치가 비어 있어서 "the screen"으로 썼어요. 글자가 쓰일 곳(예: the can label, the end card)을 적어 주세요.`,
        `On-screen text ${p.index} has no surface, so it was written as "the screen". Say where it appears, e.g. "the can label" or "the end card".`,
      ),
  },
  ostTimeOutOfRange: {
    level: 'warn',
    source: SRC.ruleTimes,
    message: (p) =>
      L(
        `화면 속 문구 ${p.index}가 ${p.from}초에 나오는데 영상은 ${p.duration}초예요. 시점을 앞당기거나 영상을 늘려 주세요.`,
        `On-screen text ${p.index} appears at ${p.from}s, but the clip is ${p.duration}s long. Move it earlier or make the clip longer.`,
      ),
  },
  realismWithStylized: {
    level: 'warn',
    source: SRC.studyRealism,
    message: (p) =>
      L(
        `사실감 문장(피부 모공, 깜빡임 등)은 실사용이에요. "${p.styleKo}" 스타일과 함께 쓰면 화풍이 섞일 수 있어요. 사실감을 끄는 걸 권해요.`,
        `The realism lines (skin pores, blinking) are for live action. With "${p.styleEn}" they can pull the look toward photoreal; consider turning realism off.`,
      ),
  },
  endingNeedsDialogue: {
    level: 'info',
    source: SRC.ruleEnding,
    message: (p) =>
      L(
        `"${p.endingKo}" 엔딩은 대사가 있을 때만 맞아요. 지금은 대사가 없어서 엔딩 문장을 뺐어요.`,
        `The "${p.endingEn}" ending needs a spoken line, and there is none, so the ending sentence was left out.`,
      ),
  },
  endingVsLastFrame: {
    level: 'info',
    source: SRC.guideFrames,
    message: (p) =>
      L(
        `마지막 프레임 참조가 끝 장면을 정하므로 "${p.endingKo}" 엔딩 문장은 뺐어요.`,
        `The last-frame reference sets the final shot, so the "${p.endingEn}" ending sentence was left out.`,
      ),
  },
  languageMismatch: {
    level: 'warn',
    source: SRC.studyLanguage,
    message: (p) =>
      L(
        `대사 언어 설정(${p.languageKo})과 대사의 글자(${p.scriptKo})가 달라요. 프롬프트에는 "speaking ${p.prompt}"가 들어가요. 목소리 그룹에서 언어를 확인해 주세요.`,
        `The lines are written in ${p.scriptEn}, but the spoken language is set to ${p.languageEn}, so the prompt says "speaking ${p.prompt}". Check the language in the Voice group.`,
      ),
  },
  lineTooLongForBeat: {
    level: 'warn',
    source: SRC.guideLipSync,
    message: (p) =>
      L(
        `${p.index}번 구간 대사는 말하는 데 약 ${p.need}초 걸리는데 구간은 ${p.have}초예요. 대사가 빨라지거나 잘릴 수 있어요. 대사를 줄이거나 구간을 늘려 보세요.`,
        `The line in beat ${p.index} takes about ${p.need}s to say, but the beat is ${p.have}s. It may be rushed or cut; shorten the line or lengthen the beat.`,
      ),
  },
  longClip: {
    level: 'info',
    source: SRC.guideLong,
    message: (p) =>
      L(
        `${p.duration}초 클립이에요. 20초를 넘으면 중간에 컷이 생기거나 뒤쪽이 흐트러지기 쉬워요. 20초 이하(장면이 많으면 약 10초)로 나눠 만드는 편이 안정적이에요.`,
        `A ${p.duration}-second clip. Past 20 seconds a jump cut or a late breakdown is more likely; pieces of 20 seconds or less (about 10 with many beats) are steadier.`,
      ),
  },
  timelineGap: {
    level: 'info',
    source: SRC.studyBeats,
    message: (p) =>
      L(
        `${p.from}–${p.to}초 사이가 비어 있어요. 그 사이는 모델이 알아서 채워요. 앞 구간을 늘리거나 구간을 추가해 보세요.`,
        `Nothing is planned between ${p.from}s and ${p.to}s; the model improvises that part. Extend the previous beat or add one.`,
      ),
  },
  timelineLateStart: {
    level: 'info',
    source: SRC.studyBeats,
    message: (p) =>
      L(
        `첫 구간이 ${p.start}초에 시작해요. 0초부터 그 사이는 모델이 알아서 채워요.`,
        `The first beat starts at ${p.start}s; the model improvises the opening before it.`,
      ),
  },
  beatOrder: {
    level: 'info',
    source: SRC.ruleOrder,
    message: (p) =>
      L(
        `${p.index}번 구간이 앞 구간보다 이른 시간에 시작해요. 프롬프트에는 목록 순서대로 들어가요.`,
        `Beat ${p.index} starts earlier than the beat before it. The prompt lists beats in this order.`,
      ),
  },
  manyReferences: {
    level: 'info',
    source: SRC.guideSubjects,
    message: (p) =>
      L(
        `인물·제품 참조가 ${p.count}개예요. 얼굴이나 제품 세부가 중요하면 서로 다른 대상은 10개 이하가 좋아요.`,
        `${p.count} character and product references. When details matter, about 10 distinct subjects or fewer works better.`,
      ),
  },
  groupPositions: {
    level: 'info',
    source: SRC.guideRow,
    message: (p) =>
      L(
        `인물이 ${p.count}명이에요. 위치를 정하지 않으면 모두 일렬로 서기 쉬워요. 상황이나 구간 동작에 누가 어디에서 무엇을 하는지 적어 주세요.`,
        `${p.count} people. Without positions they tend to stand in a row; say who is where and doing what in the situation or the beats.`,
      ),
  },
  productionNote: {
    level: 'warn',
    source: SRC.guideNotes,
    message: (p) =>
      L(
        `제작 메모로 보이는 표현이 있어요: ${p.phrases}. 이런 문장은 영상에 글자나 장면으로 나올 수 있어요. 화면에 보이고 들리는 것만 쓰세요.`,
        `This looks like a production note: ${p.phrases}. Notes like this can show up in the video; describe only what is seen and heard.`,
      ),
  },
  layoutWords: {
    level: 'info',
    source: SRC.guideLayout,
    message: (p) =>
      L(
        `${p.words} 같은 단어는 사람을 마네킹처럼 보이게 만들 수 있어요. 실제로 화면에 나올 모습으로 써 주세요.`,
        `Words like ${p.words} can make people look like mannequins; describe how they should actually look on screen.`,
      ),
  },
  talkingHeadLength: {
    level: 'info',
    source: SRC.studyShort,
    message: (p) =>
      L(
        `토킹헤드 프롬프트가 ${p.words}단어예요. 250단어를 넘게 세세히 지시하면 연기가 굳는다는 보고가 있어요. 간결 모드를 쓰거나 구간 설명을 줄여 보세요.`,
        `This talking-head prompt is ${p.words} words. Directing past about 250 words is reported to stiffen the performance; try concise mode or shorter beats.`,
      ),
  },
  tooManyVideos: {
    level: 'error',
    source: SRC.api,
    message: (p) => L(`참조 영상이 ${p.count}개예요. 최대 5개까지 첨부할 수 있어요.`, `${p.count} reference videos. The limit is 5.`),
  },
  videoInputRules: {
    level: 'info',
    source: SRC.docsVideo,
    message: (p) =>
      L(
        `참조 영상은 MP4나 MOV, 정확히 24fps, 지금 비율의 출력 크기(${p.size}), 4초 이상, 회전 정보 없이 준비하고 모두 합쳐 30초 이하로 맞추세요.`,
        `Reference videos must be MP4 or MOV at exactly 24 fps, the output size for this ratio (${p.size}), at least 4 s, with no rotation metadata, and 30 s or less in total.`,
      ),
  },
  castFromVideo: {
    level: 'info',
    source: SRC.guideCameraMove,
    message: () =>
      L(
        '구도와 움직임은 참조 영상을 따르므로 폼의 촬영 시점과 카메라 설정은 뺐어요. 영상 속 사람이 출연진을 대신하지 않았는지 확인하세요.',
        'The reference video supplies framing and movement, so the form’s POV and camera settings were omitted. Check that the video cast did not replace yours.',
      ),
  },
  motionPromptLong: {
    level: 'info',
    source: SRC.guideMotion,
    message: (p) =>
      L(
        `모션 참조가 있는데 프롬프트가 ${p.words}단어예요. 동작은 영상이 정하니 간결 모드로 짧게 쓰고, 2~4번 생성해 가장 좋은 것을 고르세요.`,
        `With a motion reference the video carries the moves, but this prompt is ${p.words} words. Use concise mode and generate 2 to 4 takes to pick the best.`,
      ),
  },
  tooManyAudios: {
    level: 'error',
    source: SRC.api,
    message: (p) => L(`참조 오디오가 ${p.count}개예요. 최대 5개까지 첨부할 수 있어요.`, `${p.count} reference audio clips. The limit is 5.`),
  },
  voiceClipTip: {
    level: 'info',
    source: SRC.guideVoice,
    message: () =>
      L(
        '목소리 참조는 10~12초 길이에 한 사람 목소리만 있는 클립이 가장 잘 맞아요. 너무 짧거나 길면 덜 닮아요.',
        'Voice references match best as 10–12 second clips of one voice; very short or long clips match less well.',
      ),
  },
  voiceAdjectives: {
    level: 'warn',
    source: SRC.guideVoice,
    message: () =>
      L(
        '목소리 참조가 있는데 목소리 설명도 있어요. 모델이 참조 대신 설명을 따를 수 있으니 목소리 설명은 비우는 걸 권해요.',
        'There is a voice reference and a voice description. The model may follow the description instead of the reference; consider clearing it.',
      ),
  },
  duplicateVoice: {
    level: 'error',
    source: SRC.guideVoice,
    message: (p) => L(p.name + ' 화자에 목소리 참조를 하나만 남겨 주세요.', 'Keep only one voice reference for ' + p.name + '.'),
  },
  voiceUnbound: {
    level: 'error',
    source: SRC.guideVoice,
    message: (p) =>
      L(
        `${p.tag} 목소리("${p.name}")와 이름이 같은 화자의 대사가 없어요. 목소리 참조의 이름을 대사 화자 이름과 똑같이 쓰세요. 대사가 없으면 참조 속 말을 따라 할 수 있어요.`,
        `No spoken line has the speaker "${p.name}" of the ${p.tag} voice. Name the voice reference exactly like the speaker; without a scripted line the model may repeat the sample's words.`,
      ),
  },
  soundtrackVoice: {
    level: 'warn',
    source: SRC.guideAudioCopy,
    message: () =>
      L(
        '사운드트랙을 그대로 써요. 대사는 원음과 맞출 타이밍으로만 남기고 말투와 목소리 지시는 뺐어요. 별도 목소리를 쓰려면 폼에서 사운드트랙을 제거하세요.',
        'The soundtrack plays unchanged. Lines are timing cues only. Voice and delivery instructions were omitted. To use a separate voice, remove the soundtrack from the form.',
      ),
  },
  soundtrackVsMusic: {
    level: 'warn',
    source: SRC.guideAudioCopy,
    message: () =>
      L(
        '사운드트랙 참조를 그대로 쓰므로 음악 설정은 프롬프트에서 뺐어요. 새 음악을 만들려면 사운드트랙 참조를 지우세요.',
        'The soundtrack reference is used as is, so the music settings were left out. Remove the soundtrack reference to generate new music.',
      ),
  },
  soundtrackDropsSfx: {
    level: 'info',
    source: SRC.guideAudioCopy,
    message: () =>
      L('사운드트랙 참조를 그대로 쓰므로 효과음 설명은 프롬프트에서 뺐어요.', 'The soundtrack reference is used as is, so the sound effects were left out.'),
  },
  voiceVsSilent: {
    level: 'error',
    source: SRC.guideVoice,
    message: () => L('무음을 해제하거나 목소리 참조를 지워 주세요.', 'Turn off silent video or remove the voice reference.'),
  },
  voiceVsSoundtrack: {
    level: 'error',
    source: SRC.guideAudioCopy,
    message: () => L('목소리 참조와 원본 사운드트랙 중 하나만 남겨 주세요.', 'Choose either voice references or an unchanged soundtrack.'),
  },
  soundtrackVsSilent: {
    level: 'error',
    source: SRC.guideAudioCopy,
    message: () =>
      L('무음 생성과 사운드트랙 참조를 함께 쓸 수 없어요. 둘 중 하나를 바꿔 주세요.', 'Silent video and a soundtrack reference contradict each other; change one of them.'),
  },
  oneSoundtrack: {
    level: 'error',
    source: SRC.guideAudioCopy,
    message: (p) =>
      L(`사운드트랙 참조가 ${p.count}개예요. 그대로 쓸 음원은 하나만 고를 수 있어요.`, `${p.count} soundtrack references. Only one soundtrack can be copied.`),
  },
  nearlyEmpty: {
    level: 'info',
    source: SRC.studyStructure,
    message: () => L('상황, 참조, 타임라인 중 하나 이상을 채우면 결과가 좋아져요.', 'Fill in the situation, references or timeline for a better result.'),
  },
}

export function makeWarning(code: WarningCode, params: Record<string, string | number> = {}): Warning {
  const def = WARNING_DEFS[code]
  return { code, level: def.level, message: def.message(params), source: def.source }
}
