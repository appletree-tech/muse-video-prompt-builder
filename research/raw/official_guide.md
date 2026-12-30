# Muse Video 2 (`muse-video-2.0`): official prompting guidance

Collected from Meta's developer docs (dev.meta.ai). Third-party sources are marked **[3P]** and appear only where they add concrete structure advice.

## Sources

| Key | URL | What it is |
|---|---|---|
| **MV** | https://dev.meta.ai/docs/muse-video | Main Muse Video 2 guide (params, examples, safety) |
| **MG** | https://dev.meta.ai/docs/media-generation | Image + video overview |
| **SK** | https://dev.meta.ai/docs/skills/muse-video-2-guide.md | "Video generation skill: prompting best practices". This is Meta's official prompt guide. MV calls it "the model team's prompting best practices and a troubleshooting table". |
| **SC** | https://dev.meta.ai/docs/api-reference/videos/schemas | API schema (CreateVideoRequest, enums, limits) |
| **CV** | https://dev.meta.ai/docs/api-reference/videos/create-video | Create-video endpoint page |
| **MC** | https://dev.meta.ai/docs/muse-code/video-generation | Muse Code "Create videos" page |
| **CB1** | https://dev.meta.ai/docs/cookbook/keep-characters-on-model | Cookbook: 30 s multi-shot story with character sheets |
| **CB2** | https://dev.meta.ai/docs/cookbook/single-image-product-ad | Cookbook: 20 s one-shot product ad with keyframes |
| **CB3** | https://dev.meta.ai/docs/cookbook/animate-an-explainer | Cookbook: 20 s explainer from 4 stage keyframes |
| **OA** [3P] | https://openart.ai/blog/muse-video-2-prompt-guide/ | OpenArt tested guide (six-part formula, timed beats) |
| **FAL** [3P] | https://fal.ai/learn/tools/meta-muse-video-2-ugc-realism-prompting-guide | fal UGC/realism guide (five-block structure) |

I found no Meta blog post with prompting guidance. The official guidance is MV + SK + the cookbook recipes. The plain URL `https://dev.meta.ai/docs/skills/muse-video-2-guide` (no `.md`) also resolves (per search index). A Markdown copy of MV exists at `https://dev.meta.ai/docs/muse-video.md`.

---

## 1. Recommended prompt structure / ordering

**Official baseline**
- "Write it like a shot: who, where, what happens, and the camera. Put dialogue in quotes, word for word, with the speaker." (MV, `prompt` row of the parameters table)
- Muse Code's guidance for users: "Describe one scene: what happens, who is in it, the style, the camera and the mood. Add the length and shape if they matter." (MC)
- "One idea per clip. Keep each clip to a clear action or a short sequence of beats." (SK §2)
- "Keep the user's own wording. When you prompt for someone else, send their prompt as written rather than heavily rewriting it. Over-rewriting tends to make results worse." (SK §2). This matters for a prompt builder: it should add references and constraints *around* the user's text, not rewrite it. CB2 describes the same approach: "The rest keeps the brief's own words and order, with the references and constraints added around them."
- Describe only what is seen and heard. Production notes ("add a title card later", "narration goes here") get rendered into the video. (SK §1)

**Structure the official cookbook prompts actually use** (CB1, CB2, CB3; inferred from the verbatim prompts in §8)
1. Format/style line plus global audio rule (e.g. "Stop-motion animation of … No speech. No music. Only soft natural sounds: …"). CB2/CB3 instead open with length + shot type: "A 20-second ad …, in one continuous, fast-moving shot, no cuts, no speech."
2. Story paragraph with subjects named at first mention as "Name from @ImageN".
3. Optional "Shot by shot:" numbered list (CB1) or timed beats ("at about 8 seconds", "From 3 to 8 seconds …") (CB3).
4. On-screen text block: exact quoted words, which surface, "already printed before the shot begins and remains unchanged", and which surfaces stay blank.
5. Continuity block: sizes and wardrobe "in every shot".
6. `Sound:` line (CB2, CB3).
7. A closing `References:` list mapping each tag to its role (CB1, CB2, CB3; SK §3: "A short 'References' list can identify the images and their roles").
8. If copying audio, the audio-copy sentence goes **on its own final line** (SK §4).

**Continuations / cuts:** start the prompt with "Hard cut to …" for a new shot/location/time, or "Continue seamlessly …" / "Continue." for continuous action (SK §8, MV).

**[3P] tested structures**
- OA: six parts in order: Who, Where, What happens, Camera (start → move → end), Sound (wanted sounds, then exclusions), Look (light, style). OA measured about 100 words for one 10 s shot and about 40 more words per extra shot. OA template:
  ```
  A [length]-second shot [where] [time of day]. [Who: age, hair, clothes] [where they stand or sit].

  [What happens, in order, in one or two sentences.]

  Camera: [start], [movement], [end]. One continuous shot.

  Sound: [sound 1], [sound 2], [sound 3]. No music. No speech.

  Look: [light], [style].
  ```
- FAL: five blocks: genre line, look/texture, sound and dialogue rules, timestamped beats (five beats over 30 s, one quoted line each), ending line that lists exclusions (no captions, logos, UI).

## 2. Referencing input images / videos / audio

- Tags are `@Image1`, `@Video1`, `@Audio1`. They are **case-sensitive** and each media type counts from 1 in array order (MV, SC). They are **not** "Image 1" or "[Image 1]".
- Say what each reference is for: "the man from @Image1", "the voice of @Audio1", "the camera move of @Video1". "The model works out each reference's role from these words." (SK §1)
- At first mention write "Name from @ImageN" (e.g. "Maya from @Image1"), then use the name. Prefer named subjects to bare tags used as nouns ("@Image1 pours tea"). (SK §3)
- A tag for media you didn't attach (e.g. `@Image3` with 2 images) returns **400** naming `prompt` before any work starts. "Media that no tag names is still used, in array order." (MV, SC)
- **previous_video naming:** MV and SK both say to call it **"the previous video"** in the prompt and that `@Video` tags name only `reference_videos`. The schema (SC) says instead: "previous_video is the next video after reference_videos, so it is @Video1 when there are no reference videos." The two official sources conflict. Following MV/SK ("the previous video") is safest for a builder, and the builder should never emit a `@Video` tag that points at previous_video.
- **Limits** (MV, SC):
  - `reference_images`: up to **20** (schema: "At most 20 by default; some models allow fewer"). JPEG, PNG, GIF, WebP, ICO; each ≤ 50,000,000 bytes; each side 16–16,384 px. "Each image also takes room in the render, so a long duration allows fewer images; the error names the most this request can take." (SC)
  - `reference_videos`: up to **5**; MP4/MOV, exactly 24 fps, exactly one of the output sizes, ≥ 4 s, no rotation metadata. All input video including `previous_video` ≤ **30 s total**. ≤ 50 MiB by URL, ≤ 192 MiB by file_id, ≤ 640 MiB in all.
  - `reference_audios`: up to **5**; MP3, WAV, OGG, FLAC, M4A; ≤ 128 MiB total. WAV is recommended.
  - `previous_video`: does not count toward the 5-video cap but counts toward the 30 s total. It must be the exact output size for the requested ratio, at 24 fps.
- Practical count guidance (SK §3): with fine details, aim for about **10 or fewer** distinct-subject references. Above about 12 people, faces and accessories drift. Around 15 or more people, check for missing or duplicated people. Character sheets and keyframes all count toward the image limit.
- Reference roles (SK §3):
  - Character/product sheets beat single photos (front, side, back, plus close-ups).
  - Place image: "The whole scene takes place in @Image4". Without this the place can appear as a poster or a screen.
  - Keyframes: "Open on @Image1", "ending on @Image3", "Shot 2 opens on @Image4"; intermediate states get target times.
  - Reference video role: "Shot 2 recreates the setting, framing and camera move of @Video2".
  - Layout images: call them "a layout" and ask for photorealism. Avoid the words "Blender", "render", "mannequin", "placeholder".
  - Non-human characters need an explicit size ("a 3.5-foot living character"). Avoid "plush", "toy" or "small" unless you mean them.
  - Images outweigh contradictory text.
- Voice binding: `Maya from @Image1 speaks with the voice of @Audio1 and says, "Welcome back."` (SK §4)

## 3. Dialogue, sound effects, music; preventing music/captions

- **Dialogue:** "Put dialogue in quotes, word for word, with the speaker." (MV). "Put spoken lines in quotes and say who speaks them. Each line should appear exactly once in the prompt." (SK §2)
- Official examples use inline attribution, not script-style labels: `A trucker slams his plate down: "I said no onions."` and `says, in the voice from @Audio1: "The storm is coming, and the lamp must stay lit."` (MV)
- **Timestamps** for lip sync: list lines/lyrics with times (e.g. "0.0–2.4 s: …"). This helps assign speakers in multi-speaker or multi-shot scenes and helps lip sync. If lip sync is off, "Write the lines in the prompt with timestamps." (SK §4, §10)
- **No speech:** "Characters may speak even when the prompt contains no dialogue. If you want no speech, say 'no speech'." (SK §1)
- **No music:** say "no music". "It is still sometimes ignored, so when silence matters, replace the audio track in post-production." (SK §1). [3P] OA: "No music" held in 13 of 14 clips.
- "Only add these constraints when you actually want them. Don't fill a prompt with restrictions you don't need." (SK §1)
- **Sound effects:** name them explicitly, e.g. "Only soft natural sounds: wind, crunching snow, a door bell, a kettle and tea pouring." (CB1) or "Sound: upbeat instrumental music, rushing air, and the big splash. No speech." (CB2). [3P] OA: a single quiet sound inside a long 30 s prompt (a door bell) never played.
- **Music across clips:** melody and tempo may not carry over on continuation. For one score, ask for no music and replace or add the score in post. (MV, MC, SK §8)
- **Voice cloning:** skip voice adjectives ("deep baritone"); the model follows the adjectives instead of the reference. Voice clips of 10–12 s work best. For similar voices, use one speaker per clip. (SK §4)
- **Audio copy:** put one of these on its own final line (SK §4):
  ```text
  Copy the audio from {source} exactly without any changes.
  Copy the audio from {source} as is.
  Keep the audio from {source} unchanged.
  Preserve the audio from {source} unchanged.
  Keep {source}'s original audio unchanged.
  Preserve {source}'s original audio unchanged.
  Use {source} as the unaltered soundtrack.
  Use {source} as the unchanged soundtrack.
  ```
  `{source}` = `@AudioN` or `@VideoN`. Choose one soundtrack only. Audio copy is **not allowed with `previous_video`**; naming one fails the job with `invalid_request` (MV).
- **Edits regenerate audio** unless you ask to keep it ("Keep @Video1's original audio unchanged.") (MV).
- **Captions/subtitles:** Meta has no dedicated "no captions" instruction. For on-screen text in general: "Name the surfaces that should stay blank if you want no other writing" (SK §1); the cookbook prompts say e.g. "The window glass and the walls are blank." / "The trees, water and sky carry no other writing." To remove burned-in subtitles from a source video, do it "through the prompt rather than blurring them out beforehand" (SK §5). [3P] FAL and OA end prompts with lines such as "No subtitles, captions, text, logos or narration."
- **On-screen text:** write exact words in quotes, say which surface each is on, give reading order and line breaks, and say the lettering is already printed and stays unchanged through camera moves. Example (SK §1):
  ```text
  The sign reads exactly "TODAY'S SPECIAL: TOMATO SOUP $8". All lettering is already printed before the shot begins and remains unchanged as the camera tilts down and back up.
  ```
  With a reference, put this in front: `Use @Image1 for the sign's layout and existing lettering.`

## 4. Camera, lens, lighting, style vocabulary

Meta publishes **no formal vocabulary list** and no lens or focal-length guidance. These are the official rules plus phrases that appear in official prompts:
- "Ask for camera behavior that fits the action. A 'static camera' on a fast sprint rarely works. Big motion and fast camera moves cost fine detail." (SK §2)
- Unbroken take: "one continuous shot, no cuts" (SK §2, §10). Keyframe example uses "fixed camera … No cuts." (SK §3)
- Cuts: "Hard cut to …"; continuity: "Continue seamlessly …" (SK §8)
- Dark looks: "the model tends to add fill light. To lock a dark or high-contrast look, make a keyframe with an image model and use it as a reference." (SK §2)
- Phrases used in official prompts:
  - Shot types: "Wide shot", "Close shot of the door", "close up, the camera slightly above … looking down a little" (CB1, CB2).
  - Camera behavior: "locked-off static camera" (CB3). "The camera pulls away and flies low and fast", "rushing in close", "the camera settles" (CB2). "Low tracking shot" (MC). "Keep the camera move." (MV edit example).
  - Light: "warm light" (MC), "pink and gold light" at dawn (CB1), "Bright, clear late-morning sunlight filters through the leaves" (CB2 keyframe).
  - Style: "Stop-motion animation of handmade felt puppets on a miniature set, with the slightly stepped motion …" (CB1); "hand-painted watercolor" restyle (MV, MC); "Realistic, softly lit cutaway-diagram style" (CB3 image).
- Positioning: give explicit positions and actions, or everyone stands in a row (SK §10).
- [3P] OA: describe the camera as start, movement, end ("medium shot from the side, moving slowly closer, ending on the loaves"). FAL's feature-film template opens each beat with a camera setup ("Cut to a long lens close-up on…").

## 5. Negative instructions

- The API has **no negative-prompt field** (CreateVideoRequest fields: model, prompt, reference_images, reference_videos, reference_audios, previous_video, duration, resolution, ratio, moderation, safety_identifier). "A field this body does not define returns 400 naming the field." (SC)
- Exclusions go in the prompt, but Meta advises: "Prefer positive phrasing. Describe what you want rather than what you don't ('in a blue suit' rather than 'not in her scrubs'). Naming an unwanted item can make it appear." (SK §1)
- Short, standard exclusions are fine and are used officially: "No speech.", "No music.", "No cuts.", "no speech" (SK, CB1–3, MV).
- In edits, do not stack preservation demands ("preserve 100%, ONLY change X"). They can return an unchanged copy. (SK §5)
- Restyle edits: say "restyle @Video1, do not continue it". (SK §5)

## 6. Duration, aspect ratios, resolution, multi-shot, prompt length

- **Duration:** whole seconds **4–30**, default **10** (MV, SC). The schema also allows `"auto"` on models that support it; otherwise it returns 400 `unsupported_value`. MV lists only 4–30 for muse-video-2.0, so treat `auto` as unconfirmed.
- **Sweet spot:** about 10 s for quality and prompt-following; quality holds up well to about 20 s (SK §1, §9). SK §9 table:
  - Up to ~12 s: one take.
  - ~13–20 s with no dialogue: one take.
  - ~13–20 s with dialogue: one take works, but splitting gives each generation fewer lines to get right.
  - Over ~20 s: split into segments of about 20 s or less (about 10 s when the scene has many beats).
  - The cookbook nonetheless makes a 30 s, 5-shot story in one take (CB1).
- Clips of about 20 s or more can add a jump cut; ask for "one continuous shot, no cuts" (SK §2).
- **Aspect ratios:** `16:9` (default), **`9:16` supported**, `4:3`, `3:4`, `1:1`, `21:9` (MV, MC). The schema enum also includes `auto`. Keep the ratio the same across a sequence.
- **Resolution:** `720p` only. Output sizes (MV):
  - 16:9 → 1280x720
  - 9:16 → 720x1280
  - 4:3 → 960x720
  - 3:4 → 720x960
  - 1:1 → 720x720
  - 21:9 → 1680x720

  Output is MP4, H.264, 24 fps, with AAC audio.
- **Multi-shot in one clip: supported.** MC says "each clip is one shot", yet the cookbook uses a "Shot by shot:" numbered list of 5 shots in one 30 s request (CB1), and SK §3 recommends "Shot 2 opens on @Image4" for sequences with cuts.
  - Quick cuts: at about 1.5 s per shot, aim for about 16 or fewer shots per request (SK §9).
  - Previs shots should each hold about 3 s or more; very quick cuts are often skipped (SK §7).
  - [3P] OA: time ranges work as cut points; 8 of 9 timed cuts landed within 1 s of the written time.
- **Longer than 30 s:** chain continuations with `previous_video` (MV). Pass character references on every clip (SK §8).
- **Prompt length:** 1–**32,000** characters; a whitespace-only prompt returns 400 (SC). [3P] FAL lists 10,000 characters on fal's endpoints, which is a platform-specific limit.

## 7. API request parameters (for a prompt builder)

`POST https://api.meta.ai/v1/videos`, JSON body (multipart is rejected, so the OpenAI SDK `videos.create` does not work). Bearer API key. (MV, CV, SC)

| Field | Type / enum | Notes |
|---|---|---|
| `model` | string, required | `"muse-video-2.0"` |
| `prompt` | string, required | 1–32,000 chars; `@ImageN` / `@VideoN` / `@AudioN` tags |
| `reference_images` | array of `{image_url}` or `{file_id}` (exactly one) | ≤ 20; image_url = http(s) or base64 data URL |
| `reference_videos` | array of `{video_url}` / `{file_id}` / `{video_id}` | ≤ 5; 24 fps, exact output size, ≥ 4 s |
| `reference_audios` | array of `{audio_url}` / `{file_id}` | ≤ 5; ≤ 128 MiB total |
| `previous_video` | one of `{video_url}` / `{file_id}` / `{video_id}` | continue from last frame; must be < 65 s |
| `duration` | integer 4–30 (or `"auto"` where supported) | default 10 |
| `ratio` | `"16:9"` \| `"9:16"` \| `"4:3"` \| `"3:4"` \| `"1:1"` \| `"21:9"` \| `"auto"` | default `"16:9"` |
| `resolution` | `"720p"` | only value |
| `moderation` | `"low"` \| `"auto"` | per-model support; unsupported → 400 |
| `safety_identifier` | string ≤ 64 | hashed end-user ID |

- The response fields are `id`, `status` (`queued` \| `in_progress` \| `completed` \| `failed`), `progress` (0 or 100), `size`, `seconds` (string), and `error{code, message, retryable, block_reasons}`.
- Download from `GET /v1/videos/{id}/content`. Poll every 10–20 s. A render takes 1–4 min. Output is kept 30 days.
- Wrong field names return 400 with a hint (e.g. `seconds` → use `duration`).
- Safety: A-list celebrities, national politicians and iconic studio characters are blocked by name or by image (`content_policy_violation`, `block_reasons` such as `known_entity`, `known_character`). The same prompt can pass on one run and fail on another. (MV)

## 8. Official example prompts (verbatim)

MV, create:
```text
Night, a roadside diner. A trucker slams his plate down: "I said no onions."
```
MV, safety identifier example:
```text
A lighthouse keeper climbs the spiral stairs at dawn, lantern in hand.
```
MV, reference images:
```text
The detective cat from @Image1 walks into the bar from @Image2 and orders a milk.
```
MV, continue (with `previous_video`):
```text
Continue. The cook from @Image1 walks out of the kitchen, wiping his hands: "Then order something else."
```
MV, edit:
```text
Restyle @Video1 as a hand-painted watercolor. Keep the camera move.
```
MV, voice:
```text
The robot from @Image1 stands on a lighthouse balcony at dusk and says, in the voice from @Audio1: "The storm is coming, and the lamp must stay lit." No music.
```
MC, user requests to Muse Code (natural-language briefs, not raw API prompts):
```text
Make a 10-second clip of a golden retriever chasing a frisbee along a beach at sunset. Low tracking shot, warm light, the sound of waves.
```
```text
Make a 6-second clip of the robot in assets/robot.png on a lighthouse balcony, saying "The storm is coming" in the voice from audio/narrator.wav. No music.
```
```text
Continue the beach clip: the dog drops the frisbee at its owner's feet and the camera pulls back to show the whole beach.
```
SK §3, keyframes (start/middle/end). SK notes this is illustrative and "not a verified recipe":
```text
10-second continuous shot, fixed camera. Open on @Image1 with the vessel
empty. Liquid flows steadily, reaching the half-full state in @Image2
around 5 seconds and ending on @Image3 with the vessel full. Keep the
vessel and background consistent. No cuts.
```
SK §4, voice binding:
```text
Maya from @Image1 speaks with the voice of @Audio1 and says, "Welcome back."
```
CB1, 30 s story, 2 character sheets, `duration: 30`, `ratio: "16:9"`:
```text
Stop-motion animation of handmade felt puppets on a miniature set, with the slightly stepped motion and the tactile felt and knit textures of real stop-motion. No speech. No music. Only soft natural sounds: wind, crunching snow, a door bell, a kettle and tea pouring.

Pip from @Image1, a felt hedgehog puppet in a mustard knitted scarf, opens a tiny tea shop on a snowy street at dawn. The sign above the door reads "PIP'S TEA", and Pip turns the door sign to "OPEN". Pip spots Wren from @Image2, a felt sparrow puppet in a red bobble hat, on the frosty window ledge, brings it inside and pours it the first cup of the day.

Shot by shot:
1. Wide shot of a snowy miniature street at dawn, pink and gold light, snow falling gently. The tiny tea shop has a green wooden door with a glass pane, a frosty front window with a snowy ledge, and a painted wooden sign above the door that reads exactly "PIP'S TEA". Pip opens the door from inside and steps onto the doorstep.
2. Close shot of the door: a small sign hanging on the door reads "CLOSED". Pip turns it around so that it reads "OPEN".
3. Pip looks along the shopfront and spots Wren, sitting on the frosty window ledge, fluffed up against the cold.
4. Pip gently scoops Wren up in both paws and carries it inside through the door.
5. Inside the warm, cozy tea shop, Wren sits on the wooden counter next to a tiny teacup. Pip lifts a small teapot and pours steaming tea into the cup, the first cup of the day. Wren looks up at Pip.

All lettering is already painted before the first shot and stays unchanged through every camera move: the sign above the door reads exactly "PIP'S TEA" on one line, and the door sign reads exactly "OPEN" after Pip turns it. The window glass and the walls are blank.

Pip is about 20 cm (8 inches) tall and Wren about 10 cm (4 inches) tall. Pip wears the mustard knitted scarf and Wren wears the red bobble hat in every shot.

References:
@Image1: character sheet of Pip, the felt hedgehog puppet.
@Image2: character sheet of Wren, the felt sparrow puppet.
```
CB1, 8 s continuation (`previous_video` + same 2 sheets):
```text
Hard cut to inside the warm, cozy tea shop, after Pip has carried Wren in through the door in the previous video. Wren from @Image2, a felt sparrow puppet in a red bobble hat, sits on the wooden counter next to a tiny teacup. Pip from @Image1, a felt hedgehog puppet in a mustard knitted scarf, lifts a small teapot and pours steaming tea into the cup, the first cup of the day. Wren looks up at Pip.

Stop-motion animation of handmade felt puppets on a miniature set, with the slightly stepped motion and the tactile felt and knit textures of real stop-motion. No speech. No music. Only soft natural sounds: a kettle and tea pouring.

Pip is about 20 cm (8 inches) tall and Wren about 10 cm (4 inches) tall. Pip wears the mustard knitted scarf and Wren wears the red bobble hat in every shot.

References:
@Image1: character sheet of Pip, the felt hedgehog puppet.
@Image2: character sheet of Wren, the felt sparrow puppet.
```
CB2, 20 s product ad, 4 references (photo, sheet, first frame, end card):
```text
A 20-second ad for BRIGHTWATER sparkling water, in one continuous, fast-moving shot, no cuts, no speech. Start on the can from @Image1 among yuzu fruit on a sunlit branch, exactly as in the first frame @Image3. The camera pulls away and flies low and fast through the sunlit yuzu orchard, racing between the trees, and out over a turquoise pool, skimming just above the glittering water toward a second can of the same drink standing still on the stone edge of the pool, visible ahead as the camera approaches. The camera lands on that can, rushing in close to it, as a big splash of pool water erupts high behind and around it, sparkling droplets flying through the sunlight. Then the camera settles, and in the last three seconds it finishes on the end card from @Image4: the can standing at the pool's edge on the right, and on the left, over the turquoise water, large white bold condensed capitals reading exactly "BRIGHTWATER" with the line "Bright by nature." in smaller white type directly below it. The end card lettering stays still and unchanged until the end. The trees, water and sky carry no other writing.

Keep the can exactly as in @Image1 and @Image2 throughout: a tall slim pale butter-yellow matte can beaded with water droplets, a silver lid with a pull tab, a silver base, a white wave logo, "BRIGHTWATER" in white bold condensed capitals and "YUZU SPARKLING" in green capitals between two short green lines below it. The lettering on the can reads exactly "BRIGHTWATER" and "YUZU SPARKLING" and stays unchanged through the camera moves and the splash.

Sound: upbeat instrumental music, rushing air, and the big splash. No speech.

References: @Image1 is the product photo of the can; @Image2 shows the same can from three angles; @Image3 is the first frame; @Image4 is the final end card frame.
```
CB3, 20 s explainer, 4 stage keyframes (timed states):
```text
A 20-second split-screen explainer animation with no speech and no music, one continuous shot with no cuts and a locked-off static camera. It animates between the four stage drawings in order: it starts exactly on the stage drawing in @Image1, passes through the stage drawing in @Image2 at about 8 seconds and the stage drawing in @Image3 at about 15 seconds, and ends on the stage drawing in @Image4. All four drawings show the same scene: a cutaway aluminum moka pot on a gas burner in the left half and a glass siphon coffee maker on a gas burner in the right half, divided by a thin vertical white line, on a plain light warm-gray background. The devices, the burners, the layout and the labels stay exactly as drawn; only the liquids, the bubbles and the right burner's flame change.

Left, moka pot: the left burner under the moka pot keeps burning with blue flames from the first frame to the last. From 0 to 3 seconds the water in the bottom water chamber heats and small bubbles form. From 3 seconds, steam pressure pushes the water up through the coffee and the central column into the top chamber: the water goes up the filter basket's tube and through the ground coffee, which stays packed in the filter basket and darkens, and dark brown coffee bubbles out of the side opening near the top of the hollow central column and runs down into the top collecting chamber. The water level in the bottom water chamber falls steadily: about one third full at 8 seconds, a shallow layer at 15 seconds, a thin layer over the bare floor at 20 seconds. At the same time the coffee level in the top collecting chamber rises steadily: about one third full at 8 seconds, about half full at 15 seconds and about 60 percent full at 20 seconds, with the top of the column always standing above the coffee. Throughout the clip the water in the bottom chamber only goes down and the coffee in the top chamber only goes up.

Right, siphon: from 0 to 3 seconds the water in the lower flask heats over the blue flame and starts to bubble. From 3 to 8 seconds the water rises up through the glass tube into the upper funnel, the level in the lower flask falling as the funnel fills, and the water soaks the ground coffee and turns dark brown. From 8 to 12 seconds the coffee brews in the upper funnel, gently bubbling under a light-brown foam, while a shallow layer of water stays in the flask below the end of the tube. At 12 seconds the right burner under the siphon switches off and its blue flame goes out; it is the only burner that goes out. From 12 to 20 seconds the coffee is pulled back down through the glass filter and the tube into the lower flask: the level in the upper funnel sinks while dark brown coffee streams out of the bottom end of the tube and the lower flask fills up, leaving a low dome of spent coffee grounds on the glass filter.

Labels: six labels in dark-gray sans-serif type with thin leader lines, already printed on the background before the shot begins and unchanged throughout. On the left, from top to bottom, they read exactly "Collecting chamber", "Filter basket" and "Water chamber"; on the right, from top to bottom, "Upper funnel", "Glass filter" and "Lower flask". The background, the devices and the burners carry no other writing.

Sound: only the soft hiss of the gas flames, the bubbling and gurgling of the liquids, and a click as the right burner switches off. No speech, no music.

References: @Image1 is stage 1 and the first frame; @Image2 is stage 2, at about 8 seconds; @Image3 is stage 3, at about 15 seconds; @Image4 is stage 4 and the last frame.
```
(The source pages run paragraphs together; I restored the paragraph breaks at sentence boundaries. CB3's 5 s continuation prompt, which begins "Continue the previous video as one continuous shot with no cuts…", is on the same page.)

## 9. Common mistakes / tips

Each item is from SK §1–§10 unless another source is given.
- Don't judge a prompt from one take. Results and refusals vary per run, and retrying a refusal can help.
- Production notes in the prompt get rendered into the video.
- Writing negatives ("not in her scrubs") can summon the unwanted item; describe the wanted state instead.
- Over-rewriting the user's prompt makes results worse.
- Unspecified on-screen text gets invented or smudged. Quote exact words.
- Characters talk unprompted. Add "no speech".
- A static camera on fast action rarely works. Fast moves cost detail.
- Dark scenes get fill light. Lock the look with an image keyframe.
- Props vanish and damage resets in action scenes. Name held props, restate changes per shot, and use short shots.
- Everyone stands in a row. Give explicit positions.
- A place appears on a poster or screen. Assign it as the setting.
- Mannequin-like people come from "render/mannequin/placeholder/Blender" wording.
- Voice adjectives override a voice reference. Use 10–12 s voice clips.
- Without scripted words, the model may repeat the voice sample's words.
- An edit returns an unchanged copy when the prompt stacks "preserve 100%" wording.
- An edit continues the clip instead of restyling it. Say "restyle @Video1, do not continue it".
- Faces, outfits and voices drift across extensions. Pass character references on every clip and keep the ratio fixed.
- Plan the whole scene before clip 1 (if scene 2 is "he eats", scene 1 needs food on the table).
- Don't attach the previous clip's last frame as an image on a continuous join.
- Motion transfer: generate up to about 4 takes and keep the prompt short.
- Edits work better on whole-clip changes (time of day, weather, outfit) than on precise changes to one moment (MC).
- Character identity is consistent "but not always exactly"; voice quality varies (MV).
- [3P] OA: the model adds unrequested wardrobe and set details. The same text prompt gives a different-looking person across clips, so use a reference image for recurring people. Short lines (about 5 words in about 2.5 s) lip-synced word for word.
- [3P] FAL: "Say each quoted line just ONCE in its allotted interval, in order" and "Start talking immediately" reduce repeated or late lines in long dialogue clips.
