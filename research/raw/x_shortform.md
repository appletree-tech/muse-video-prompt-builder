# Muse Video 2 — short-form prompt posts on X (UGC, ads, TikTok/Reels, vertical)

Collected Dec 30 2026 via xkit search/read/thread. Post text is third-party data, quoted verbatim. Engagement is as reported by xkit at collection time (likes / reposts / replies / views). Sorted roughly by engagement.

Skipped as already captured elsewhere: maxescu 2138024168142623101, AngryTomtweets 2133381742438584732.

## @simonecanciello — Dec 28 2026
- URL: https://x.com/simonecanciello/status/2137621295986618514
- Engagement: 463 / 37 / 21 / 41,419
- Use case: AI influencer clips; three-step "motion skeleton" pipeline (mannequin mocap clip → character sheet → Muse Video 2 replaces the mannequin)
- Inputs used: reference video (the generated mannequin clip as {video1}) + character sheet image ({image1}) + location text. Step 2 uses "gpt image 2.6", not Muse.
- Duration / aspect ratio: vertical 9:16, 720p, 30fps (skeleton step); claims "$0.37"
- Prompt (verbatim, all three steps):
```text
1. generate a motion skeleton with your desired movements using this prompt:

“Generate a silent 3D motion capture animation performing the following movements:
{motion}
Use smooth, featureless humanoid mannequins with natural human proportions, blank oval heads and continuous matte white surfaces. No faces, hair, clothing, textures or visible joints.
High-quality monochromatic 3D clay render. Empty seamless neutral gray cyclorama, soft diffused studio lighting, subtle ambient occlusion and realistic contact shadows.
Preserve realistic biomechanics, natural weight transfer, precise finger articulation, acceleration, balance and follow-through.
Full-body framing, vertical 9:16, 720p, 30fps.
No props, text, grids, tracking markers, skeleton overlays or UI. The result must look like a professional 3D motion capture preview exported directly from animation software.”

2. create a character sheet using gpt image 2.6 & this prompt:

“Character turnaround sheet of the person from the reference photo, six views: full body front, side and back + super close-up front, side and back. Strictly keep 100% of face, hair, body, clothing and all details from the reference.
Clean gray background, consistent and natural lighting.”

3. send motion skeleton + character sheet + location to muse video 2:

“Replace the white mannequin in {video1} with the character from {image1}.
Use {video1} exclusively for motion, body positioning, gestures, timing, camera movement, perspective and framing. Reproduce every movement 1:1, frame by frame, including subtle weight shifts, head rotations and finger articulation.
Use {image1} exclusively for character identity, facial features, hair, body proportions, clothing and accessories. Maintain perfect visual consistency throughout.
Generate photorealistic footage with natural skin texture, realistic fabric physics, subtle breathing and authentic facial microexpressions.
Environment: {location}
Preserve the exact original motion and camera timing. No additional gestures, identity drift, anatomical distortions, white mannequin surfaces or CGI appearance.”
```
- Notable reactions: none visible (xkit thread returns author chain only).

## @chrisonss — Dec 26 2026
- URL: https://x.com/chrisonss/status/2136887049458196500
- Engagement: 303 / 30 / 16 / 41,803
- Use case: TikTok-style silent dance/reaction clip of an AI woman at home ("format pulling 2.3M views on TikTok"); music added in post
- Inputs used: start frame + visual reference image (made with Muse Image 2)
- Duration / aspect ratio: 16.63 s, 9:16, 24 fps, single take, generated silent
- Prompt (verbatim):
```text
=== VIDEO & REFERENCE CONSISTENCY ===

Vertical 9:16 ultra-realistic iPhone front-camera video, 16.63 seconds, 24 FPS, single continuous take. Use the attached image as the exact starting frame and visual reference. Preserve the woman's facial identity, facial proportions, skin tone, natural skin texture, body shape, long dark wavy hair and all accessories throughout the entire video.

Maintain the fitted pale-yellow short-sleeved graphic crop top, loose dark low-rise jeans, black belt with metallic buckle, bracelets and dark nail polish. Do not redesign, beautify or modify her appearance.

The video must look like a spontaneous, energetic and playful TikTok recorded at home using an ordinary smartphone.

=== ACTION & NATURAL MOVEMENT ===

0–1.5s: She begins close to the stationary camera, leaning forward with a wide, genuine smile. She laughs silently, tilts her head slightly and brings her hands together in a quick celebratory gesture before straightening her torso and stepping backward.

1.5–4s: She raises one arm vertically above her head with a loosely closed fist, then alternates between raising her left and right arms. She performs small, energetic dance-like movements, gently bouncing on her feet and shifting her hips and shoulders from side to side. Her hair bounces naturally with every movement. She maintains a cheerful, carefree expression.

4–5s: She lowers both arms and places her hands on her hips, elbows pointing outward. She briefly tilts her head backward and opens her mouth in an exaggerated but natural expression of excitement before stepping toward the camera.

5–6.5s: She approaches the camera enthusiastically, leaning forward and raising both hands into a double thumbs-up gesture. She smiles widely, showing her teeth, briefly closes her eyes and laughs naturally. Her shoulders bounce slightly with her laughter.

6.5–8.5s: Still laughing, she covers her forehead and partially covers her eyes with one hand, lowering her head as if genuinely amused. Her other hand briefly extends toward the camera with an open palm. She steps backward slightly, sweeps her arm across the frame and removes her hand from her face, allowing her hair to fall naturally around her cheeks.

8.5–10s: She suddenly changes to a playful expression of exaggerated surprise, widening her eyes, raising her eyebrows and forming a rounded open-mouth expression. She brings both hands together near her chest before extending her index fingers in small, expressive pointing gestures.

10–11.5s: She places one hand on her hip and extends the index finger of her other hand toward the right side of the frame. She turns her eyes and head in the same direction, adopting a humorous, skeptical expression with slightly pursed lips.

11.5–14s: Keeping one hand on her hip, she alternates her gaze between the left and right sides of the room. Her raised hand makes small, deliberate finger gestures, alternating between pointing sideways and holding her index finger upright. Her expression shifts naturally between playful seriousness, mock disapproval and subtle amusement.

14–15s: She relaxes her posture, raises both hands toward the camera with her palms open and fingers spread apart, and transitions back into a cheerful expression. She gently sways her shoulders and begins moving closer to the phone.

15–16.63s: She leans very close to the camera, tilts her head sideways and raises both hands near her shoulders with loosely closed fists. She performs small, playful shoulder movements, smiles widely and briefly closes her eyes while laughing. Her hair falls naturally toward the lens. The recording ends abruptly while she is still smiling and moving.

=== CAMERA REALISM ===

Authentic stationary iPhone front-camera recording, positioned on a stable surface at approximately waist-to-chest height.

The camera remains stationary throughout the entire recording. The subject changes size within the frame exclusively by physically stepping backward, approaching the camera and leaning forward.

The framing alternates naturally between close-up facial views and wider outfit views showing her head, torso and upper legs.

Include realistic smartphone wide-angle perspective, subtle lens distortion, occasional autofocus adjustments and natural motion blur during fast arm movements, dancing and sudden approaches toward the lens.

Hands approaching the camera should become naturally larger and slightly out of focus due to their physical proximity to the lens.

No cinematic camera movements, artificial zoom, tracking shots, exaggerated camera shake or professional stabilization.

=== HUMAN REALISM & PHYSICS ===

Facial expressiveness is a major realism priority. Include genuine-looking laughter, natural cheek compression, realistic teeth visibility, irregular blinking, spontaneous eyebrow movements, subtle eye squinting and slightly asymmetrical smiles.

Transitions between happiness, surprise, mock seriousness and amusement must feel organic, with believable facial muscle movement rather than sudden expression switching.

Her dancing is casual, energetic and slightly imperfect. Include natural weight transfers between her legs, independent shoulder movements, gentle knee bouncing, subtle hip oscillations and relaxed wrist movements.

Her hand gestures must remain anatomically accurate, particularly during the double thumbs-up, open-palm gestures, pointing movements and forehead-covering gesture.

Her long wavy hair reacts naturally to gravity, dancing, head tilts and sudden body movements. Individual strands move independently with realistic weight, momentum and delayed secondary motion.

Her fitted yellow top and loose dark jeans naturally fold, stretch and shift according to her posture. Bracelets move subtly around her wrists during faster arm gestures.

Avoid robotic choreography, mechanically repeated gestures, exaggerated artificial facial animation or perfectly synchronized body movements.

=== ENVIRONMENT, LIGHTING & IMAGE QUALITY ===

Preserve the exact ordinary residential interior from the reference image, including warm cream-colored walls, light wooden flooring, clothing racks with hanging garments, everyday objects near the floor and light-colored seating furniture on the right.

Maintain consistent background geometry, furniture placement and room proportions throughout the entire recording.

Warm, slightly dim indoor lighting with a natural yellowish color temperature. Preserve the authentic evening atmosphere of a casually illuminated room rather than introducing professional lighting.

Include subtle shadows across her face, natural highlights on her hair, mild low-light digital noise, realistic smartphone automatic exposure adjustments and occasional motion softness.

Authentic iPhone front-camera image quality with slightly compressed textures, imperfect sharpness and natural color rendering.

Preserve visible skin pores, natural imperfections and realistic hair texture. No beauty filters, skin smoothing, artificial background blur, cinematic color grading or professional studio lighting.

=== AUDIO LAYER (COMPLETELY SILENT) ===

Generate the entire video with no audio. No dialogue, singing, intentional lip-syncing, audible laughter, footsteps, breathing, clapping, clothing rustle, environmental sounds or background music.

Her laughter, occasional mouth opening, playful facial expressions and expressive gestures remain completely silent and visually natural.

Do not generate artificial speaking movements or attempt to synchronize her lips with imaginary lyrics. Her mouth movements must remain naturally connected to her emotional expressions.

Music will be added separately in post-production.

=== STRICT CONSISTENCY & NEGATIVE CONSTRAINTS ===

No facial identity drift, face morphing, body deformation, changing body proportions, changing clothes, disappearing accessories, unnatural fingers, distorted hands, duplicated limbs, unnatural teeth, robotic expressions, repetitive movements, floating hair, background warping or flickering textures.

The camera must remain stationary throughout the entire recording. No cuts, transitions, slow motion, speed ramps, captions, text, watermarks or overlays.

The final result must look indistinguishable from a genuine, unedited 16.63-second iPhone TikTok video of the exact woman in the attached reference image, casually celebrating, dancing, laughing, making expressive hand gestures and playfully interacting with the camera. Prioritize authentic human spontaneity over visual perfection.
```
- Notable reactions: n/a

## @denispodd_17 — Dec 27 2026
- URL: https://x.com/denispodd_17/status/2137050844897931346
- Engagement: 195 / 16 / 3 / 52,600
- Use case: recreating a viral TikTok/Douyin trend (the "LOVE gesture challenge") with an AI character, three stacked panels
- Inputs used: character reference sheet (made in ChatGPT) + reference video + reference audio
- Duration / aspect ratio: 4.9 s, 9:16
- Prompt (verbatim; step 1 is the character-sheet image prompt, step 3 is the Muse Video 2 prompt):
```text
step 1 — create your AI character

Create a photorealistic character reference sheet using the uploaded adult character.

Layout: one large portrait on the left and nine different facial expressions arranged in a 3x3 grid on the right.

Include confident gaze, playful wink, surprised reaction, mischievous smile, dramatic reaction, side glance, laughter, serious expression and raised eyebrows.

Preserve identical facial geometry, hairstyle, skin tone, accessories and natural proportions across every panel.

Realistic skin texture, consistent lighting, neutral background and high-resolution photography.

Horizontal 16:9 composition.

step 3 — generate the video

Analyze the uploaded reference video and recreate its visual format using my uploaded AI character.

CHARACTER IDENTITY

Preserve the exact facial identity, long dark wavy hair, round metal glasses, natural skin texture and facial proportions from the character sheet.

VIDEO FORMAT

Duration: 4.9 seconds.
Aspect ratio: 9:16.
Three equally sized horizontal panels stacked vertically.

All three panels must play simultaneously from beginning to end.

OUTFIT AND ENVIRONMENT

Dark navy sleeveless fitted top, casual bedroom, grey curtains, white bedding and natural indoor lighting.

TOP PANEL

Medium frontal shot. She forms an L gesture with her fingers, maintaining confident eye contact and subtle playful expressions.

MIDDLE PANEL

Medium close-up. She forms an O gesture with her fingers, gently tilts her head and gives a mischievous smile.

BOTTOM PANEL

Tight facial close-up. She forms a V gesture beneath her chin, performing expressive and playful facial reactions.

MOTION AND TIMING

Analyze the reference video frame by frame.

Match the gesture timing, facial expression transitions, camera positioning and movement rhythm.

Preserve the pink LOVE lettering and synchronize all three panels with the supplied reference audio.

QUALITY CONTROL

Maintain consistent character identity across all three panels.

Natural blinking, realistic hair movement and authentic smartphone footage.

No face morphing, additional fingers, distorted hands, disappearing glasses, missing panels or unnecessary camera movements.

Generate the actual video and verify the final result before delivering it.
```
- Notable reactions: a follow-up post in the same thread (2137050845447442850, 68 likes / 35k views) says the same sheet is reused for "viral dance challenges, outfit transitions, daily vlogs, POV selfies, fashion content, trending memes" and that "character consistency matters way more than writing a ridiculously long prompt."

## @nikhilosophy — Dec 29 2026
- URL: https://x.com/nikhilosophy/status/2137873777967182069
- Engagement: 182 / 13 / 5 / 53,184 (author says the original video post passed 75,000 views)
- Use case: UGC ad for an app (Backdoor) disguised as a candid roommate-recorded moment; Hinglish dialogue; Instagram street-interview structure
- Inputs used: character sheet (identity only) + WhatsApp phone-screen reference image (screen only)
- Duration / aspect ratio: 15 s, 9:16, 720p, audio on; one generation
- Prompt (verbatim):
```text
This is a real moment a roommate is secretly recording on her phone from behind the door. No ad, no script.

Evening. A girls PG room in Bangalore. Wooden bed with a decent mattress and a printed bedsheet, clothes scattered on the bed. Small study table with a laptop and books, wardrobe, a poster on the wall, curtain. A steel bottle and a half cup of tea on the table. A ceiling fan running. Simple and lived-in, not fancy, not poor.

The girl is the same as the character sheet, 23 years old, hair tied up in a messy bun with loose strands, a little kajal, a small mole on her cheek, chipped nail polish, white printed t-shirt and grey shorts. She is lying on the bed, holding her phone near her chest, giggling and blushing at the screen like someone in love. She does not talk to the camera, she talks to her roommate.

The roommate is standing behind the door recording secretly. Her voice is heard, she is not seen. The frame is half cut by the door.

On the phone screen a WhatsApp chat is open, "Backdoor AI" name and red ghost logo at the top, dark mode chat. The girl turns the phone toward her roommate, not toward the camera.

The camera shakes like a phone. The frame follows a beat late. One misjudged zoom. The autofocus hunts once. No acting, she does not finish her sentences.

The sound is the room's sound, ceiling fan, girls talking in the corridor outside, a pressure cooker whistle far away. No music. Two voices, with hesitations and breaths.

0-4 seconds: The roommate teases her, "Kya hua, Karan ne message kiya kya?" The girl gets startled, then blushes. "Tu kab se dekh rahi hai?" The roommate says, "Bol na, Karan ne reply kiya kya?" The girl says, "Karan nahi, Arjun hai."

4-9 seconds: "Arjun? Kaun Arjun?" "Are, woh PayNest ka founder tujhe message kar raha hai?" "Message nahi, reply kiya hai. Kal interview hai mera."

9-15 seconds: "Tune apply kab kiya?" "Are, abhi kal hi." She shows the screen. "Are woh Backdoor hai na, wahi sab khoj ke laata hai, main bas bhejti hoon."

The recording stops mid-moment. No final pose, no follow request.

Settings: Muse Video 2, 15 seconds, vertical 9:16, 720p, with sound. References: character sheet for identity only, same girl, same clothes, ignore the grey background and multiple views. Phone screen reference for the screen only, preserve the WhatsApp dark mode chat, "Backdoor AI" name and red ghost logo.
```
- Notable reactions: the post is itself a reply to demand ("many of you were asking how I prompted it"). Author credits the clean phone-screen reference and room sound (ceiling fan, pressure cooker) for the realism.

## @RonRauwerda — Dec 28 2026
- URL: https://x.com/RonRauwerda/status/2137609583778820538
- Engagement: 7 / 0 / 3 / 985
- Use case: product UGC talking-head ad template, from the author of the 423-like "facelove ad in ONE single prompt" post
- Inputs used: one clean product photo as a reference image (explicitly "not as the start frame")
- Duration / aspect ratio: ~10 s spoken hook implied; not stated
- Prompt (verbatim template):
```text
casual handheld iphone ugc video of {creator type} in {everyday setting} holding this {product name} and talking naturally to camera, no captions. they say: '{your 10-second spoken hook + benefit}.'
```
- Notable reactions: author's reasoning, quoted: "the second you write 250+ words micromanaging camera locks, lighting, arm placement, and timed beats, the model stiffens up and kills all the human energy."
- Lead not resolved: the original facelove post (https://x.com/RonRauwerda/status/2133352019281035309, 423 / 21 / 37 / 221,852) has its prompt in a self-reply. A search snippet shows it begins "Prompt used: Vertical 9:16 TikTok UGC video filmed on an ...", but xkit_thread returned only the single post and no search surfaced the reply ID. The full facelove prompt is NOT captured here.

## @denispodd_17 — Dec 24 2026
- URL: https://x.com/denispodd_17/status/2136178849570312617
- Engagement: 48 / 1 / 1 / 18,976 (the thread's step-1 post, 2136178849100468545, has 66 likes / 22,280 views)
- Use case: influencer-style selfie clip (hair adjust, glance, laugh)
- Inputs used: original portrait + character sheet uploaded to Muse
- Duration / aspect ratio: 10 s, 9:16
- Prompt (verbatim):
```text
"10 seconds, 9:16, authentic handheld smartphone selfie.

preserve the exact character identity from the reference images.

0–3s: adjust her hair and look into the lens.
3–6s: natural blink, side glance and gradual smile.
6–10s: playful lean toward the camera followed by a spontaneous soft laugh.

natural skin texture, realistic hair movement, irregular blinking, subtle handheld drift and natural room audio.

no face drift, beauty filters, plastic skin, digital zoom or exaggerated expressions."
```
- Notable reactions: n/a

## @AJCreatesAI — Dec 18 2026
- URL: https://x.com/AJCreatesAI/status/2133798182715109468
- Engagement: 20 / 0 / 2 / 3,040
- Use case: TikTok GRWM talking-head UGC for a lip oil (English voiceover; Chinese-language post aimed at cross-border TikTok sellers)
- Inputs used: reference image of the woman → Muse Image 2 first frame → Muse Video 2 from that start frame
- Duration / aspect ratio: 25 s, 9:16, single take
- Prompt (verbatim, both steps):
```text
【Step 1｜Muse Image 2 首帧提示词（9:16）】
Vertical 9:16 candid front-facing smartphone selfie still of the exact same 22-year-old East Asian woman from the reference image, keeping her exact facial features, layered dark-brown short bob haircut with airy wispy bangs, expressive dark eyes, small silver hoop earrings, and casual black relaxed blazer over a plain white crew-neck t-shirt. She is standing in her ordinary, slightly lived-in apartment bedroom getting ready to head out, captured at eye level as if the camera is propped on her vanity desk. She is looking directly into the lens with a lively, slightly rushed friendly expression, one hand lightly tucking a stray lock of hair behind her ear while holding a sleek minimal clear glass tube of sheer rose-berry lip oil (no text or logo on the tube) casually in her other hand near chest level. Lighting is clean, cool-neutral natural overcast daylight streaming from a side window through sheer white curtains (no warm orange sunset, no studio lighting, no golden-hour glow). Background shows normal plain off-white bedroom wall, a corner of a wardrobe with a jacket hanging, a bedside shelf and everyday clutter slightly out of focus. Authentic raw smartphone front-camera photo look with natural skin texture, subtle fine pores, slight film-like digital grain, realistic auto white balance, zero beauty-filter smoothing, zero studio polish.

【Step 2｜Muse Video 2 一镜 25s 视频提示词】
25-second unbroken single-take vertical 9:16 candid TikTok GRWM selfie video starting directly from this exact frame. Fixed eye-level camera propped on a bedroom vanity desk (zero camera pan or zoom; only the woman moves naturally in frame). Raw smartphone front-camera look with crisp cool-neutral overcast window daylight, realistic skin texture, slight natural digital grain, zero studio lighting, zero background music.

0s–7s: Looking directly into the lens like checking a mirror, she slightly leans in, quickly tucks a loose strand of bangs behind her ear, lets out a tiny natural breathy chuckle and speaks at a slightly rushed, casual pace: "Okay, wait—I literally have like five minutes before my Uber gets here, and my hair is NOT cooperating today... ugh, whatever, it's fine."

7s–17s: She raises the minimal clear tube of sheer rose-berry lip oil (clean unbranded tube) closer into frame, twists open the cap with a soft realistic plastic click, glances closely into the lens while lightly dabbing a bit of glossy lip oil onto her lower lip, gently presses her lips together once, and continues speaking naturally with micro-pauses and relaxed hand gestures: "Oh, before I forget—a bunch of you asked what's on my lips yesterday. It's literally this eight-dollar tinted lip oil I grabbed at the drugstore. Look, it's not sticky at all, just gives you that like... 'I actually slept eight hours' glow."

17s–25s: She twists the cap back shut with a soft click, sets it down below frame, steps half a step back to smooth the lapel of her black blazer, then suddenly glances off-screen to the right as if noticing an arrival, her eyes light up with an authentic quick smile as she waves briefly and leans forward toward the lens to end the recording: "Wait—okay, he's downstairs. Wish me luck, I'll update you guys tonight, bye!"

Audio: Raw close-mic smartphone audio in a quiet normal bedroom with subtle natural room tone—no music, no studio reverb, no announcer voice. Natural 22-year-old young woman speaking casual, slightly rushed American English with realistic breath intakes, natural vocal inflection, tiny imperfections, crisp lip-sync throughout all 25 seconds, subtle soft clicks of the lip oil cap unscrewing and closing, and light fabric rustle.
```
- Notable reactions: author notes English voice is cheap and lifelike enough for production, but Chinese speech still sounds "plastic".

## @Lonely__MH — Dec 24 2026
- URL: https://x.com/Lonely__MH/status/2135986364223201590
- Engagement: 15 / 2 / 0 / 1,998
- Use case: Chinese-language fill-in template for a livestream-style talking-head (reading danmaku, welcoming viewers, thanking for gifts)
- Inputs used: @图1 as first frame
- Duration / aspect ratio: 9:16, duration is a placeholder (beats run to 40 s); single continuous shot
- Prompt (verbatim):
```text
【基础设置】
@图1 为首帧，竖屏 9:16，【时长】秒，单个连续镜头，全程不切镜

【人物】
【年龄 / 发型 / 服装 / 配饰】，坐在桌前对着手机直播
全程同一张脸、同一套衣服、同一个发型，配饰位置不变

【场景与镜头】
【场景】，暖色室内光，主光从侧前方打来
手机前置镜头视角，固定机位，只允许轻微手持晃动
浅景深，背景【圣诞树 / 灯串 / 书架】柔和虚化

【真实感】
皮肤有真实纹理和细小瑕疵，不磨皮、不塑料感
自然眨眼，说话带呼吸、停顿和语气词，偶尔笑场
视线大部分看镜头，偶尔瞟一眼屏幕上的弹幕
手部动作自然，手指数量正确、不粘连

【分镜】每段写清：时间 + 台词 + 表情 + 动作，上一段结束的姿势就是下一段开始的姿势
0-2s   开场：开播前的小动作（哼歌 / 整理头发），抬眼看到镜头，笑一下
2-7s   钩子：一句抓人的开场白，配一个表情（挑眉 / 歪头）
7-12s  拉近：身体前倾凑近镜头，脸部大特写，说一句互动台词
12-30s 正题：读弹幕、欢迎新人、感谢礼物，每句配一个手势
30-40s 收尾：坐回原位，温柔看镜头说结束语，微笑停住

【声音】
【年龄 / 性别 / 声线】，语速 4-5 字每秒，口型和台词逐字对上
保留轻微房间混响，不加背景音乐、不加音效

【禁止】
画面中不出现任何文字、字幕、水印、logo
人物不变脸、不换衣服，不出现第二个人
```
- Notable reactions: n/a. Related: the same author's face-lock post (https://x.com/Lonely__MH/status/2133468463574528289, 256 / 20 / 38 / 136,599) says "prompt in comments", but the comment was not reachable; a snippet shows it starts "提示词：一张参考图定人：长相、发型、妆容、服装全部照参考图来，不额外添…". Not captured.

## @lopez_gillopez — Dec 28 2026
- URL: https://x.com/lopez_gillopez/status/2137366423995658630
- Engagement: 10 / 0 / 11 / 2,097
- Use case: lipstick UGC ad, A/B test of script-only vs. script + acting direction (run on Higgsfield)
- Inputs used: two reference images (the woman; the lipstick tube)
- Duration / aspect ratio: 20 s, 9:16, front-camera, native audio
- Prompt (verbatim; base prompt used for A and B, plus the acting-direction block added for B. The post also includes a long reusable "director/acting coach" agent prompt, omitted here):
```text
----- BASE PROMPT (A AND B) -----

One continuous 20-second vertical 9:16 front-camera UGC video. Match the first reference for the exact adult woman Evie, her face, wavy dark hair, small gold hoops, butter-yellow T-shirt, bedroom vanity, warm window light, and chest-up eye-level phone framing. The phone is on a stand out of view. Natural skin texture and subtle lip color, no beauty filter. She has one open red lipstick in hand, the same small oxblood and gold tube from the second reference, labeled “Lipstick by Evie”. Keep its shape, scale and color consistent. No cutaways, added props, graphics or captions. Native synchronized sound, one on-camera female voice in American English with quiet room tone and incidental sounds only. No music or other voices. She speaks these exact words once, including the fillers, with no additional dialogue. Finish within the shot.

“Okay, so I made a red lipstick and, um, I named the shade after the place I wear it the most. This is Lipstick by Evie in Grocery Store. I mean, where else am I gonna run into my ex?”

----- ACTING DIRECTION (ADDED TO B) -----

Performance direction. Tell a friend across the room. Keep every word fully voiced at clear normal speaking volume, never whispered or ASMR. Make the changes of thought audible even with eyes closed. Let the phone mic pick up real breaths between phrases.

Before “Okay”, reach toward the recording phone, fingers visibly entering the foreground to nudge it on the stand. Check the slight tilt, withdraw your hand, take a distinct audible inhale.

Burst in cheerfully, pitch springing up on “red”. Slow into “and, um”, glance at the tube, take a short audible catch of breath as you rethink. Flick hair clear once. Quicken with anticipation, draw out “most”. In the silence lean in for one quick lower-lip swipe and move the tube away.

Show the label and give the product name a proud upward pitch sweep. A beat, then drop to comic seriousness on “Grocery Store”. Glance sideways, let a smile break into a little giggle on an audible exhale.

Recover to the lens. Rush “I mean”, pitch up on “where else”, land “my ex” lower and slower with a warm confident smile. Let the humor surprise you. Keep it spontaneous, never theatrical.
```
- Notable reactions: author says one attempt "inexplicably whispered the entire ad", which is why the direction block forbids whispering/ASMR.

## @Lonely__MH — Dec 22 2026
- URL: https://x.com/Lonely__MH/status/2135283955704475665 (prompt reply; parent video post https://x.com/Lonely__MH/status/2135283744101793873 has 12 / 2 / 3 / 4,018)
- Engagement (reply): 2 / 1 / 0 / 911
- Use case: Chinese "活人感" influencer clip: a candid balcony shot at sunset, a woman glancing away and back
- Inputs used: reference image as identity anchor and first frame
- Duration / aspect ratio: ~10 s, 9:16, 720×1280, 24fps, one take
- Prompt (verbatim):
```text
生成一段约 10 秒的真人写实短片，9:16 竖屏，720×1280，24fps，一镜到底。朋友用 iPhone 后置摄像头近距离手持拍摄的真实抓拍感，轻微自然晃动，浅景深。核心动态一句话定调：阳台晚风里，她垂眼躲开镜头，又忍不住抬眼看回来。情绪安静、暧昧，带一点心动感。

【参考图与锁脸】
以 @参考图 作为人物身份锚点和视频首帧依据：严格保持参考图中人物的五官、脸型、发型、发色完全不变，脸就用她的脸，只换服装和场景，脸部区域不得重绘。先按参考图定第 0 秒首帧（人物站在阳台栏杆边、垂眼看向一侧的状态），验收脸与参考图一致后再动起来。全程不得换脸、不得五官漂移、不得网红化、不得过度磨皮。

【人物与外貌】
与参考图一致：偏圆润柔和的鹅蛋脸，脸颊饱满，下颌线条柔和；淡平眉，圆润杏眼，深棕近黑虹膜、双眼同色；细直鼻，鼻尖有自然的落日反射；玫瑰裸粉唇，闭口浅笑。清淡裸妆，皮肤保留真实毛孔、细微纹理和一点自然油光。深茶棕长直发中分，长度过胸，晚风里细发丝先动、发束随后扬起，几根碎发贴在脸颊和唇边。佩戴小珍珠耳钉，随呼吸轻轻微晃。人物身上不要添加参考图没有的痣或其他身份标记。

【服装】
米白色方领长袖针织上衣，贴合但不紧绷，只露锁骨肩颈；米白缎面中长半裙，裙面有柔和的缎面反光，风吹时裙摆自然起伏。整体干净温柔，不低胸、不露腰。

【场景与光线】
傍晚的阳台，人物靠在栏杆边，中近景。单一光源：落日从侧后方低角度照过来，在发丝边缘勾出透光的轮廓，脸颊一侧被暖光点亮、另一侧自然过渡到阴影，睫毛在脸颊投下细影，眼睛里有真实的眼神光。背景强虚化：远处楼群和暖橙色天空，只留可辨认的轮廓。构图略不完美，像随手抓拍，色彩真实不海报化，亮部允许轻微过曝。

【镜头与动作】
0–2.5 秒：她垂眼看向画面一侧，躲开镜头，神情安静，摄影机缓慢靠近，带手持晃动。
2.5–5 秒：一阵晚风吹过，发丝糊过脸颊和眼睛，她不整理头发，任由碎发贴在脸上，睫毛轻轻颤动。
5–7.5 秒：她慢慢抬眼，透过碎发看向镜头，与镜头对视，闭口浅笑，笑意极淡；短暂失焦后重新咬焦到眼睛。
7.5–10 秒：她轻轻慢眨一次，视线仍停在镜头上，笑意未散，裙摆和发束继续随风轻动，以轻微运动模糊收尾。

次级运动：细发丝先动、厚重发束跟随；裙摆、耳钉、背景光影全部跟同一个风向。环境在动，人保持安静。

【摄影与画质】
真实手机拍摄质感：对焦呼吸、一次短暂失焦咬焦、动态拖影、曝光轻微泵动、细腻颗粒。眼睛和面部是主要对焦区，近处发丝自然虚化，背景保留可辨认的阳台与天空轮廓。

【声音】
淡淡的英文 vocal 背景音乐垫底，无对白、无说话口型。

【负面提示词】
禁止换脸、五官漂移、脸型改变、虹膜变色、瞳孔异常、双眼视线分叉、网红脸、过度磨皮、塑料皮肤、浓妆、露齿大笑、主动撩头发、刻意摆拍、挥手、说话、重复转头、循环动作、多余肢体、畸形手指、服装变色、衣料透明、头发穿透面部、背景瞬移、过度虚化主体、慢动作、卡通感、CG 感、字幕、水印、黑边。
```
- Notable reactions: n/a

## @michaelaubry — Dec 28 2026
- URL: https://x.com/michaelaubry/status/2137658865772892421
- Engagement: 2 / 0 / 1 / 576
- Use case: reaction-style selfie clip driven by a "pose map" (20 numbered stick drawings traced by Claude from a viral reaction video)
- Inputs used: @Image1 (AI person + place, near-identical to first frame) + @Image2 (pose-map page)
- Duration / aspect ratio: implied 10 s (20 drawings × 0.5 s); iPhone front camera; ratio not stated
- Prompt (verbatim):
```text
"@Image1 shows who she is and the exact place. The first frame of the video looks almost exactly like it.

@Image2 is a pose map: twenty simple line drawings in reading order, numbered 1 to 20, one for every half second of the video. They show her eyes, how open her mouth is, which way her head is turned and where her free hand is. Follow every one, in order, at its time. Never show the drawings, lines, numbers or white paper in the video.

One single unbroken shot. The phone never moves. Ordinary iPhone front camera video: soft daylight, slightly soft and compressed. Never crisp, glossy, slow, posed or cinematic."
```
- Notable reactions: n/a

## @anujbhargava50 — Dec 26 2026
- URL: https://x.com/anujbhargava50/status/2136808167380238545
- Engagement: 1 / 1 / 4 / views not returned (5 bookmarks). It was amplified by a Chinese-language summary post, https://x.com/k6qnbd/status/2136814957912350791.
- Use case: UGC product video (canvas tote bag), customer-style demo with no speech; claims $0.95 total
- Inputs used: @Image1 character reference made with Muse Image 2 (identity only)
- Duration / aspect ratio: 12 s, 9:16, 24 fps, 720×1280
- Prompt (verbatim):
```text
Create one continuous 12-second vertical 9:16 UGC product video, 24 fps, 720 x 1280. A woman shows her everyday tote bag to a phone she has propped up at home. It should feel like a real customer video, not a polished ad. Left and right refer to the screen.  CHARACTER  Use @Image1 as the only reference. She is a fictional, AI-generated adult woman. Keep her face shape, eyes, nose, lips, skin tone, build, hair color and hair length the same in every frame, including after each turn. Use the image for identity only, and take the clothes, pose and room from this prompt.  OUTFIT  Oversized cream knit sweater, straight mid-blue jeans, white low-top sneakers and small gold hoop earrings. Hair in a loose low ponytail with a few strands around the face. Nothing changes during the video.  THE PRODUCT  One medium tan canvas tote with two dark brown leather handles and a small inside pocket. Plain surface, no logo or text. Keep its size, color, stitching and handle length the same throughout. The canvas should fold and sag naturally as weight is added.  CAMERA  Phone resting on a shelf at chest height, 1x lens, completely still. The framing changes only because she moves.  ROOM  Bright apartment entryway. Three wooden coat hooks and a green jacket on the left. A narrow oak bench at center back, holding a silver laptop, a clear water bottle and a paperback. A tall leafy plant on the right. Pale wood floor and soft morning light from the left. Every object stays in place until she picks it up.  TIMELINE  [0.0-1.0s] START Close to the lens, she finishes tapping record. She smiles slightly, as if checking that it's working, and lowers her hand.  [1.0-2.2s] STEP BACK She takes three short steps back until she is visible from the knees up. The tote hangs from her right hand.  [2.2-3.6s] SHOW THE BAG She lifts it to chest height with both hands and tilts it left, then right, so the front and side are clear.  [3.6-5.0s] TRY IT ON She slips the handles over one shoulder and makes one relaxed full turn. The bag swings a little late and settles against her hip.  [5.0-8.2s] FILL IT She turns to the bench and sets the bag down. In goes the laptop, then the bottle, then the book. Each item goes fully inside and stays there. The bag gets visibly heavier.  [8.2-9.6s] LIFT TEST She puts it back on her shoulder, bounces once on her heels and raises her eyebrows, pleasantly surprised.  [9.6-11.0s] COME CLOSER She walks back toward the phone with natural, uneven steps and pats the bag twice.  [11.0-12.0s] END She gives a small wave and reaches for the phone. End just before her hand covers the lens.  SOUND  Warm, upbeat original lo-fi music at about 95 BPM, mixed low. Clear footsteps, canvas rustling and a soft thud as each item goes in. No speech or lip-sync.  LOOK  Natural skin texture, slightly uneven daylight, light phone compression and mild motion blur during the turn. Realistic hands with five fingers and a firm grip on every object.  AVOID  Cuts, zooms, camera shake, slow motion, beauty filters, blurred backgrounds, changing clothes, a changing bag, floating or vanishing items, extra fingers, extra people, text, logos or watermarks.
```
- Notable reactions: the k6qnbd summary lists the key moves as a locked camera with the person doing the blocking, per-second action beats (show, shoulder, fill) and explicit bans on cuts, outfit changes and extra fingers. It also advises checking hands and product deformation on a small test first.

## @janmexico — Dec 26 2026
- URL: https://x.com/janmexico/status/2136854744631062712
- Engagement: 1 / 0 / 0 / 95
- Use case: comedy skit / meme (physical-impossibility gag: a man flips a switch and spins like the ceiling fan), "make your own" template
- Inputs used: [Image1] = your own photo
- Duration / aspect ratio: 10 s, 9:16, locked tripod, no cuts
- Prompt (verbatim):
```text
A single unbroken 10-second vertical 9:16 comedy shot, filmed on a phone locked on a tripod. The camera never moves, never zooms, never cuts. Photorealistic, natural phone-video look, everything in sharp focus. The joke is a physical impossibility played completely straight: a man repairs a ceiling fan, flips the wall switch, and the fan stays still while HE spins like the fan.

THE MAN. The man in [Image1]: same face, head and hair, recognisable at every moment. Tall and slim, lean build. Round red glasses, plain black t-shirt, black jeans, white sneakers, a black wristwatch on his left wrist. He is alone. He never looks at the camera.

THE PLACE. The bedroom of a high-end minimalist apartment, seen in a wide shot from chest height with the lens tilted slightly up, so the whole ceiling fan and the whole floor are both in frame.
- Top centre: a smooth white ceiling with one designer ceiling fan, a matte black motor and three slim walnut blades.
- Left: a long, completely empty warm-white microcement wall. A low platform bed with plain ivory linen in the lower left corner. At its foot, under the fan, a low solid travertine bench.
- Centre, on the empty wall, at the man's shoulder height: one small square matte black light switch, clearly visible, with clear empty wall all around it, wide enough for a full human body in every direction.
- Right: a full-height window with sheer white curtains, soft late-afternoon daylight, a blurred city skyline. Pale oak floor. No clutter, no pictures, no text, no logos.

WHAT HAPPENS
0-3 s. From the first frame the man is standing on the travertine bench, both arms stretched up, tightening the motor of the fan with his fingers in small quick twists, looking up, concentrated. The fan does not move.
3-4.3 s. He gives it one last twist, lowers his arms, and steps down to the floor, still looking up at the fan, satisfied.
4.3-6.3 s. He takes two steps to the wall switch, slips his left hand into his jeans pocket, reaches out sideways with his straight RIGHT arm and puts his right fingertips on the switch. He looks up at the fan, expecting it to start. He presses. A clear click.
6.3-10 s. The fan stays perfectly still. Instead, the man's whole body starts to rotate clockwise, flat against the plane of the wall, like one blade of a fan. The hub is his right hand: it stays fixed on the switch, at exactly the same point of the frame, the whole time. His body stays rigid and straight as a board, right arm extended, legs together. His feet leave the floor and swing up to the left, he passes horizontal, then fully upside down with his sneakers near the ceiling, then horizontal on the right, then upright, and round again without stopping. He speeds up in the first turn and then keeps a constant fast speed, a little more than one full turn per second, four full turns in all. His face stays serious and puzzled, eyes on the motionless fan. The video ends in the middle of a turn, still spinning.

PHYSICS LOCKS. Only his body rotates. The room, the camera, the switch and the fan do not rotate: the three fan blades stay in exactly the same position from the first frame to the last. His hand never leaves the switch and never slides. One man only, two arms, two legs, the same length at every angle, no duplicates, no stretching. He does not touch the bed, the bench or the curtains while he turns. A soft shadow of his body turns on the wall behind him.

SOUND. Real room sound only. 0-3 s: small metallic ratchet clicks, one for each twist, in a quiet room. 3-4.3 s: shoes landing on wood. 6.2 s: one crisp switch click, then half a beat of silence. 6.3-10 s: a fan motor winding up to speed, with a heavy "whoosh, whoosh, whoosh", one each time his body passes the bottom of the turn. No dialogue, nobody speaks.

NO BGM: no background music, no score, no jingle, no singing, from the first frame to the last. No subtitles, no captions, no on-screen text, no watermark.
```
- Notable reactions: n/a

## @arcads_ai — Dec 23 2026
- URL: https://x.com/arcads_ai/status/2135732173667758552
- Engagement: 0 / 0 / 0 / 339 (brand account; a separate Arcads launch post, 2133557156548932073, has 100 likes / 47,396 views but no prompt)
- Use case: product ad for a toy camera ("BLOOP"), a phone-flash "mannequin challenge" in a dive bar, one take with three shots
- Inputs used: @Image1 = product image
- Duration / aspect ratio: 24 s, 16:9 (not vertical, but social/UGC-style)
- Prompt (verbatim):
```text
Real iPhone video filmed by a friend in a packed dive bar at night, phone flash light on. Harsh white light on the nearest faces, hard shadows, shiny skin, dark red room and neon behind, phone noise, shaky handheld, wide 1x lens. Not cinematic. About twenty-five attractive friends in their mid-twenties, going-out clothes.  

@ Image1 is BLOOP, a palm-sized glossy red camera with a cream button on top, a cream lens ring and a yellow coiled cord. The girl: brunette with bangs, silver halter top, hoop earrings, red nails. She is the same girl in all three shots, in the same bar.  

SHOT 1, 0-4s, normal speed, loud and chaotic: close on the red BLOOP on a wooden bar table. The girl grabs it, lifts it to her eye with a grin and points it at us. Behind her someone bumps a table and a full pint goes flying. She presses the cream button. Click. The flash fills the whole frame with pure white.  

SHOT 2, 4-19s, out of the white, the mannequin challenge: this shot is one single photograph that the phone moves through. Nobody and nothing in it moves, from its first frame to its last. Every person is paused, eyes open, not blinking, not breathing. Every liquid is paused in the air in one fixed shape. Only the phone travels, slowly, very close to each person: the girl paused with the red camera at her eye; the tipped pint paused in mid-air above the table, one long arc of golden beer and foam hanging out of it, droplets fixed in the air, the phone going around it; a guy in a denim jacket paused halfway off a tipped bar stool, arms wide, mouth open, his cap hanging above his head; three friends paused with shot glasses touching, a crown of clear drops hanging above the glasses, one girl's red hair fanned out in the air; then back around to the brunette girl from the front, still in exactly the same pose, stopping close on the red camera and its lens. The flash fills the whole frame with pure white again.  

SHOT 3, 19-24s, out of the white, normal speed again, everything at once: the pint smashes onto the table, beer goes everywhere, the guy crashes off his stool, the whole bar roars. The phone whips back to the girl, who lowers the red camera, sees the mess and cracks up laughing, then holds the red camera up to the phone so it fills the frame.  

Sound: shot 1 loud bar crowd, then one sharp camera click. Shot 2 total silence except the friend's footsteps on a sticky floor and a low room hum. Shot 3 the noise slams back in at full volume with a glass smash and a huge cheer. No music, no text on screen.
```
- Notable reactions: none (0 replies).

---

## High-engagement short-form posts WITHOUT a retrievable text prompt (leads only)
- RonRauwerda 2133352019281035309 (423 likes, 221k views): facelove UGC ad. The prompt is in a self-reply that could not be reached; see note above.
- sakatayasha 2137476289951113661 (228 likes, 12.5k views) and 2137785287929659426 (26 likes): UGC ad pipeline and workout montage. The prompts are inside images only.
- nicholascalez 2137657998298271984 (140 likes, 24.7k views): UGC "in 2 prompts" on Revana. The guide is in an image or link; no prompt text.
- Lonely__MH 2133468463574528289 (256 likes, 136k views) and 2133838071066239217 (74 likes, 104k views): the prompts are in comments, which were not reachable.
- baseddbroo 2134198606945042462 (78 likes): UGC on ImagineArt, "one character sheet and a simple prompt". No prompt text.
- zedmadeit 2133646402463183172 (312 likes, 25k views): a realism checklist for Muse 2 UGC prompts (tone, inflection, fillers, eyes, hands, skin, @image refs). Useful guidance, but not a full prompt.
- everestchris6 2134764733035340238 (61 likes): agent prompts that drive Muse Video 2 on Higgsfield, including a "10-second video character sheet" prompt. These are agent instructions rather than a scene prompt.
- tealdog2 2136543227423666531 (68 likes): a 2:3 fashion music-video prompt, partial ("see quoted original for rest").
- AyccAI 2136641680841592844 (7 likes): a full 13 s 9:16 stylized "1970s spy title" character edit prompt. It was left out as off-slice (stylized title sequence, not UGC/ad).
- Excluded: sandmrk 2115834982996525446 (Oct 29 2026, predates Muse Video 2). TrixiHQ 2135095057728577884 (a 9:16 comedy prompt, but the post says it was made with Happy Wan). zeuuss_01 2110555546466070691 (Seedance 2.5).

## Queries run (xkit_search, merged result count)
| Query | Results |
|---|---|
| Muse Video 2 ad prompt | 30 |
| Muse Video 2 UGC prompt | 28 |
| Muse Video 2 9:16 prompt | 26 |
| Muse Video 2 vertical TikTok prompt | 27 |
| Muse Video 2 ASMR prompt | 22 (no ASMR prompt posts; mostly Chinese prompt-library repo shares) |
| Muse Video 2 comedy skit prompt | 14 |
| Muse Video 2 food commercial prompt | 9 (no full prompts) |
| RonRauwerda facelove prompt muse seedance | 5 |
| Muse Video 2 talking head selfie prompt "she says" | 5 |
| Muse 2 UGC ad prompt iPhone selfie product "9:16" | 7 |
| Muse Video 2 fashion outfit transition prompt | 13 |
| Muse Video 2 meme prompt reels | 16 |
| "Prompt used: Vertical 9:16 TikTok UGC video filmed on" | 5 (target reply not found) |
| Lonely__MH 提示词 一张参考图定人 Muse video 2 | 13 |
| Muse Video 2 unboxing street interview prompt vertical | 13 (no new prompts) |

Thread/read calls: xkit_thread on RonRauwerda 2133352019281035309, nicholascalez, RizwanAly07, baseddbroo, adswithcami and Lonely__MH 2133468463574528289. All returned a single post with no prompt, because xkit_thread shows only the author's chain and not other replies. xkit_read on RonRauwerda 2133936314450084259 and anujbhargava50 2136808167380238545.
