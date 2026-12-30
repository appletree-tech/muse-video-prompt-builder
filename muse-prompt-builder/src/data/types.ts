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

export const DURATION_MIN = 4
export const DURATION_MAX = 30
export const DURATION_DEFAULT = 10
/** Official guide: dialogue clips longer than this are safer split. */
export const DIALOGUE_SPLIT_WARN_SECONDS = 20
/** Official limit on reference images per request. */
export const MAX_REFERENCE_IMAGES = 20

export type PovId = 'selfie' | 'proppedPhone' | 'friendFilming' | 'firstPerson' | 'cinematic'
export const PHONE_POVS: PovId[] = ['selfie', 'proppedPhone', 'friendFilming', 'firstPerson']

export type ReferenceRole = 'character' | 'product' | 'place' | 'firstFrame' | 'lastFrame' | 'screen'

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
