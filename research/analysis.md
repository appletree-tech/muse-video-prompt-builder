# Muse Video 2 공개 프롬프트 분석과 시안 보완점

조사일: 2026-12-30. 원자료(`research/raw/`, 제3자 게시물 원문)는 저장소에 포함하지 않는다.

## 1. 조사 범위

| 출처 | 수집 결과 | 파일 |
|---|---|---|
| X 영어 일반 (영화, 광고, 실험) | 15개 | `raw/x_english_general.md` |
| X 숏폼 (UGC, 광고, 틱톡/릴스) | 14개 (위와 3개 중복) | `raw/x_shortform.md` |
| X 비영어 (일본어 8, 중국어 5) | 13개 | `raw/x_non_english.md` |
| 사전 테스트 검색 | 2개 (maxescu 12/29, AngryTomtweets) | 이 문서 |
| 인스타그램, 스레드 | 0개 | `raw/instagram_threads.md` |
| Meta 공식 가이드 | 기준 자료 | `raw/official_guide.md` |

중복을 빼면 X에서 프롬프트 전문이 있는 게시물은 약 41개다.

**인스타그램, 스레드:** 전문 공유 게시물을 찾지 못했다. 스레드는 로그인 없이 최근 글 몇 개만 보이고, 인스타그램은 로그인 화면으로 넘어간다. 찾은 사례도 "댓글 달면 DM으로 보내 줌" 방식이었다. 확산된 광고 사례들도 원본은 X나 블로그에 올라와 있었다.

**한계:** xkit의 thread 도구는 작성자 본인의 원글만 가져오고 댓글은 가져오지 못했다. 그래서 반응은 좋아요, 리포스트, 조회수, 북마크로 판단했다. 댓글이나 이미지, X Article 안에 있는 프롬프트(예: RonRauwerda의 facelove 광고, 423 likes)는 수집하지 못했다.

## 2. 반응 상위 프롬프트

| 순위 | 게시물 | 반응 | 용도 | 길이 |
|---|---|---|---|---|
| 1 | [Eris_Create_Lab 메이드카페 MV](https://x.com/Eris_Create_Lab/status/2133349374252200070) | 4,156 likes, 182만 views, 북마크 6,277 | 애니 MV, 채워 넣는 템플릿 | 매우 김 |
| 2 | [maxescu 연기 장면](https://x.com/maxescu/status/2135663948833685577) | 1,105 likes, 8.1만 views | 시네마틱 독백 | 중간 |
| 3 | Eris 시리즈 (POV 데이트 등 5개) | 253~869 likes | 애니 MV 템플릿 | 매우 김 |
| 4 | [simonecanciello 모션 스켈레톤](https://x.com/simonecanciello/status/2137621295986618514) | 463 likes | AI 인플루언서, 3단계 파이프라인 | 중간 |
| 5 | [chrisonss 틱톡 댄스](https://x.com/chrisonss/status/2136887049458196500) | 303 likes, 4.2만 views | 9:16 셀카 댄스 | 매우 김 |
| 6 | [Lonely__MH 얼굴 고정](https://x.com/Lonely__MH/status/2133468463574528289) | 256 likes, 13.7만 views | 중국어 실사 인물 | 중간 |
| 7 | [denispodd_17 LOVE 챌린지](https://x.com/denispodd_17/status/2137050844897931346) | 195 likes, 5.3만 views | 트렌드 재현, 3분할 화면 | 중간 |
| 8 | [nikhilosophy 룸메이트 몰카풍 광고](https://x.com/nikhilosophy/status/2137873777967182069) | 182 likes, 5.3만 views | 앱 UGC 광고 | 중간 |
| 9 | [_OAK200 한 줄 프롬프트](https://x.com/_OAK200/status/2133622215270871286) | 134 likes | 이미지 1장과 한 문장 | 매우 짧음 |
| 10 | [rovvmut_ 안경 광고](https://x.com/rovvmut_/status/2136708075759513707) | 130 likes | 럭셔리 제품 광고 | 중간 |

## 3. 공통 구조

반응이 좋은 프롬프트들은 대체로 아래 순서를 따른다. 괄호 안은 그 블록을 쓴 대표 사례다.

1. **참조 고정 블록** (Eris, chrisonss, simonecanciello, nikhilosophy, maxescu)
   맨 앞에서 첨부 이미지가 무엇인지, 무엇을 유지할지 정한다. 상위권 거의 모두가 이 블록으로 시작한다.
   - Eris: "첨부 이미지는 주인공 캐릭터 디자인의 정답 자료. 얼굴, 머리, 눈, 체격, 의상, 장식, 로고, 신발, 선화, 배색을 엄격히 유지. 외형·의상 보충: (임의 기입)"
   - 참조마다 역할을 하나씩 준다. nikhilosophy는 캐릭터 시트는 "identity only", 폰 화면 이미지는 "screen only"로 지정했다. simonecanciello는 영상은 "exclusively for motion", 이미지는 "exclusively for identity"로 나눴다.
   - 설정화나 그리드가 화면에 나오지 않게 막는 문장도 자주 쓴다: "입력 이미지의 설정화, 그리드 선은 표시하지 않는다", "ignore the grey background and multiple views".
2. **포맷 줄** (거의 전부)
   길이, 비율, "one continuous shot, no cuts", 촬영 기기를 한 줄에 쓴다. 예: "Vertical 9:16 ultra-realistic iPhone front-camera video, 16.63 seconds, single continuous take".
3. **상황 설정 (콘셉트)** (maxescu, nikhilosophy, Eris, Lonely__MH)
   한두 문장으로 장면이 어떤 순간인지 정한다.
   - nikhilosophy: "This is a real moment a roommate is secretly recording on her phone from behind the door. No ad, no script."
   - maxescu: "Image 1 is a frame from a feature film. Make the 25-second scene it belongs to."
   - Lonely__MH: "핵심 동작을 한 문장으로 정한다"는 항목이 따로 있다.
4. **장소, 조명 블록**
   소품까지 구체적으로 나열한다. 예: 철제 물병, 식은 차, 돌아가는 실링팬.
5. **카메라 블록.** 숏폼 실사와 시네마틱이 정반대로 쓴다.
   - 숏폼 실사: "stationary iPhone front camera", "autofocus hunts once", "one misjudged zoom", "No cinematic camera movements".
   - 시네마틱: "Shot on RED V-RAPTOR with a Laowa Argus spherical lens, wide aperture".
   - 애니: 초근접 광각, 어안, 휩팬, 음악에 맞춘 하드컷.
6. **시간대별 비트 (타임라인)** (Eris, chrisonss, swiat_ai, denispodd_17, AJCreatesAI, Lonely__MH, arcads_ai)
   가장 흔한 구조다. 0–3s, 3–6s처럼 2~5초 단위로 동작, 표정, 대사를 적는다.
   - Lonely__MH 템플릿 규칙: "각 구간에 시간, 대사, 표정, 동작을 쓰고, 앞 구간이 끝난 자세가 다음 구간의 시작 자세다."
7. **연기 지시** (maxescu, lopez_gillopez)
   - maxescu: "Award-level screen acting… the thought arriving in the eyes before each line."
   - lopez_gillopez는 같은 프롬프트에 연기 지시만 더해 A/B 테스트를 했다. 지시가 없을 때는 광고 전체를 속삭이는 결과가 나왔다고 한다.
8. **대사** (maxescu, lopez_gillopez, AJCreatesAI, nikhilosophy, swiat_ai)
   - 정확한 문장을 따옴표 안에 쓰고 화자를 붙인다.
   - "Each line is spoken once, clearly, in the order written"처럼 한 번씩, 순서대로 말하게 한다.
   - "um" 같은 군말도 그대로 넣는다.
   - 언어와 억양을 정한다. 예: American English, 힌디어와 영어를 섞은 Hinglish.
9. **사실감 블록** (chrisonss, swiat_ai, denispodd_17, Lonely__MH, AJCreatesAI)
   UGC 계열에서 거의 공통으로 쓴다. 피부 모공, 뷰티필터 없음, 불규칙한 깜빡임, 손 해부학, 머리카락의 2차 움직임 같은 항목이다.
10. **오디오 블록**
    - UGC: 구체적인 환경음 목록(실링팬, 멀리서 들리는 압력솥 소리)과 "No music"을 쓴다.
    - 애니 MV: BPM, 장르 조합, "컷을 음악에 동기화", "6~9초는 음악 밀도를 낮춤"까지 정한다.
    - 무음 생성: 음악을 나중에 따로 넣기 위해 영상만 무음으로 뽑는다(chrisonss).
11. **엔딩** (maxescu, nikhilosophy, chrisonss, Eris)
    - "End on a lit frame that is still in motion."
    - "The recording stops mid-moment. No final pose."
    - "the last word comes a few seconds before the end"
12. **금지 목록** (Eris 20여 항목, chrisonss, rovvmut_, nuruk_log)
    맨 끝에 둔다. 신원 변화, 손 변형, 자막, 워터마크 금지가 단골이다.

## 4. 반대 의견: 짧은 프롬프트

- **RonRauwerda:** 250단어가 넘게 카메라, 조명, 팔 위치, 비트를 세세하게 지시하면 연기가 굳는다고 주장한다. 그가 공개한 템플릿은 두 문장짜리다.
- **_OAK200:** 이미지 1장과 한 문장으로 134 likes를 받았다.
- **denispodd_17:** 긴 프롬프트보다 캐릭터 일관성(좋은 캐릭터 시트)이 훨씬 중요하다고 말한다.
- **Meta 공식 가이드:** 사용자의 문장을 과하게 고쳐 쓰면 결과가 나빠진다고 한다. 필요 없는 제약은 넣지 말라고도 한다.

결론: 길이가 품질을 정하지 않는다. 연기가 중요한 토킹헤드는 짧게 쓰고, 동작 순서와 연출이 중요한 MV, 광고, 댄스는 길게 쓰는 경향이 있다.

## 5. 커뮤니티 관행과 공식 가이드의 차이

| 주제 | 커뮤니티 | 공식 가이드 | 앱에 반영할 것 |
|---|---|---|---|
| 참조 표기 | "Image 1", "[Image 1]", "{image1}", "the attached image", "@ Image1" 등 제각각 | `@Image1`, `@Video1`, `@Audio1` (대소문자 구분, 종류별로 1부터 셈). "Maya from @Image1"처럼 처음 나올 때 이름을 붙인다 | `@ImageN` 표기와 이름을 자동으로 붙인다. 끝에 `References:` 목록을 넣는다 |
| 금지 표현 | 긴 금지 목록 | 원치 않는 것을 이름으로 부르면 오히려 나올 수 있으니 원하는 상태를 긍정형으로 쓰라고 한다. 단, "No speech.", "No music.", "No cuts." 같은 짧은 표준 문장은 괜찮다 | 금지 항목은 표준 체크박스 위주로 하고, 자유 입력에는 경고를 붙인다 |
| 대사 없음 | 대부분 명시 | 대사를 안 써도 인물이 말할 수 있으니 원하지 않으면 "no speech"라고 쓰라고 한다 | 대사 칸이 비면 "No speech."를 자동으로 넣는다 |
| 립싱크 | 구간별로 대사 배치 | 대사에 타임스탬프를 붙이면 립싱크가 좋아진다 | 타임라인 행마다 대사를 넣게 한다 |
| 제작 메모 | "Music will be added separately in post-production" 같은 문장 | 제작 메모는 영상에 그대로 렌더링된다 | 출력에 메모성 문장을 넣지 않는다 |
| 길이 | 15~30초가 많음 | 10초 안팎이 가장 좋고, 대사가 있는 13~20초는 나누는 편이 안전하다 | 대사가 있는데 20초가 넘으면 경고한다 |
| 화면 속 글자 | 앱 화면, 로고, 문구를 따옴표로 지정 | 정확한 글자를 따옴표로 쓰고, 어느 면에 쓰이는지와 나머지 면은 비어 있다는 것을 명시한다 | "화면 속 텍스트" 칸을 추가한다 |
| 심의 | "filmed secretly"는 거절되고 "casually filmed by her boyfriend"는 통과 (AJCreatesAI) | 유명인, 정치인, 유명 캐릭터 이름이나 이미지는 차단된다 | 촬영 시점 프리셋에 안전한 문구를 쓴다 |

## 6. 현재 시안과 비교한 보완점

### 유지할 것
비율과 길이, 장소, 카메라, 조명, 스타일, 오디오(대사, 효과음, 음악), 제외 항목은 상위 프롬프트에도 모두 있다. 큰 틀은 맞다.

### 바꿀 것

| 순위 | 항목 | 현재 시안 | 보완안 | 근거 |
|---|---|---|---|---|
| 1 | 타임라인 비트 | 없음 | 구간 행을 추가·삭제하는 편집기. 각 행에 시작–끝 초, 동작, 표정, 대사를 쓴다. 길이를 정하면 구간을 자동으로 나눈 초안을 보여 준다 | 상위 사례 대부분, 공식 립싱크 팁 |
| 2 | 참조 이미지 | 체크박스 하나 | 참조를 여러 개 추가하고 각각 역할을 고른다(인물, 제품, 장소, 첫 프레임, 마지막 프레임, 화면/UI). 출력에는 `이름 from @Image1`과 `References:` 목록이 들어간다. 그리드나 배경을 숨기는 문장은 옵션으로 둔다 | Eris, nikhilosophy, 공식 가이드 |
| 3 | 촬영 시점/기기 | 없음 (카메라 칸은 시네마틱 용어뿐) | 별도 그룹으로 둔다. 셀카 전면 카메라, 거치한 폰, 친구가 찍음, 1인칭 POV, 시네마틱 카메라 중에서 고른다. 고른 값에 따라 카메라 선택지가 바뀐다(폰: 손떨림, 오토포커스 헌팅 / 시네마틱: 렌즈, 달리) | chrisonss, nikhilosophy, swiat_ai, maxescu |
| 4 | 상황 한 줄 | 없음 | 맨 위에 "이 장면은 어떤 순간인가" 칸을 둔다 | nikhilosophy, maxescu, Lonely__MH |
| 5 | 연기/감정 | 없음 | 감정, 말투(속도, 크기), 연기 톤 프리셋(자연스럽게, 절제, 과장 없이)을 고른다 | maxescu, lopez_gillopez A/B 테스트 |
| 6 | 대사 상세 | 화자와 대사 | 언어와 억양, 목소리 설명을 추가한다. "한 번씩, 순서대로" 문장을 자동으로 넣는다. 대사가 없으면 "No speech."를 넣는다 | maxescu, 공식 가이드 |
| 7 | 음악 상세 | 장르, 분위기 | BPM, 비트에 맞춘 컷 여부, 음악 없음, 무음 생성(영상만)을 추가한다 | Eris, chrisonss |
| 8 | 사실감 프리셋 | 없음 | UGC 사실감 토글. 피부 질감, 뷰티필터 없음, 자연스러운 깜빡임, 손 정확도 문장을 묶어서 넣는다 | UGC 상위 사례 공통 |
| 9 | 엔딩 | 없음 | 끝맺음 방식을 고른다: 움직이는 중에 끝, 녹화가 중간에 끊김, 결정 포즈, 루프 | maxescu, nikhilosophy, nuruk_log |
| 10 | 화면 속 텍스트 | 없음 | 정확한 문구와 그 문구가 들어갈 면을 입력한다. 나머지 면은 비워 둔다는 문장을 자동으로 넣는다 | 공식 가이드, nikhilosophy |
| 11 | 제외 항목 | 자유 입력 | 표준 체크박스(자막 없음, 워터마크 없음, 컷 없음, 음악 없음, 대사 없음)를 기본으로 하고, 자유 입력에는 "긍정형으로 쓰세요" 안내를 붙인다 | 공식 가이드 |
| 12 | 용도 프리셋 | 없음 | 시작 화면에서 UGC 토킹헤드, 제품 광고, 댄스/트렌드, 애니 MV, 시네마틱 연기 중 하나를 고르면 관련 항목이 미리 채워지고, 관련 없는 그룹은 접힌다 | 사례들이 용도별로 구조가 뚜렷하게 다름 |
| 13 | 출력 길이 | 하나 | 간결 모드(2~4문장)와 상세 모드(블록 전체) | RonRauwerda 대 Eris 논쟁 |
| 14 | LLM 다듬기 지시문 | "다듬되 항목 유지" | 공식 가이드에 맞춰 "사용자 문장을 고쳐 쓰지 말고, 구조와 누락된 연결만 보강할 것", "새 제약을 추가하지 말 것", "`@ImageN` 태그와 따옴표 안 대사는 글자 그대로 둘 것"을 넣는다 | 공식 가이드 SK §2 |
| 15 | 길이 경고 | 4~30초 선택 | 10초를 기본값으로 둔다. 대사가 있는데 20초를 넘으면 나누기를 권하는 안내를 띄운다 | 공식 가이드 §6 |

### 출력 프롬프트 순서 (제안)
1. 포맷 줄: 길이, 비율, 연속 샷 여부, 촬영 기기
2. 상황 한 줄
3. 인물/제품: `이름 from @ImageN` + 보충 설명
4. 장소, 조명
5. 카메라: 촬영 시점에 따라 표현이 바뀜
6. 타임라인 비트: 구간별 동작, 표정, 대사
7. 연기 지시
8. 사실감 블록 (켰을 때만)
9. 화면 속 텍스트
10. Sound: 효과음, 음악 / No music / No speech
11. 엔딩
12. 제외 문장 (짧게)
13. References: 참조 목록

## 7. 결정이 필요한 것
- 타임라인 편집기를 v1에 넣을지 여부. 넣으면 폼이 커지지만 상위 사례와 가장 크게 차이 나는 부분이다.
- 용도 프리셋을 몇 개로 시작할지.
- 애니 MV(일본 커뮤니티에서 반응이 가장 큼)를 숏폼 범위에 포함할지.
