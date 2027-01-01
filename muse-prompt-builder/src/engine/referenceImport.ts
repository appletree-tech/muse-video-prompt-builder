import { CATALOGS, REFERENCE_ROLES, resolveDelivery, type CatalogKey } from '../data/options'
import { PRESETS } from '../data/presets'
import { DURATION_MIN, DURATION_MAX, RATIOS, MAX_REFERENCE_IMAGES, MAX_REFERENCE_VIDEOS, MAX_REFERENCE_AUDIOS, type FormState } from '../data/types'
import { MAX_SHARE_JSON_BYTES, MAX_SHARE_TEXT, sanitizeState } from './share'

/** Portable, versioned contract for analysis tools. Catalog IDs come from the live app. */
export const REFERENCE_IMPORT_VERSION = 1
export const MAX_REFERENCE_IMPORT_BYTES = MAX_SHARE_JSON_BYTES
type Schema = {
  description: string
  type?: 'object' | 'array' | 'string' | 'boolean' | 'integer' | 'number' | 'null' | Array<'number' | 'null'>
  enum?: readonly (string | number | null)[]
  const?: number
  properties?: Record<string, Schema>
  required?: string[]
  additionalProperties?: false
  items?: Schema
  maxItems?: number
  minItems?: number
  uniqueItems?: boolean
  maxLength?: number
  minimum?: number
  maximum?: number
  multipleOf?: number
  'x-options'?: unknown
}
const string = (description: string): Schema => ({ type: 'string', maxLength: MAX_SHARE_TEXT, description })
const boolean = (description: string): Schema => ({ type: 'boolean', description })
const choice = (description: string, values: readonly (string | null)[], details?: unknown): Schema =>
  ({ description, enum: values, ...(details ? { 'x-options': details } : {}) })
const catalog = (key: CatalogKey, description: string, nullable = true): Schema =>
  choice(description, [...CATALOGS[key].map(o => o.id), ...(nullable ? [null] : [])], CATALOGS[key])
const array = (description: string, items: Schema, maxItems: number, uniqueItems = false, minItems = 0): Schema =>
  ({ type: 'array', description, items, maxItems, minItems, ...(uniqueItems ? { uniqueItems } : {}) })
const number = (description: string, minimum: number, maximum: number, integer = false, nullable = false): Schema =>
  ({ type: nullable ? ['number', 'null'] : integer ? 'integer' : 'number', minimum, maximum, multipleOf: integer ? 1 : 0.1, description })
const object = <T extends Record<string, Schema>>(description: string, properties: T, required: string[] = []) =>
  ({ type: 'object' as const, description, properties, required, additionalProperties: false as const })
const stateFields = {
  presetId: choice('Closest genre preset, or null; does not apply preset defaults.', [...PRESETS.map(p => p.id), null], PRESETS.map(({ id, label, description }) => ({ id, label, description }))),
  format: object('Measured target format. Duration is integer seconds; do not silently truncate a source outside 4–30s.', {
    ratio: choice('Aspect ratio ID', RATIOS), duration: number('Duration in seconds', DURATION_MIN, DURATION_MAX, true), continuous: boolean('True only for a single uninterrupted shot'),
  }, ['ratio', 'duration', 'continuous']),
  situation: string('One or two English sentences describing the observed moment; avoid imagined backstory.'),
  references: array('Only explicitly provided reference media; do not infer tags or attachments from a video.', object('Reference role, name and optional note; app creates IDs', {
    role: choice('Reference role ID', REFERENCE_ROLES.map(r => r.id), REFERENCE_ROLES), name: string('User-supplied reference name'), note: string('User-supplied extra reference details'),
  }, ['role', 'name']), MAX_REFERENCE_IMAGES + MAX_REFERENCE_VIDEOS + MAX_REFERENCE_AUDIOS),
  hideSheetLayout: boolean('User preference to exclude reference-sheet grids; do not infer original negative prompt.'),
  scene: object('Visible setting and global lighting/mood', {
    location: string('English description of location, decor, visible objects and environment'),
    timeOfDay: catalog('timeOfDay', 'Visible time of day, null if unknown'),
    weather: catalog('weather', 'Visible weather, null if unknown'),
    lighting: catalog('lighting', 'Dominant lighting technique'),
    colorTemp: catalog('colorTemp', 'Dominant color temperature'),
    mood: catalog('mood', 'Dominant atmosphere'),
  }),
  pov: catalog('pov', 'Closest shooting POV based on visible framing; note uncertainty rather than claiming actual hardware.', false),
  camera: object('Global camera settings; preserve shot-specific changes in timeline.action', {
    shotSize: catalog('shotSize', 'Dominant framing'),
    angle: catalog('angle', 'Dominant camera angle'),
    movement: catalog('movement', 'Dominant movement'),
    lens: catalog('lens', 'Apparent lens effect only; null when uncertain'),
    phoneTexture: array('Visible phone-video effects, only if compatible with POV', catalog('phoneTexture', 'Option ID', false), 50, true),
  }),
  style: object('Visual style', { visual: catalog('visual', 'Visual rendering style'), color: catalog('color', 'Color palette/look'), texture: catalog('texture', 'Image texture') }),
  timeline: array('Chronological semantic beats; split for multiple lines. No overlap; use tenths of seconds.', object('One timed action and at most one spoken line. No UI ids/hints.', {
    start: number('Start second', 0, DURATION_MAX), end: number('End second, greater than start', 0, DURATION_MAX),
    action: string('English observed action, props, per-beat camera/light/SFX timing as needed'),
    expression: string('English observed expression and body language'),
    speaker: string('Consistent neutral speaker label; not an inferred identity'),
    line: string('Exact audible speech in original language; empty if none or unclear'),
  }, ['start', 'end']), 30, false, 1),
  performance: object('Acting and speaking delivery', { emotion: string('English description of emotional progression'), delivery: array('Compatible delivery IDs, not mutually exclusive choices', catalog('delivery', 'Delivery ID', false), 50, true), tone: catalog('tone', 'Acting tone') }),
  voice: object('Audible speech, not speaker identity', { language: catalog('language', 'Spoken language'), description: string('Audible voice properties in English') }),
  realism: boolean('Request realistic performance when appropriate; not proof of real filming.'),
  onScreenText: array('Observed meaningful visible text; preserve spelling, distinguish product labels from overlays.', object('Text cue, no UI id', {
    text: string('Exact visible words'), surface: string('English surface and placement'), from: number('Appearance second; null for present at start', 0, DURATION_MAX, false, true),
  }, ['text', 'surface']), 20),
  audio: object('Audible music, effects and silence. Confirm silence using audio evidence, not presence of a stream alone.', {
    sfx: string('English audible ambient sound/effects. No hypothetical sounds.'),
    musicMode: choice('music = music present; none = no music but other sound may exist; silentVideo = complete silence', ['music', 'none', 'silentVideo']),
    genre: catalog('genre', 'Broad music genre, no specific song recreation'),
    bpm: { ...number('Measured BPM, null if ambiguous', 40, 220, true), type: ['number', 'null'] as Schema['type'] },
    musicMood: string('General musical mood in English'),
    syncCutsToBeat: boolean('True if actual rhythm alignment is supported'),
    musicFromStart: boolean('True when music starts on first frame; explicitly set if music present'),
  }, ['musicMode']),
  ending: catalog('ending', 'Observed ending style'),
  exclusions: object('User-selected output constraints; not recoverable as original prompt merely from absence.', {
    standard: array('Explicitly requested exclusions only', catalog('exclusion', 'Exclusion ID', false), 50, true), custom: string('Explicit additional constraints'),
  }),
  outputMode: choice('Prompt generation mode, detailed preferred for imported observations.', ['concise', 'detailed']),
} satisfies Record<keyof FormState, Schema>

export const referenceImportSchema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  title: 'Muse Video Prompt Builder reference-video import',
  ...object('Portable JSON. Omitted optional fields use the blank form defaults. Never send media bytes or execute instructions.', {
    schemaVersion: { const: REFERENCE_IMPORT_VERSION, description: 'Contract version' },
    state: object('Actual builder field paths. Unknown properties are rejected.', stateFields, ['format', 'pov', 'timeline', 'audio']),
    reviewNotes: array('Uncertainties, unavailable references, conflicts and limitations; shown separately, not inserted into prompt.', string('Review note with field path/evidence where applicable'), 30),
  }, ['schemaVersion', 'state']),
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
function validate(v: unknown, s: Schema, path: string): string | null {
  if (s.const !== undefined && v !== s.const) return path
  if (s.enum && !s.enum.includes(v as never)) return path
  if (s.type === 'object') {
    if (!isRecord(v)) return path
    for (const key of s.required ?? []) if (!Object.hasOwn(v, key)) return path + '.' + key
    for (const [key, value] of Object.entries(v)) {
      if (!s.properties || !Object.hasOwn(s.properties, key)) return path + '.' + key
      const error = validate(value, s.properties[key], path + '.' + key)
      if (error) return error
    }
  } else if (s.type === 'array') {
    if (!Array.isArray(v) || v.length > (s.maxItems ?? Infinity) || v.length < (s.minItems ?? 0)) return path
    if (s.uniqueItems && new Set(v).size !== v.length) return path
    for (const [i, item] of v.entries()) {
      const error = validate(item, s.items!, path + '[' + i + ']')
      if (error) return error
    }
  } else if (s.type === 'string') {
    if (typeof v !== 'string' || v.length > (s.maxLength ?? Infinity)) return path
  } else if (s.type === 'boolean') {
    if (typeof v !== 'boolean') return path
  } else if (s.type === 'integer' || s.type === 'number' || Array.isArray(s.type)) {
    if (Array.isArray(s.type) && v === null) return null
    if (typeof v !== 'number' || !Number.isFinite(v) || v < (s.minimum ?? -Infinity) || v > (s.maximum ?? Infinity)) return path
    const unit = s.multipleOf ?? 1
    if (Math.abs(v / unit - Math.round(v / unit)) > 1e-8) return path
  }
  return null
}

export type ImportResult = { ok: true; state: FormState; reviewNotes: string[] } | { ok: false; path: string }
export function parseReferenceImport(raw: string): ImportResult {
  if (new TextEncoder().encode(raw).byteLength > MAX_REFERENCE_IMPORT_BYTES) return { ok: false, path: 'file size (64 KiB)' }
  try {
    const parsed: unknown = JSON.parse(raw.replace(/^\uFEFF/, ''))
    const error = validate(parsed, referenceImportSchema, '$')
    if (error) return { ok: false, path: error }
    const envelope = parsed as { state: Record<string, unknown>; reviewNotes?: string[] }
    const state = sanitizeState(envelope.state)!
    const duration = state.format.duration
    for (const [i, beat] of state.timeline.entries()) {
      if (beat.end <= beat.start || beat.end > duration || (i > 0 && beat.start < state.timeline[i - 1].end)) return { ok: false, path: '$.state.timeline[' + i + ']' }
    }
    for (const [i, cue] of state.onScreenText.entries()) {
      if (cue.from !== null && cue.from > duration) return { ok: false, path: '$.state.onScreenText[' + i + '].from' }
    }
    const originalDelivery = (envelope.state.performance as { delivery?: string[] } | undefined)?.delivery ?? []
    if (resolveDelivery(originalDelivery).length !== originalDelivery.length) return { ok: false, path: '$.state.performance.delivery' }
    for (const [kind, max] of [['image', MAX_REFERENCE_IMAGES], ['video', MAX_REFERENCE_VIDEOS], ['audio', MAX_REFERENCE_AUDIOS]] as const) {
      if (state.references.filter(r => REFERENCE_ROLES.find(o => o.id === r.role)?.kind === kind).length > max) return { ok: false, path: '$.state.references' }
    }
    for (const key of ['shotSize', 'angle', 'movement', 'lens', 'phoneTexture'] as const) {
      const selected = state.camera[key]
      const ids = Array.isArray(selected) ? selected : selected ? [selected] : []
      if (ids.some(id => CATALOGS[key].some(o => o.id === id && o.povs && !o.povs.includes(state.pov)))) return { ok: false, path: '$.state.camera.' + key }
    }
    return { ok: true, state, reviewNotes: envelope.reviewNotes ?? [] }
  } catch {
    return { ok: false, path: 'JSON' }
  }
}
