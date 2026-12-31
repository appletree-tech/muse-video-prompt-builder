// Data model for the Muse Video 2 prompt builder.
// Option ids are stable keys; `prompt` is the English text the template engine emits.

export type Locale = 'ko' | 'en'
export type Localized = Record<Locale, string>

export interface Option {
  id: string
  label: Localized
  /** English phrase inserted into the prompt. */
  prompt: string
  /** If set, the option only applies to these shooting POVs (camera vocabulary differs). */
  povs?: PovId[]
}

export const RATIOS = ['9:16', '16:9', '1:1', '4:3', '3:4', '21:9'] as const
export type Ratio = (typeof RATIOS)[number]
/** 720p output size per ratio (official docs); reference videos must match it exactly. */
export const OUTPUT_SIZES: Record<Ratio, string> = {
  '9:16': '720×1280',
  '16:9': '1280×720',
  '1:1': '720×720',
  '4:3': '960×720',
  '3:4': '720×960',
  '21:9': '1680×720',
}

export const DURATION_MIN = 4
export const DURATION_MAX = 30
export const DURATION_DEFAULT = 10
/** Official guide: dialogue clips longer than this are safer split. */
export const DIALOGUE_SPLIT_WARN_SECONDS = 20
/** Official limit on reference images per request. */
export const MAX_REFERENCE_IMAGES = 20
/** Official limit on reference videos per request. */
export const MAX_REFERENCE_VIDEOS = 5
/** Official limit on reference audio clips per request. */
export const MAX_REFERENCE_AUDIOS = 5
/** With a motion reference the guide advises a short prompt (and several takes). */
export const MOTION_PROMPT_MAX_WORDS = 120
/** Official guide: past about 20 s, clips are steadier split, with or without dialogue. */
export const LONG_CLIP_SPLIT_SECONDS = 20
/** Official guide: aim for about this many distinct subjects or fewer when details matter. */
export const MANY_REFERENCES = 10
/** Public prompt study: talking-head prompts past about this many words stiffen the acting. */
export const TALKING_HEAD_MAX_WORDS = 250

/**
 * Speaking rates used to estimate how long a line takes to say. Estimates from
 * typical conversational speed; the OpenArt test lip-synced about 5 words in
 * about 2.5 s. Only used for an advisory warning.
 */
export const SPEECH_RATE = {
  hangulSyllablesPerSecond: 6.5,
  kanaPerSecond: 7.5,
  hanPerSecond: 4.5,
  latinWordsPerSecond: 2.5,
} as const
/** A line is flagged when it needs more than this share of its beat, and at least LINE_OVERRUN_SECONDS more. */
export const LINE_OVERRUN_RATIO = 1.25
export const LINE_OVERRUN_SECONDS = 0.5

export type PovId = 'selfie' | 'proppedPhone' | 'friendFilming' | 'firstPerson' | 'cinematic'
export const PHONE_POVS: PovId[] = ['selfie', 'proppedPhone', 'friendFilming', 'firstPerson']

export type ReferenceRole =
  | 'character'
  | 'product'
  | 'place'
  | 'firstFrame'
  | 'lastFrame'
  | 'screen'
  | 'motion'
  | 'cameraMove'
  | 'voice'
  | 'soundtrack'
/** Media type of a reference; each kind has its own @tag count (@Image1, @Video1, @Audio1). */
export type ReferenceKind = 'image' | 'video' | 'audio'

export interface ReferenceItem {
  id: string
  role: ReferenceRole
  /** Name used in the prompt, e.g. "Mina" -> "Mina from @Image1". */
  name: string
  /** Optional free-text supplement, e.g. "wearing a red cap today". Output as written. */
  note: string
}

export interface Beat {
  id: string
  start: number
  end: number
  action: string
  expression: string
  speaker: string
  line: string
  /** UI-only placeholder hint from a preset. Never emitted into the prompt. */
  hint?: Localized
}

export interface OnScreenText {
  id: string
  /** Exact words, emitted in quotes. */
  text: string
  /** Where it appears, e.g. "the phone screen", "the can label". */
  surface: string
  /** Second it appears at, e.g. an end card. null (or 0) = already printed when the shot begins. */
  from: number | null
}

export type MusicMode = 'music' | 'none' | 'silentVideo'
export type OutputMode = 'concise' | 'detailed'

export interface FormState {
  presetId: PresetId | null
  format: {
    ratio: Ratio
    duration: number
    continuous: boolean
  }
  /** One or two sentences: what moment this is. Free text, emitted as written. */
  situation: string
  references: ReferenceItem[]
  /** Add the sentence that stops character sheets / grids from appearing on screen. */
  hideSheetLayout: boolean
  scene: {
    location: string
    timeOfDay: string | null
    weather: string | null
    lighting: string | null
    colorTemp: string | null
    mood: string | null
  }
  pov: PovId
  camera: {
    shotSize: string | null
    angle: string | null
    movement: string | null
    lens: string | null
    phoneTexture: string[]
  }
  style: {
    visual: string | null
    color: string | null
    texture: string | null
  }
  timeline: Beat[]
  performance: {
    emotion: string
    delivery: string[]
    tone: string | null
  }
  voice: {
    language: string | null
    description: string
  }
  realism: boolean
  onScreenText: OnScreenText[]
  audio: {
    sfx: string
    musicMode: MusicMode
    genre: string | null
    bpm: number | null
    musicMood: string
    syncCutsToBeat: boolean
    /** Music starts on the first frame (no intro gap). Validation run D: an unprompted intro felt awkward. */
    musicFromStart: boolean
  }
  ending: string | null
  exclusions: {
    standard: string[]
    custom: string
  }
  outputMode: OutputMode
}

export type PresetId = 'ugcTalkingHead' | 'productAd' | 'danceTrend' | 'animeMv' | 'cinematicActing'

/** Beat skeleton a preset lays out; text fields start empty, hints guide the user. */
export interface BeatTemplate {
  start: number
  end: number
  hint: Localized
}

export interface Preset {
  id: PresetId
  label: Localized
  description: Localized
  /** Values merged over the empty form state. */
  values: Omit<Partial<FormState>, 'timeline' | 'presetId' | 'onScreenText'> & {
    format: FormState['format']
    /** Pre-laid rows (text usually empty, so nothing is emitted until filled); ids come from applyPreset. */
    onScreenText?: Omit<OnScreenText, 'id'>[]
  }
  timeline: BeatTemplate[]
  /**
   * Show the flesh-out instruction as the recommended next step.
   * Validation (docs/validation-results.md): it helped clearly on the anime MV run,
   * barely on the talking-head run.
   */
  recommendExpand: boolean
  /** Form groups shown expanded; the rest start collapsed. */
  openGroups: FormGroupId[]
}

export type FormGroupId =
  | 'format'
  | 'situation'
  | 'references'
  | 'scene'
  | 'pov'
  | 'camera'
  | 'style'
  | 'timeline'
  | 'performance'
  | 'voice'
  | 'realism'
  | 'onScreenText'
  | 'audio'
  | 'ending'
  | 'exclusions'
  | 'output'
