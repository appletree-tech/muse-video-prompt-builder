// Fixed English sentences the template engine inserts. Kept here so wording is
// reviewed in one place. Sources: research/analysis.md and the official guide.

import type { ReferenceRole } from './types'

/**
 * Per-role sentence that tells the model what a reference is for. `{ref}` = "Name from @ImageN";
 * `{subject}` = the first character's name, or "The person".
 */
export const REFERENCE_ROLE_SENTENCE: Record<ReferenceRole, string> = {
  character: 'Keep {ref} exactly as shown: face, hair, body, outfit and accessories stay the same throughout.',
  product: 'Keep {ref} exactly as shown: shape, scale, color, materials and printed lettering stay unchanged throughout.',
  place: 'The whole scene takes place in {ref}.',
  firstFrame: 'Open on {ref} as the exact first frame.',
  lastFrame: 'End on {ref} as the exact last frame.',
  screen: 'Use {ref} for the screen content only; it stays exactly as shown.',
  motion: '{subject} performs {ref}, following its moves, timing and body positions.',
  cameraMove: 'Copy the camera move and framing of {ref}; the people and the place come from this prompt and the image references.',
  // Audio is tied in elsewhere: a voice in its speaker's first line, a soundtrack on the last line.
  voice: '',
  soundtrack: '',
}

/** Line for the closing References list. `{tag}` = "@ImageN", `{name}` = reference name. */
export const REFERENCE_LIST_LINE: Record<ReferenceRole, string> = {
  character: '{tag}: {name}, identity and outfit.',
  product: '{tag}: {name}, product appearance.',
  place: '{tag}: {name}, the location.',
  firstFrame: '{tag}: the first frame.',
  lastFrame: '{tag}: the last frame.',
  screen: '{tag}: {name}, screen content only.',
  motion: '{tag}: {name}, motion only.',
  cameraMove: '{tag}: {name}, camera move and framing only.',
  voice: '{tag}: the voice of {name}.',
  soundtrack: '{tag}: {name}, the soundtrack, unchanged.',
}

/** First line of a speaker with a voice reference (official guide §4 pattern). */
export const VOICE_LINE = '{speaker} speaks with the voice of {tag} and says: "{line}"'
/** Audio copy, on its own final line (official guide §4 template). */
export const SOUNDTRACK_LINE = 'Use {tag} as the unchanged soundtrack.'

export const HIDE_SHEET_LAYOUT =
  'The reference sheets are for identity only; their grey background, multiple views and grid lines never appear on screen.'

export const CONTINUOUS_SHOT = 'one continuous shot with no cuts'

export const REALISM_BLOCK =
  'Real skin texture with visible pores and small imperfections, no beauty filter or smoothing. Irregular natural blinking, subtle micro-expressions, realistic weight shifts and anatomically correct hands. Hair and clothing move with natural weight and follow-through.'

export const DIALOGUE_RULE = 'Each line is spoken once, clearly, in the order written, by the person named.'

export const NO_SPEECH = 'No speech.'
export const NO_MUSIC = 'No music.'
/** "silentVideo" mode: generate without any audio. Phrased as what is heard, not as a production note. */
export const SILENT_VIDEO = 'Completely silent: no speech, no music, no sound effects.'

export const MUSIC_FROM_START = 'playing from the first frame to the last'

export const SYNC_CUTS_TO_BEAT = 'Cuts and key moves land on the beat of the music.'
/** Beat sync for a continuous shot, which has no cuts to land. */
export const SYNC_MOVES_TO_BEAT = 'Key moves land on the beat of the music.'

// On-screen text, official guide pattern: exact words in quotes, the surface they are
// on, lettering already printed, and the surfaces that stay blank. The engine closes
// each quoted line with a period unless the text already ends a sentence.
/** `{surface}`, `{text}`. */
export const ON_SCREEN_TEXT_LINE = '{surface} reads exactly "{text}"'
export const ON_SCREEN_TEXT_PRINTED =
  'All lettering is already printed before the shot begins and stays unchanged through every camera move.'
/** Text that appears partway, e.g. an end card (official product-ad cookbook). `{from}` = "9 seconds". */
export const ON_SCREEN_TEXT_TIMED = 'From about {from} in, {surface} shows exactly "{text}"'
export const ON_SCREEN_TEXT_TIMED_HOLD = 'The lettering on {surface} stays still and unchanged until the end.'
export const ON_SCREEN_TEXT_BLANK = 'Every other surface carries no writing.'
/** Products and screens already carry lettering of their own. `{names}` = "the can and the phone screen". */
export const ON_SCREEN_TEXT_BLANK_EXCEPT = 'Every other surface carries no writing, apart from the lettering already on {names}.'
/** Replaces the "no added text" exclusion when the user asked for on-screen text. */
export const NO_EXTRA_TEXT_WITH_OST = 'No titles or overlay text beyond the lettering described above.'

/**
 * "Flesh out" instruction: the user's chatbot adds scene-specific detail to the
 * skeleton prompt (see research/analysis.md: long high-engagement prompts are dense
 * with physical action, per-beat camera and sound, and scene-specific failure guards).
 * `{focus}` = use-case line from EXPAND_FOCUS, `{prompt}` = the built prompt.
 */
export const EXPAND_INSTRUCTION = `You are a director writing a final prompt for Meta's Muse Video 2 video model. Below is a structured draft. Expand it into a richer prompt by adding concrete, scene-specific detail.

Keep exactly as written:
- Every sentence of the draft. You may add detail around them, but do not delete or shorten any of them.
- The first line (length, aspect ratio, continuous shot, camera POV).
- Every @Image tag and the name attached to it, and the References list.
- Every quoted line of dialogue and on-screen text, with its speaker. Do not add, remove, reorder or translate any spoken line.
- The timeline timestamps and the order of events. If the draft has no timestamps, you may add them, spread evenly over the clip length.
- The Sound line's choices (music or no music, speech or no speech).

Add, for each timeline beat:
- Physical detail of the action: which hand, what the object is and how it moves, where the subject ends up. The pose at the end of one beat is the pose at the start of the next.
- What the camera does in that beat (framing, movement, what passes near the lens), consistent with the POV in the first line.
- The specific sounds heard in that beat.

Also:
- Name props and set details that make the place feel real and lived-in.
- Under a short "Avoid" line at the end, list only the failures this particular scene is likely to have (for example, liquid coming from the wrong place, a held prop vanishing, a second copy of the main character). Prefer describing the wanted state; keep this list short.
- Describe only what is seen and heard. No production notes or explanations.
- Do not introduce new characters who speak, new brands, or real people.
- {focus}

Reply with the final prompt only, in English, keeping the block structure, with no commentary.

Draft:
{prompt}`

/** Use-case guidance for the flesh-out instruction. Empty preset = generic line. */
export const EXPAND_FOCUS: Record<string, string> = {
  ugcTalkingHead:
    'This is a talking-to-camera clip: keep it under about 250 words. Add small natural behaviour, not choreography; over-directing makes the performance stiff.',
  productAd:
    'This is a product ad: describe the product precisely and keep it identical in every beat; give each beat one clear product moment.',
  danceTrend:
    'This is a dance/trend clip: describe each move precisely (arms, hands, feet, head), with natural weight shifts and hair and clothing follow-through.',
  animeMv:
    'This is an anime music video: give every beat dynamic camerawork synced to the music, strong key poses and clear contrast between fast and calm moments.',
  cinematicActing:
    'This is an acting scene: add the subject\u2019s small physical behaviour between lines (breath, eyes, hands), not extra dialogue.',
  default: 'Keep the detail proportional to the clip length: about 100 words per 10 seconds of a single shot is a good baseline.',
}

/** Template for the "refine with your own chatbot" instruction. `{prompt}` is replaced. */
export const REFINE_INSTRUCTION = `You are helping polish a prompt for Meta's Muse Video 2 video model.

Rules:
- Keep the user's own wording. Do not rewrite their sentences; only smooth the joins between blocks and fix grammar.
- Do not add new constraints, exclusions or details that are not already in the prompt.
- Keep every @Image tag and every quoted line of dialogue or on-screen text exactly as written.
- Keep the block order and the timeline timestamps.
- Describe only what is seen and heard; do not add production notes.
- Reply with the final prompt only, in English, with no commentary.

Prompt:
{prompt}`
