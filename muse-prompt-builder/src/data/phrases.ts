// Fixed English sentences the template engine inserts. Kept here so wording is
// reviewed in one place. Sources: research/analysis.md and the official guide.

import type { PresetId, ReferenceRole } from './types'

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

const PRESERVE_MEDIA = 'Keep every @Image, @Video and @Audio tag exactly as written, with its number, name, role and speaker binding. Keep the References list if present. If a soundtrack copy line is present, keep it unchanged on its own final line.'

const OUTPUT_LANGUAGE = 'Write general scene directions in English, translating them as needed. Preserve proper names, reference tags, dialogue and on-screen text verbatim, including spacing, line breaks and order.'

export const EXPAND_INSTRUCTION = `You are editing a draft for Meta's Muse Video 2. Make the action, framing and timing concrete where needed.

- Keep the meaning of all draft sentences. Add compatible detail only. Do not delete or shorten any of them.
- Preserve the format, camera choices, shot continuity, timestamps, order, pauses and ending.
- ${PRESERVE_MEDIA}
- Preserve quoted words, spacing, speaker, language, delivery and text placement. Do not add, remove, reorder or translate any spoken line.
- Clarify a necessary prop or set detail only when the action depends on it. Preserve continuity.
{guidance}
- Describe only what is visible or audible. Do not add brands, people or production notes.
- Only for a specific likely scene failure, add a short "Avoid" line before the reference list or final soundtrack line.

${OUTPUT_LANGUAGE} Return only the final prompt in the same block order.

Draft:
{prompt}`

export const EXPAND_FOCUS: Record<PresetId, string> = {
  ugcTalkingHead: 'For a talking head, let a small visible action carry the point and keep reactions conversational.',
  productAd: 'For a product shot, make the visible change and its result easy to see. Leave room for any requested copy.',
  danceTrend: 'For a dance, clarify the key pose and how weight transfers to the next move.',
  animeMv: 'For anime, keep the character consistent. Keep key poses and the last image readable within the chosen rhythm.',
  cinematicActing: 'For acting, let a glance or a pause reveal the emotional change. Leave room for silence.',
}

/** Template for the "refine with your own chatbot" instruction. `{prompt}` is replaced. */
export const REFINE_INSTRUCTION = `You are helping polish a prompt for Meta's Muse Video 2 video model.

Rules:
- Keep the meaning of the user's directions. Smooth the joins between blocks and fix grammar.
- Do not add new constraints, exclusions or details that are not already in the prompt.
- ${PRESERVE_MEDIA}
- Keep quoted dialogue and on-screen text verbatim, including spacing. Preserve audio choices and pauses.
- Keep the block order and the timeline timestamps.
- Describe only what is seen and heard; do not add production notes.
- ${OUTPUT_LANGUAGE} Return only the final prompt.

Prompt:
{prompt}`
