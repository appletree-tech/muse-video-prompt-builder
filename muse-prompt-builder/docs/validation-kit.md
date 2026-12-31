# 6단계 검증 키트

프리셋 5개마다 같은 장면을 두 버전으로 만들어 비교해요.

- **버전 1:** 앱이 만든 프롬프트 그대로
- **버전 2:** 버전 1을 "살 붙이기" 지시문으로 챗봇에 돌린 결과

## 진행 방법

1. 시나리오마다 버전 1과 버전 2를 **각각 2번씩** 생성해요. 같은 프롬프트도 결과가 매번 달라서 1번으로는 판단하기 어려워요.
2. 참조 이미지는 시나리오에 적힌 순서대로 첨부해요. 이미지가 없으면 Muse Image 2로 먼저 만들어도 돼요.
3. 아래 채점표대로 점수를 매겨 채팅으로 알려 주세요.
4. 다 하기 어려우면 **A(UGC)와 D(애니 MV)만** 해도 돼요. 짧은 프롬프트가 유리할 것 같은 쪽과 긴 프롬프트가 유리할 것 같은 쪽이라 비교 효과가 가장 커요.

**예상 비용 (API 기준):** 전체 64초 × 2버전 × 2회 = 256초 × $0.08 = 약 $20.48. A와 D만 하면 8.00달러예요. Muse 앱에서 생성하면 다를 수 있어요.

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

**함께 알려 주면 좋은 것:** 생성 거절(심의 차단) 여부, 특히 이상했던 장면 한 줄, 버전 2에서 챗봇이 대사나 `@Image` 태그를 바꿨는지

**답변 예시:** `A-v1: 4/5/3/5/4/4/3, 립싱크 살짝 밀림. A-v2: 4/5/4/5/4/3/3, 손동작 과함`

---

## A. UGC 토킹헤드 (10초, 한국어 대사)

- **Muse 설정:** 길이 10초, 비율 9:16
- **첨부할 이미지 (이 순서대로):**
  - @Image1: 여성 인물 사진 1장 (정면, 상반신)
  - @Image2: 립오일 제품 사진 1장

### 버전 1: 템플릿 그대로 (간결 모드, 248단어)

아래를 그대로 Muse에 붙여 넣으세요.

```text
A 10-second vertical 9:16 video, one continuous shot with no cuts. Smartphone front-camera video, the phone propped on a stand out of view, fixed in place, chest-up framing, eye-level angle. Setting: a small lived-in studio apartment, a jacket thrown on the chair behind her. Photoreal, looks like an unedited phone video.

A real moment: she just got home from work and grabs her phone to tell her followers about a lip oil she has been using all week.

Keep Mina from @Image1 exactly as shown: face, hair, body, outfit and accessories stay the same throughout. Mina: hair tied up in a loose bun. Keep the lip oil from @Image2 exactly as shown: shape, scale, color, materials and printed lettering stay unchanged throughout.

0–2s: Mina leans into the lens holding the lip oil up next to her face. Mina says: "잠깐만, 이거 진짜 말해야 돼."
2–7s: She twists the cap open, dabs a little on her lower lip and presses her lips together. A small surprised smile. Mina says: "하나도 안 끈적이는데 하루 종일 가."
7–10s: She reaches toward the phone to stop recording. Mina says: "링크는 프로필에. 안녕!"

Voice: speaking Korean, casual natural pace, every word fully voiced at a clear normal speaking volume, audible breaths and small hesitations between phrases. Each line is spoken once, clearly, in the order written, by the person named.

Sound: quiet room tone. No music.

The recording stops mid-moment, with no final pose.

No captions or subtitles. No titles or added text.
```

### 버전 2: 살 붙이기

아래 지시문 전체를 ChatGPT, Claude, Gemini 중 하나에 붙여 넣고, 나온 결과를 Muse에 붙여 넣으세요.

<details><summary>지시문 펼치기</summary>

```text
You are editing a draft for Meta's Muse Video 2. Make the action, framing and timing concrete where needed.

- Keep the meaning of all draft sentences. Add compatible detail only. Do not delete or shorten any of them.
- Preserve the format, camera choices, shot continuity, timestamps, order, pauses and ending.
- Keep every @Image, @Video and @Audio tag exactly as written, with its number, name, role and speaker binding. Keep the References list if present. If a soundtrack copy line is present, keep it unchanged on its own final line.
- Preserve quoted words, spacing, speaker, language, delivery and text placement. Do not add, remove, reorder or translate any spoken line.
- Clarify a necessary prop or set detail only when the action depends on it. Preserve continuity.
- Keep music off.
- Where sound is implied, specify the audible source and timing. Preserve quiet beats and existing audio choices.
- Keep the camera fixed.
- Keep the selected framing and movement: chest-up framing, eye-level angle, the camera stays still.
- Preserve the product, materials and label. Do not invent features, claims, accessories or results.
- Clarify the main action in each unclear beat and the position it leaves for the next beat.
- For a talking head, let a small visible action carry the point and keep reactions conversational.
- Describe only what is visible or audible. Do not add brands, people or production notes.
- Only for a specific likely scene failure, add a short "Avoid" line before the reference list or final soundtrack line.

Write general scene directions in English, translating them as needed. Preserve proper names, reference tags, dialogue and on-screen text verbatim, including spacing, line breaks and order. Return only the final prompt in the same block order.

Draft:
A 10-second vertical 9:16 video, one continuous shot with no cuts. Smartphone front-camera video, the phone propped on a stand out of view, fixed in place, chest-up framing, eye-level angle. Setting: a small lived-in studio apartment, a jacket thrown on the chair behind her. Photoreal, looks like an unedited phone video.

A real moment: she just got home from work and grabs her phone to tell her followers about a lip oil she has been using all week.

Keep Mina from @Image1 exactly as shown: face, hair, body, outfit and accessories stay the same throughout. Mina: hair tied up in a loose bun. Keep the lip oil from @Image2 exactly as shown: shape, scale, color, materials and printed lettering stay unchanged throughout.

0–2s: Mina leans into the lens holding the lip oil up next to her face. Mina says: "잠깐만, 이거 진짜 말해야 돼."
2–7s: She twists the cap open, dabs a little on her lower lip and presses her lips together. A small surprised smile. Mina says: "하나도 안 끈적이는데 하루 종일 가."
7–10s: She reaches toward the phone to stop recording. Mina says: "링크는 프로필에. 안녕!"

Voice: speaking Korean, casual natural pace, every word fully voiced at a clear normal speaking volume, audible breaths and small hesitations between phrases. Each line is spoken once, clearly, in the order written, by the person named.

Sound: quiet room tone. No music.

The recording stops mid-moment, with no final pose.

No captions or subtitles. No titles or added text.
```

</details>

---

## B. 제품 광고 (12초, 화면 속 문구)

- **Muse 설정:** 길이 12초, 비율 9:16
- **첨부할 이미지 (이 순서대로):**
  - @Image1: 음료 캔 제품 사진 1장 (흰 배경이면 좋음)

### 버전 1: 템플릿 그대로 (상세 모드, 256단어)

아래를 그대로 Muse에 붙여 넣으세요.

```text
A 12-second vertical 9:16 video, one continuous shot with no cuts. Cinematic camerawork, framed like a feature film.

A playful ad for a sparkling yuzu drink on a hot summer afternoon.

Keep the can from @Image1 exactly as shown: shape, scale, color, materials and printed lettering stay unchanged throughout. The can: pale yellow can with a white wave logo.

Setting: a sunlit rooftop table with ice and halved yuzu fruit.
Light: soft diffused studio lighting, neutral white balance.
Mood: sleek and luxurious.

Camera: close-up on the product, eye-level angle, the camera orbits around the subject, macro lens for close detail.
Look: polished photoreal commercial, vivid saturated colors, clean digital image.

0–3s: Close on the can from the side as cold droplets run down it.
3–9s: A hand lifts the can and cracks it open; fizz rises and ice clinks in a glass as it is poured.
9–12s: The can stands beside the full glass; the end card text appears to the left of the can.

From about 9 seconds in, the end card shows exactly "Bright by nature." The lettering on the end card stays still and unchanged until the end. Every other surface carries no writing, apart from the lettering already on the can.

Music: upbeat instrumental pop, 120 BPM, playing from the first frame to the last. Key moves land on the beat of the music. No speech.

The camera settles and ends on the product, held still for the last moment.

No captions or subtitles. No watermark.

References:
@Image1: the can, product appearance.
```

### 버전 2: 살 붙이기

아래 지시문 전체를 ChatGPT, Claude, Gemini 중 하나에 붙여 넣고, 나온 결과를 Muse에 붙여 넣으세요.

<details><summary>지시문 펼치기</summary>

```text
You are editing a draft for Meta's Muse Video 2. Make the action, framing and timing concrete where needed.

- Keep the meaning of all draft sentences. Add compatible detail only. Do not delete or shorten any of them.
- Preserve the format, camera choices, shot continuity, timestamps, order, pauses and ending.
- Keep every @Image, @Video and @Audio tag exactly as written, with its number, name, role and speaker binding. Keep the References list if present. If a soundtrack copy line is present, keep it unchanged on its own final line.
- Preserve quoted words, spacing, speaker, language, delivery and text placement. Do not add, remove, reorder or translate any spoken line.
- Clarify a necessary prop or set detail only when the action depends on it. Preserve continuity.
- Where sound is implied, specify the audible source and timing. Preserve quiet beats and existing audio choices.
- Where framing is unclear, describe what the camera sees during the action. Respect the chosen POV and movement.
- Preserve the product, materials and label. Do not invent features, claims, accessories or results.
- Clarify the main action in each unclear beat and the position it leaves for the next beat.
- For a product shot, make the visible change and its result easy to see. Leave room for any requested copy.
- Describe only what is visible or audible. Do not add brands, people or production notes.
- Only for a specific likely scene failure, add a short "Avoid" line before the reference list or final soundtrack line.

Write general scene directions in English, translating them as needed. Preserve proper names, reference tags, dialogue and on-screen text verbatim, including spacing, line breaks and order. Return only the final prompt in the same block order.

Draft:
A 12-second vertical 9:16 video, one continuous shot with no cuts. Cinematic camerawork, framed like a feature film.

A playful ad for a sparkling yuzu drink on a hot summer afternoon.

Keep the can from @Image1 exactly as shown: shape, scale, color, materials and printed lettering stay unchanged throughout. The can: pale yellow can with a white wave logo.

Setting: a sunlit rooftop table with ice and halved yuzu fruit.
Light: soft diffused studio lighting, neutral white balance.
Mood: sleek and luxurious.

Camera: close-up on the product, eye-level angle, the camera orbits around the subject, macro lens for close detail.
Look: polished photoreal commercial, vivid saturated colors, clean digital image.

0–3s: Close on the can from the side as cold droplets run down it.
3–9s: A hand lifts the can and cracks it open; fizz rises and ice clinks in a glass as it is poured.
9–12s: The can stands beside the full glass; the end card text appears to the left of the can.

From about 9 seconds in, the end card shows exactly "Bright by nature." The lettering on the end card stays still and unchanged until the end. Every other surface carries no writing, apart from the lettering already on the can.

Music: upbeat instrumental pop, 120 BPM, playing from the first frame to the last. Key moves land on the beat of the music. No speech.

The camera settles and ends on the product, held still for the last moment.

No captions or subtitles. No watermark.

References:
@Image1: the can, product appearance.
```

</details>

---

## C. 댄스/트렌드 (12초, 무음 생성)

- **Muse 설정:** 길이 12초, 비율 9:16
- **첨부할 이미지 (이 순서대로):**
  - @Image1: 인물 전신 사진 1장

### 버전 1: 템플릿 그대로 (상세 모드, 276단어)

아래를 그대로 Muse에 붙여 넣으세요.

```text
A 12-second vertical 9:16 video, one continuous shot with no cuts. Smartphone front-camera video, the phone propped on a stand out of view, fixed in place.

A short at-home dance clip for a trending challenge.

Keep Jiwoo from @Image1 exactly as shown: face, hair, body, outfit and accessories stay the same throughout. Jiwoo: oversized grey hoodie, black shorts.

Setting: a bedroom with fairy lights and a clothing rack, evening.
Light: ordinary room lighting, no studio lights, warm color temperature.
Mood: playful.

Camera: full-body framing, head to feet in frame, eye-level angle, the camera stays still, slight smartphone wide-angle distortion, natural motion blur on fast movements, plain phone footage with no cinematic camera moves, zooms or stabilization.
Look: photoreal, looks like an unedited phone video, natural color rendering, slightly compressed phone textures and imperfect sharpness.

0–2s: Jiwoo steps back from the phone and sets her feet shoulder-width apart. A confident grin.
2–5s: She rolls her shoulders twice to the left and twice to the right.
5–8s: She raises both arms overhead and claps once, then drops into a small bounce.
8–10s: She spins once on the spot, her hoodie flaring.
10–12s: She leans into the lens and makes a finger heart. She laughs silently.

Bright, energetic and expressive, still believable.

Real skin texture with visible pores and small imperfections, no beauty filter or smoothing. Irregular natural blinking, subtle micro-expressions, realistic weight shifts and anatomically correct hands. Hair and clothing move with natural weight and follow-through.

Completely silent: no speech, no music, no sound effects.

The recording stops mid-moment, with no final pose.

No captions or subtitles. No titles or added text.

References:
@Image1: Jiwoo, identity and outfit.
```

### 버전 2: 살 붙이기

아래 지시문 전체를 ChatGPT, Claude, Gemini 중 하나에 붙여 넣고, 나온 결과를 Muse에 붙여 넣으세요.

<details><summary>지시문 펼치기</summary>

```text
You are editing a draft for Meta's Muse Video 2. Make the action, framing and timing concrete where needed.

- Keep the meaning of all draft sentences. Add compatible detail only. Do not delete or shorten any of them.
- Preserve the format, camera choices, shot continuity, timestamps, order, pauses and ending.
- Keep every @Image, @Video and @Audio tag exactly as written, with its number, name, role and speaker binding. Keep the References list if present. If a soundtrack copy line is present, keep it unchanged on its own final line.
- Preserve quoted words, spacing, speaker, language, delivery and text placement. Do not add, remove, reorder or translate any spoken line.
- Clarify a necessary prop or set detail only when the action depends on it. Preserve continuity.
- Keep the clip completely silent. Describe only visible action.
- Keep the camera fixed.
- Clarify the main action in each unclear beat and the position it leaves for the next beat.
- For a dance, clarify the key pose and how weight transfers to the next move.
- Describe only what is visible or audible. Do not add brands, people or production notes.
- Only for a specific likely scene failure, add a short "Avoid" line before the reference list or final soundtrack line.

Write general scene directions in English, translating them as needed. Preserve proper names, reference tags, dialogue and on-screen text verbatim, including spacing, line breaks and order. Return only the final prompt in the same block order.

Draft:
A 12-second vertical 9:16 video, one continuous shot with no cuts. Smartphone front-camera video, the phone propped on a stand out of view, fixed in place.

A short at-home dance clip for a trending challenge.

Keep Jiwoo from @Image1 exactly as shown: face, hair, body, outfit and accessories stay the same throughout. Jiwoo: oversized grey hoodie, black shorts.

Setting: a bedroom with fairy lights and a clothing rack, evening.
Light: ordinary room lighting, no studio lights, warm color temperature.
Mood: playful.

Camera: full-body framing, head to feet in frame, eye-level angle, the camera stays still, slight smartphone wide-angle distortion, natural motion blur on fast movements, plain phone footage with no cinematic camera moves, zooms or stabilization.
Look: photoreal, looks like an unedited phone video, natural color rendering, slightly compressed phone textures and imperfect sharpness.

0–2s: Jiwoo steps back from the phone and sets her feet shoulder-width apart. A confident grin.
2–5s: She rolls her shoulders twice to the left and twice to the right.
5–8s: She raises both arms overhead and claps once, then drops into a small bounce.
8–10s: She spins once on the spot, her hoodie flaring.
10–12s: She leans into the lens and makes a finger heart. She laughs silently.

Bright, energetic and expressive, still believable.

Real skin texture with visible pores and small imperfections, no beauty filter or smoothing. Irregular natural blinking, subtle micro-expressions, realistic weight shifts and anatomically correct hands. Hair and clothing move with natural weight and follow-through.

Completely silent: no speech, no music, no sound effects.

The recording stops mid-moment, with no final pose.

No captions or subtitles. No titles or added text.

References:
@Image1: Jiwoo, identity and outfit.
```

</details>

---

## D. 애니 MV (15초, 음악)

- **Muse 설정:** 길이 15초, 비율 9:16
- **첨부할 이미지 (이 순서대로):**
  - @Image1: 애니 캐릭터 설정화 1장 (정면/측면이 있으면 더 좋음)

### 버전 1: 템플릿 그대로 (상세 모드, 290단어)

아래를 그대로 Muse에 붙여 넣으세요.

```text
A 15-second vertical 9:16 video. Cinematic camerawork, framed like a feature film.

A cute, stylish anime music video of a part-timer at a packed maid café in Akihabara.

Keep Ririka from @Image1 exactly as shown: face, hair, body, outfit and accessories stay the same throughout. Ririka: light-blue maid dress with a white frilled apron.
The reference sheets are for identity only; their grey background, multiple views and grid lines never appear on screen.

Setting: a pop, pastel maid café with heart decorations, star-shaped lamps and a tiny live stage, almost every seat taken.
Light: warm rim light from behind, warm color temperature.
Mood: lively and bustling.

Camera: waist-up medium shot, low angle looking up, fast whip pans between moments, ultra-wide lens very close to the subject.
Look: theatrical-quality hand-drawn cel anime with detailed painted backgrounds, pastel palette, clean digital image.

0–3s: Ririka bows to the lens with a bright smile; the camera dives with the bow and rises with her.
3–6s: She weaves between busy tables carrying a tray of tea, leaning aside to dodge a coworker.
6–9s: She draws a ketchup heart on an omurice with a red squeeze bottle. A focused profile.
9–12s: She makes a heart with both hands; hard cut to a small stage dance with a coworker.
12–15s: She leans over the table, taps the lens with one finger and winks.

Bright, energetic and expressive, still believable.

Music: kawaii future bass and electro pop, 160 BPM, playing from the first frame to the last. Cuts and key moves land on the beat of the music. No speech.

It ends on a confident final pose, held for a beat.

No captions or subtitles. No titles or added text. No watermark.

References:
@Image1: Ririka, identity and outfit.
```

### 버전 2: 살 붙이기

아래 지시문 전체를 ChatGPT, Claude, Gemini 중 하나에 붙여 넣고, 나온 결과를 Muse에 붙여 넣으세요.

<details><summary>지시문 펼치기</summary>

```text
You are editing a draft for Meta's Muse Video 2. Make the action, framing and timing concrete where needed.

- Keep the meaning of all draft sentences. Add compatible detail only. Do not delete or shorten any of them.
- Preserve the format, camera choices, shot continuity, timestamps, order, pauses and ending.
- Keep every @Image, @Video and @Audio tag exactly as written, with its number, name, role and speaker binding. Keep the References list if present. If a soundtrack copy line is present, keep it unchanged on its own final line.
- Preserve quoted words, spacing, speaker, language, delivery and text placement. Do not add, remove, reorder or translate any spoken line.
- Clarify a necessary prop or set detail only when the action depends on it. Preserve continuity.
- Where sound is implied, specify the audible source and timing. Preserve quiet beats and existing audio choices.
- Where framing is unclear, describe what the camera sees during the action. Respect the chosen POV and movement.
- Clarify the main action in each unclear beat and the position it leaves for the next beat.
- For anime, keep the character consistent. Keep key poses and the last image readable within the chosen rhythm.
- Describe only what is visible or audible. Do not add brands, people or production notes.
- Only for a specific likely scene failure, add a short "Avoid" line before the reference list or final soundtrack line.

Write general scene directions in English, translating them as needed. Preserve proper names, reference tags, dialogue and on-screen text verbatim, including spacing, line breaks and order. Return only the final prompt in the same block order.

Draft:
A 15-second vertical 9:16 video. Cinematic camerawork, framed like a feature film.

A cute, stylish anime music video of a part-timer at a packed maid café in Akihabara.

Keep Ririka from @Image1 exactly as shown: face, hair, body, outfit and accessories stay the same throughout. Ririka: light-blue maid dress with a white frilled apron.
The reference sheets are for identity only; their grey background, multiple views and grid lines never appear on screen.

Setting: a pop, pastel maid café with heart decorations, star-shaped lamps and a tiny live stage, almost every seat taken.
Light: warm rim light from behind, warm color temperature.
Mood: lively and bustling.

Camera: waist-up medium shot, low angle looking up, fast whip pans between moments, ultra-wide lens very close to the subject.
Look: theatrical-quality hand-drawn cel anime with detailed painted backgrounds, pastel palette, clean digital image.

0–3s: Ririka bows to the lens with a bright smile; the camera dives with the bow and rises with her.
3–6s: She weaves between busy tables carrying a tray of tea, leaning aside to dodge a coworker.
6–9s: She draws a ketchup heart on an omurice with a red squeeze bottle. A focused profile.
9–12s: She makes a heart with both hands; hard cut to a small stage dance with a coworker.
12–15s: She leans over the table, taps the lens with one finger and winks.

Bright, energetic and expressive, still believable.

Music: kawaii future bass and electro pop, 160 BPM, playing from the first frame to the last. Cuts and key moves land on the beat of the music. No speech.

It ends on a confident final pose, held for a beat.

No captions or subtitles. No titles or added text. No watermark.

References:
@Image1: Ririka, identity and outfit.
```

</details>

---

## E. 시네마틱 연기 (15초, 참조 없음)

- **Muse 설정:** 길이 15초, 비율 9:16
- **첨부할 이미지 (이 순서대로):**
  - 없음 (텍스트만)

### 버전 1: 템플릿 그대로 (상세 모드, 213단어)

아래를 그대로 Muse에 붙여 넣으세요.

```text
A 15-second vertical 9:16 video, one continuous shot with no cuts. Cinematic camerawork, framed like a feature film.

A tired night-shift clerk realises the customer at the counter is his estranged younger brother.

Setting: a small convenience store at 3 a.m., fluorescent aisles behind the counter, night.
Light: warm rim light from behind, cool color temperature.
Mood: tense.

Camera: close-up on the face, eye-level angle, a very slow push-in, 85mm lens, wide aperture, shallow depth of field.
Look: photoreal live action, natural color rendering, fine film grain.

0–4s: The clerk scans a can of coffee, then looks up and stops. Recognition arrives in his eyes before anything else.
4–11s: He puts the can down slowly. The clerk says: "…너 언제 왔어?"
11–15s: He pushes the coffee across the counter without scanning the rest. The clerk says: "이건 그냥 가져가."

Award-level screen acting: small and unforced, a shift of gaze reveals the thought, nothing theatrical.
Voice: speaking Korean, slow, with real pauses, audible breaths and small hesitations between phrases.
Each line is spoken once, clearly, in the order written, by the person named.

Sound: native production sound. No music.

The last word comes a few seconds before the end, and the scene finishes without words.

No captions or subtitles. No titles or added text.
```

### 버전 2: 살 붙이기

아래 지시문 전체를 ChatGPT, Claude, Gemini 중 하나에 붙여 넣고, 나온 결과를 Muse에 붙여 넣으세요.

<details><summary>지시문 펼치기</summary>

```text
You are editing a draft for Meta's Muse Video 2. Make the action, framing and timing concrete where needed.

- Keep the meaning of all draft sentences. Add compatible detail only. Do not delete or shorten any of them.
- Preserve the format, camera choices, shot continuity, timestamps, order, pauses and ending.
- Keep every @Image, @Video and @Audio tag exactly as written, with its number, name, role and speaker binding. Keep the References list if present. If a soundtrack copy line is present, keep it unchanged on its own final line.
- Preserve quoted words, spacing, speaker, language, delivery and text placement. Do not add, remove, reorder or translate any spoken line.
- Clarify a necessary prop or set detail only when the action depends on it. Preserve continuity.
- Keep music off.
- Where sound is implied, specify the audible source and timing. Preserve quiet beats and existing audio choices.
- Where framing is unclear, describe what the camera sees during the action. Respect the chosen POV and movement.
- Clarify the main action in each unclear beat and the position it leaves for the next beat.
- For acting, let a glance or a pause reveal the emotional change. Leave room for silence.
- Describe only what is visible or audible. Do not add brands, people or production notes.
- Only for a specific likely scene failure, add a short "Avoid" line before the reference list or final soundtrack line.

Write general scene directions in English, translating them as needed. Preserve proper names, reference tags, dialogue and on-screen text verbatim, including spacing, line breaks and order. Return only the final prompt in the same block order.

Draft:
A 15-second vertical 9:16 video, one continuous shot with no cuts. Cinematic camerawork, framed like a feature film.

A tired night-shift clerk realises the customer at the counter is his estranged younger brother.

Setting: a small convenience store at 3 a.m., fluorescent aisles behind the counter, night.
Light: warm rim light from behind, cool color temperature.
Mood: tense.

Camera: close-up on the face, eye-level angle, a very slow push-in, 85mm lens, wide aperture, shallow depth of field.
Look: photoreal live action, natural color rendering, fine film grain.

0–4s: The clerk scans a can of coffee, then looks up and stops. Recognition arrives in his eyes before anything else.
4–11s: He puts the can down slowly. The clerk says: "…너 언제 왔어?"
11–15s: He pushes the coffee across the counter without scanning the rest. The clerk says: "이건 그냥 가져가."

Award-level screen acting: small and unforced, a shift of gaze reveals the thought, nothing theatrical.
Voice: speaking Korean, slow, with real pauses, audible breaths and small hesitations between phrases.
Each line is spoken once, clearly, in the order written, by the person named.

Sound: native production sound. No music.

The last word comes a few seconds before the end, and the scene finishes without words.

No captions or subtitles. No titles or added text.
```

</details>
