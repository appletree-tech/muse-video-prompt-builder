// Share links: the whole form, compressed into the URL fragment (#s=1.<payload>).
// Browsers never send the fragment to the server and the app stores nothing, so the
// link itself is the only copy. Everything read from a link goes through
// sanitizeState: only known fields, known option ids and bounded values survive.

import { emptyFormState, newId } from '../data/defaults'
import { CATALOGS, REFERENCE_ROLES, resolveDelivery, type CatalogKey } from '../data/options'
import { PRESETS } from '../data/presets'
import {
  DURATION_MAX,
  DURATION_MIN,
  MAX_REFERENCE_AUDIOS,
  MAX_REFERENCE_IMAGES,
  MAX_REFERENCE_VIDEOS,
  RATIOS,
  type Beat,
  type FormState,
  type MusicMode,
  type OutputMode,
  type PovId,
  type PresetId,
  type ReferenceRole,
} from '../data/types'

/** Format version; bump when the shared shape changes in a way old links can't follow. */
export const SHARE_VERSION = '1'
/** Fragment key: `#s=<version>.<payload>`. */
export const SHARE_KEY = 's'
/** Largest decompressed JSON accepted from a link. */
export const MAX_SHARE_JSON_BYTES = 64 * 1024
/** Per-field cap on shared text. A form with longer text gets no link rather than a cut one. */
export const MAX_SHARE_TEXT = 4000
const MAX_BEATS = 30
const MAX_ON_SCREEN_TEXT = 20

// ---------- bytes ----------

async function pipe(bytes: Uint8Array<ArrayBuffer>, transform: CompressionStream | DecompressionStream, limit = Infinity): Promise<Uint8Array | null> {
  const source = new ReadableStream<BufferSource>({
    start(controller) {
      controller.enqueue(bytes)
      controller.close()
    },
  })
  const reader = source.pipeThrough(transform).getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > limit) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  const out = new Uint8Array(size)
  let at = 0
  for (const c of chunks) {
    out.set(c, at)
    at += c.byteLength
  }
  return out
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(text: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return null
  try {
    return Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))
  } catch {
    return null
  }
}

// ---------- shape ----------

/** The shared part of the form: no list ids (regenerated on load) and no UI-only hints. */
function shareable(state: FormState) {
  return {
    ...state,
    references: state.references.map(({ role, name, note }) => ({ role, name, note })),
    timeline: state.timeline.map(({ start, end, action, expression, speaker, line }) => ({ start, end, action, expression, speaker, line })),
    onScreenText: state.onScreenText.map(({ text, surface, from }) => ({ text, surface, from })),
  }
}

/** Stable JSON (sorted keys) for comparing two shared shapes. */
const canonical = (value: unknown): string =>
  JSON.stringify(value, (_, v: unknown) =>
    v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b))) : v,
  )

type Shared = Record<string, unknown>
const isObject = (v: unknown): v is Shared => typeof v === 'object' && v !== null && !Array.isArray(v)
const obj = (v: unknown): Shared => (isObject(v) ? v : {})
const text = (v: unknown, fallback = ''): string => (typeof v === 'string' ? v.slice(0, MAX_SHARE_TEXT) : fallback)
const bool = (v: unknown, fallback: boolean): boolean => (typeof v === 'boolean' ? v : fallback)
const oneOf = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T => (allowed.includes(v as T) ? (v as T) : fallback)
const list = (v: unknown, max: number): unknown[] => (Array.isArray(v) ? v.slice(0, max) : [])
/** Finite number, clamped and rounded to 0.1, else null. */
const num = (v: unknown, min: number, max: number): number | null =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v * 10) / 10)) : null
const optionIds = (key: CatalogKey): string[] => (CATALOGS[key] as readonly { id: string }[]).map((o) => o.id)
const option = (key: CatalogKey, v: unknown): string | null => (typeof v === 'string' && optionIds(key).includes(v) ? v : null)
const options = (key: CatalogKey, v: unknown): string[] => [...new Set(list(v, 50).filter((id): id is string => option(key, id) !== null))]

const ROLE_IDS = REFERENCE_ROLES.map((r) => r.id)
const PRESET_IDS = PRESETS.map((p) => p.id)
const POV_IDS = optionIds('pov') as PovId[]
const MUSIC_MODES: MusicMode[] = ['music', 'none', 'silentVideo']
const OUTPUT_MODES: OutputMode[] = ['concise', 'detailed']

/**
 * Builds a valid FormState from untrusted data: known fields only, option ids that
 * exist, bounded numbers and lists, fresh ids. Returns null when `raw` is not an object.
 */
export function sanitizeState(raw: unknown): FormState | null {
  if (!isObject(raw)) return null
  const d = emptyFormState()
  const format = obj(raw.format)
  const scene = obj(raw.scene)
  const camera = obj(raw.camera)
  const style = obj(raw.style)
  const performance = obj(raw.performance)
  const voice = obj(raw.voice)
  const audio = obj(raw.audio)
  const exclusions = obj(raw.exclusions)
  const presetId = typeof raw.presetId === 'string' && PRESET_IDS.includes(raw.presetId as PresetId) ? (raw.presetId as PresetId) : null
  const duration = num(format.duration, DURATION_MIN, DURATION_MAX)
  const bpm = num(audio.bpm, 40, 220)

  const state: FormState = {
    presetId,
    format: {
      ratio: oneOf(format.ratio, RATIOS, d.format.ratio),
      duration: duration === null ? d.format.duration : Math.round(duration),
      continuous: bool(format.continuous, d.format.continuous),
    },
    situation: text(raw.situation),
    references: list(raw.references, MAX_REFERENCE_IMAGES + MAX_REFERENCE_VIDEOS + MAX_REFERENCE_AUDIOS)
      .map(obj)
      .filter((r) => ROLE_IDS.includes(r.role as ReferenceRole))
      .map((r) => ({ id: newId(), role: r.role as ReferenceRole, name: text(r.name), note: text(r.note) })),
    hideSheetLayout: bool(raw.hideSheetLayout, d.hideSheetLayout),
    scene: {
      location: text(scene.location),
      timeOfDay: option('timeOfDay', scene.timeOfDay),
      weather: option('weather', scene.weather),
      lighting: option('lighting', scene.lighting),
      colorTemp: option('colorTemp', scene.colorTemp),
      mood: option('mood', scene.mood),
    },
    pov: oneOf(raw.pov, POV_IDS, d.pov),
    camera: {
      shotSize: option('shotSize', camera.shotSize),
      angle: option('angle', camera.angle),
      movement: option('movement', camera.movement),
      lens: option('lens', camera.lens),
      phoneTexture: options('phoneTexture', camera.phoneTexture),
    },
    style: { visual: option('visual', style.visual), color: option('color', style.color), texture: option('texture', style.texture) },
    timeline: list(raw.timeline, MAX_BEATS)
      .map(obj)
      .map((b): Beat => ({
        id: newId(),
        start: num(b.start, 0, DURATION_MAX) ?? 0,
        end: num(b.end, 0, DURATION_MAX) ?? 0,
        action: text(b.action),
        expression: text(b.expression),
        speaker: text(b.speaker),
        line: text(b.line),
      })),
    performance: {
      emotion: text(performance.emotion),
      delivery: resolveDelivery(options('delivery', performance.delivery)),
      tone: option('tone', performance.tone),
    },
    voice: { language: option('language', voice.language), description: text(voice.description) },
    realism: bool(raw.realism, d.realism),
    onScreenText: list(raw.onScreenText, MAX_ON_SCREEN_TEXT)
      .map(obj)
      .map((t) => ({ id: newId(), text: text(t.text), surface: text(t.surface), from: num(t.from, 0, DURATION_MAX) })),
    audio: {
      sfx: text(audio.sfx),
      musicMode: oneOf(audio.musicMode, MUSIC_MODES, d.audio.musicMode),
      genre: option('genre', audio.genre),
      bpm: bpm === null ? null : Math.round(bpm),
      musicMood: text(audio.musicMood),
      syncCutsToBeat: bool(audio.syncCutsToBeat, d.audio.syncCutsToBeat),
      musicFromStart: bool(audio.musicFromStart, d.audio.musicFromStart),
    },
    ending: option('ending', raw.ending),
    exclusions: { standard: options('exclusion', exclusions.standard), custom: text(exclusions.custom) },
    outputMode: oneOf(raw.outputMode, OUTPUT_MODES, d.outputMode),
  }

  // Preset hints are UI-only: put them back where the beats still sit in the preset's slots.
  const template = PRESETS.find((p) => p.id === presetId)?.timeline
  if (template && template.length === state.timeline.length) {
    state.timeline.forEach((b, i) => {
      if (b.start === template[i].start && b.end === template[i].end) b.hint = template[i].hint
    })
  }
  return state
}

// ---------- public API ----------

export type ShareFragment = { ok: true; fragment: string } | { ok: false; reason: 'tooLong' | 'unsupported' }

/**
 * `#`-less fragment for the current form, e.g. "s=1.<payload>". Refuses (rather than
 * cutting text) when the form would not come back exactly.
 */
export async function createShareFragment(state: FormState): Promise<ShareFragment> {
  const shared = shareable(state)
  const json = JSON.stringify(shared)
  const bytes = new TextEncoder().encode(json)
  const restored = sanitizeState(JSON.parse(json))
  if (bytes.byteLength > MAX_SHARE_JSON_BYTES || !restored || canonical(shareable(restored)) !== canonical(shared)) {
    return { ok: false, reason: 'tooLong' }
  }
  // Compression Streams are Baseline since 2023; older browsers get no link.
  if (typeof CompressionStream === 'undefined') return { ok: false, reason: 'unsupported' }
  const packed = await pipe(bytes, new CompressionStream('deflate-raw'))
  return { ok: true, fragment: `${SHARE_KEY}=${SHARE_VERSION}.${toBase64Url(packed!)}` }
}

/** The `<version>.<payload>` part of a location hash, or null if it is not a share link. */
export function readShareFragment(hash: string): string | null {
  const prefix = `#${SHARE_KEY}=`
  return hash.startsWith(prefix) ? hash.slice(prefix.length) : null
}

/** Form state from `<version>.<payload>`, or null for anything malformed, oversized or from another version. */
export async function decodeShareState(value: string): Promise<FormState | null> {
  const dot = value.indexOf('.')
  if (dot < 0 || value.slice(0, dot) !== SHARE_VERSION) return null
  const packed = fromBase64Url(value.slice(dot + 1))
  if (!packed) return null
  try {
    const bytes = await pipe(packed, new DecompressionStream('deflate-raw'), MAX_SHARE_JSON_BYTES)
    if (!bytes) return null
    return sanitizeState(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)))
  } catch {
    return null
  }
}
