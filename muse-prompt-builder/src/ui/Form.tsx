import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import {
  ACTING_TONES,
  ANGLES,
  COLOR_LOOKS,
  COLOR_TEMPS,
  DELIVERY,
  ENDINGS,
  LANGUAGES,
  LIGHTING,
  MOODS,
  MUSIC_GENRES,
  NOTE_ROLES,
  POVS,
  REFERENCE_KINDS,
  REFERENCE_ROLES,
  SHOT_SIZES,
  STANDARD_EXCLUSIONS,
  TEXTURES,
  TIMES_OF_DAY,
  VISUAL_STYLES,
  WEATHER,
  optionsForPov,
  resolveDelivery,
} from '../data/options'
import { newId } from '../data/defaults'
import {
  DURATION_MAX,
  DURATION_MIN,
  MAX_REFERENCE_AUDIOS,
  MAX_REFERENCE_IMAGES,
  MAX_REFERENCE_VIDEOS,
  RATIOS,
  type FormGroupId,
  type FormState,
  type Localized,
  type MusicMode,
  type PovId,
  type Ratio,
  type ReferenceRole,
} from '../data/types'
import { referenceTags, writtenTags } from '../engine/buildPrompt'
import { describedText } from '../engine/checks'
import { appendBeat, moveItem, resplitBeats, swapBeatContent } from '../engine/timeline'
import { ChipMulti, Field, NumberInput, OptionSelect, Section, TextInput, Toggle } from './fields'
import { GROUP_LABELS, ITEM_LABELS, REFERENCE_KIND_LABELS, UI, useT } from './i18n'

export type Update = (fn: (draft: FormState) => void) => void

/** Selector for the first form control of a list item rendered with `data-item={id}`. */
const firstControl = (id: string) => ['select', 'input', 'textarea'].map((tag) => `[data-item="${id}"] ${tag}`).join(', ')

/**
 * Moves focus after the next render, e.g. to the item that takes a removed item's
 * place, so keyboard and screen-reader users are not dropped back to the page start.
 */
function useFocusAfterRender(root: RefObject<HTMLElement | null>) {
  const pending = useRef<string | null>(null)
  useLayoutEffect(() => {
    if (!pending.current) return
    const target = root.current?.querySelector<HTMLElement>(pending.current)
    pending.current = null
    target?.focus()
  })
  return (selector: string) => void (pending.current = selector)
}

/** Focus target after removing item `i`: the next item, else the previous one, else the add button. */
function afterRemove(list: { id: string }[], i: number, addButton: string): string {
  const neighbour = list[i + 1] ?? list[i - 1]
  return neighbour ? firstControl(neighbour.id) : `[data-add="${addButton}"]`
}

/** Focus target after a move to `to`: the same button, or the other one at either end of the list. */
function afterMove(id: string, to: number, count: number, direction: 'up' | 'down'): string {
  const atEnd = direction === 'up' ? to === 0 : to === count - 1
  const button = atEnd ? (direction === 'up' ? 'down' : 'up') : direction
  return `[data-item="${id}"] [data-move="${button}"]`
}

function MoveButtons(props: { index: number; count: number; up: Localized; down: Localized; onMove: (to: number, direction: 'up' | 'down') => void }) {
  const t = useT()
  const { index, count } = props
  return (
    <>
      <button type="button" className="link" data-move="up" aria-label={t(props.up)} disabled={index === 0} onClick={() => props.onMove(index - 1, 'up')}>
        {t(UI.moveUp)}
      </button>
      <button
        type="button"
        className="link"
        data-move="down"
        aria-label={t(props.down)}
        disabled={index === count - 1}
        onClick={() => props.onMove(index + 1, 'down')}
      >
        {t(UI.moveDown)}
      </button>
    </>
  )
}

/** Drop camera choices that don't fit a newly chosen POV. */
function applyPov(d: FormState, pov: PovId) {
  d.pov = pov
  const fits = (key: 'movement' | 'lens' | 'phoneTexture', id: string) => optionsForPov(key, pov).some((o) => o.id === id)
  if (d.camera.movement && !fits('movement', d.camera.movement)) d.camera.movement = null
  if (d.camera.lens && !fits('lens', d.camera.lens)) d.camera.lens = null
  d.camera.phoneTexture = d.camera.phoneTexture.filter((id) => fits('phoneTexture', id))
}

export function Form(props: { state: FormState; update: Update; openGroups: FormGroupId[]; visibleGroups: FormGroupId[] }) {
  const { state: s, update } = props
  const t = useT()
  const open = (g: FormGroupId) => props.openGroups.includes(g)
  const single = props.visibleGroups.length === 1
  const S = (g: FormGroupId, children: ReactNode) =>
    props.visibleGroups.includes(g) ? (
      <Section key={g} title={GROUP_LABELS[g]} defaultOpen={single || open(g)} flat={single}>
        {children}
      </Section>
    ) : null
  const lensOptions = optionsForPov('lens', s.pov)
  const textureOptions = optionsForPov('phoneTexture', s.pov)
  const root = useRef<HTMLDivElement>(null)
  const focusAfterRender = useFocusAfterRender(root)
  const tags = referenceTags(s.references)
  const changeReferences = (next: FormState['references'], focus?: string) => {
    const nextTags = referenceTags(next)
    const manual = writtenTags([...describedText(s), s.audio.sfx, s.audio.musicMood, ...s.references.map((r) => r.note)])
    const changed = tags.filter((tag, i) => manual.has(tag) && next[nextTags.indexOf(tag)]?.id !== s.references[i].id)
    if (changed.length) {
      alert(t(UI.removeTagsFirst) + ' ' + changed.join(', '))
      return
    }
    if (focus) focusAfterRender(focus)
    update((d) => void (d.references = next))
  }

  return (
    <div className="form" ref={root}>
      {S(
        'format',
        <div className="row">
          <Field label={UI.ratio}>
            {(id) => (
              <select id={id} value={s.format.ratio} onChange={(e) => update((d) => void (d.format.ratio = e.target.value as Ratio))}>
                {RATIOS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label={UI.duration}>
            {(id) => (
              <NumberInput
                id={id}
                min={DURATION_MIN}
                max={DURATION_MAX}
                value={s.format.duration}
                onCommit={(n) => n !== null && update((d) => void (d.format.duration = Math.round(n)))}
              />
            )}
          </Field>
          <Toggle label={UI.continuous} checked={s.format.continuous} onChange={(v) => update((d) => void (d.format.continuous = v))} />
        </div>,
      )}

      {S(
        'situation',
        <TextInput
          label={UI.situationLabel}
          placeholder={UI.situationPlaceholder}
          multiline
          value={s.situation}
          onChange={(v) => update((d) => void (d.situation = v))}
        />,
      )}

      {S(
        'references',
        <>
          <p className="help">{t(UI.refHelp)}</p>
          {s.presetId === 'danceTrend' && <p className="help">{t(UI.refTipMotion)}</p>}
          <ol className="list">
            {s.references.map((r, i) => (
              <li key={r.id} className="card" data-item={r.id}>
                <div className="card-head">
                  <strong>{tags[i]}</strong>
                  <div className="card-actions">
                    <MoveButtons
                      index={i}
                      count={s.references.length}
                      up={ITEM_LABELS.moveReferenceUp(tags[i])}
                      down={ITEM_LABELS.moveReferenceDown(tags[i])}
                      onMove={(to, direction) => {
                        changeReferences(moveItem(s.references, i, to), afterMove(r.id, to, s.references.length, direction))
                      }}
                    />
                    <button
                      type="button"
                      className="link"
                      aria-label={t(ITEM_LABELS.removeReference(tags[i]))}
                      onClick={() => {
                        changeReferences(s.references.toSpliced(i, 1), afterRemove(s.references, i, 'references'))
                      }}
                    >
                      {t(UI.remove)}
                    </button>
                  </div>
                </div>
                <div className="row">
                  <Field label={UI.role}>
                    {(id) => (
                      <select
                        id={id}
                        value={r.role}
                        onChange={(e) => changeReferences(s.references.with(i, { ...r, role: e.target.value as ReferenceRole }))}
                      >
                        {REFERENCE_KINDS.map((kind) => (
                          <optgroup key={kind} label={t(REFERENCE_KIND_LABELS[kind])}>
                            {REFERENCE_ROLES.filter((role) => role.kind === kind).map((role) => (
                              <option key={role.id} value={role.id}>
                                {t(role.label)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    )}
                  </Field>
                  <TextInput
                    label={UI.name}
                    placeholder={UI.namePlaceholder}
                    help={r.role === 'voice' ? UI.refTipVoice : undefined}
                    value={r.name}
                    onChange={(v) => update((d) => void (d.references[i].name = v))}
                  />
                </div>
                {NOTE_ROLES.includes(r.role) && (
                  <TextInput
                    label={UI.note}
                    placeholder={UI.notePlaceholder}
                    help={r.role === 'product' ? UI.refTipProduct : UI.refTipCharacter}
                    value={r.note}
                    onChange={(v) => update((d) => void (d.references[i].note = v))}
                  />
                )}
              </li>
            ))}
          </ol>
          <button
            type="button"
            data-add="references"
            disabled={s.references.length >= MAX_REFERENCE_IMAGES + MAX_REFERENCE_VIDEOS + MAX_REFERENCE_AUDIOS}
            onClick={() => {
              const id = newId()
              focusAfterRender(firstControl(id))
              update((d) => void d.references.push({ id, role: 'character', name: '', note: '' }))
            }}
          >
            + {t(UI.addReference)}
          </button>
          <Toggle label={UI.hideSheet} checked={s.hideSheetLayout} onChange={(v) => update((d) => void (d.hideSheetLayout = v))} />
        </>,
      )}

      {S(
        'scene',
        <>
          <TextInput label={UI.location} placeholder={UI.locationPlaceholder} value={s.scene.location} onChange={(v) => update((d) => void (d.scene.location = v))} />
          <div className="row">
            <OptionSelect label={UI.timeOfDay} options={TIMES_OF_DAY} value={s.scene.timeOfDay} onChange={(v) => update((d) => void (d.scene.timeOfDay = v))} />
            <OptionSelect label={UI.weather} options={WEATHER} value={s.scene.weather} onChange={(v) => update((d) => void (d.scene.weather = v))} />
          </div>
          <div className="row">
            <OptionSelect label={UI.lighting} options={LIGHTING} value={s.scene.lighting} onChange={(v) => update((d) => void (d.scene.lighting = v))} />
            <OptionSelect label={UI.colorTemp} options={COLOR_TEMPS} value={s.scene.colorTemp} onChange={(v) => update((d) => void (d.scene.colorTemp = v))} />
            <OptionSelect label={UI.mood} options={MOODS} value={s.scene.mood} onChange={(v) => update((d) => void (d.scene.mood = v))} />
          </div>
        </>,
      )}

      {S(
        'pov',
        <OptionSelect
          label={UI.pov}
          options={POVS}
          allowNone={false}
          value={s.pov}
          onChange={(v) => v && update((d) => applyPov(d, v as PovId))}
        />,
      )}

      {S(
        'camera',
        <>
          <p className="help">{t(UI.povFilterHelp)}</p>
          <div className="row">
            <OptionSelect label={UI.shotSize} options={SHOT_SIZES} value={s.camera.shotSize} onChange={(v) => update((d) => void (d.camera.shotSize = v))} />
            <OptionSelect label={UI.angle} options={ANGLES} value={s.camera.angle} onChange={(v) => update((d) => void (d.camera.angle = v))} />
          </div>
          <div className="row">
            <OptionSelect
              label={UI.movement}
              options={optionsForPov('movement', s.pov)}
              value={s.camera.movement}
              onChange={(v) => update((d) => void (d.camera.movement = v))}
            />
            {lensOptions.length > 0 && (
              <OptionSelect label={UI.lens} options={lensOptions} value={s.camera.lens} onChange={(v) => update((d) => void (d.camera.lens = v))} />
            )}
          </div>
          {textureOptions.length > 0 && (
            <ChipMulti label={UI.phoneTexture} options={textureOptions} value={s.camera.phoneTexture} onChange={(v) => update((d) => void (d.camera.phoneTexture = v))} />
          )}
        </>,
      )}

      {S(
        'style',
        <div className="row">
          <OptionSelect label={UI.visual} options={VISUAL_STYLES} value={s.style.visual} onChange={(v) => update((d) => void (d.style.visual = v))} />
          <OptionSelect label={UI.color} options={COLOR_LOOKS} value={s.style.color} onChange={(v) => update((d) => void (d.style.color = v))} />
          <OptionSelect label={UI.texture} options={TEXTURES} value={s.style.texture} onChange={(v) => update((d) => void (d.style.texture = v))} />
        </div>,
      )}

      {S('timeline', <TimelineEditor state={s} update={update} focusAfterRender={focusAfterRender} />)}

      {S(
        'performance',
        <>
          <OptionSelect label={UI.tone} options={ACTING_TONES} value={s.performance.tone} onChange={(v) => update((d) => void (d.performance.tone = v))} />
          <TextInput label={UI.emotion} placeholder={UI.emotionPlaceholder} value={s.performance.emotion} onChange={(v) => update((d) => void (d.performance.emotion = v))} />
          <ChipMulti label={UI.delivery} options={DELIVERY} value={s.performance.delivery} onChange={(v) => update((d) => void (d.performance.delivery = resolveDelivery(v)))} />
        </>,
      )}

      {S(
        'voice',
        <div className="row">
          <OptionSelect label={UI.language} options={LANGUAGES} value={s.voice.language} onChange={(v) => update((d) => void (d.voice.language = v))} />
          <TextInput label={UI.voiceDescription} placeholder={UI.voicePlaceholder} value={s.voice.description} onChange={(v) => update((d) => void (d.voice.description = v))} />
        </div>,
      )}

      {S('realism', <Toggle label={UI.realismToggle} checked={s.realism} onChange={(v) => update((d) => void (d.realism = v))} />)}

      {S(
        'onScreenText',
        <>
          <p className="help">{t(UI.ostHelp)}</p>
          {s.onScreenText.map((o, i) => (
            <div key={o.id} className="row card" data-item={o.id}>
              <TextInput multiline label={UI.ostText} value={o.text} onChange={(v) => update((d) => void (d.onScreenText[i].text = v))} />
              <TextInput label={UI.ostSurface} placeholder={UI.ostSurfacePlaceholder} value={o.surface} onChange={(v) => update((d) => void (d.onScreenText[i].surface = v))} />
              <Field label={UI.ostFrom}>
                {(id) => (
                  <NumberInput
                    id={id}
                    step={0.1}
                    min={0}
                    max={s.format.duration}
                    allowEmpty
                    value={o.from}
                    onCommit={(n) => update((d) => void (d.onScreenText[i].from = n))}
                  />
                )}
              </Field>
              <button
                type="button"
                className="link"
                aria-label={t(ITEM_LABELS.removeText(i + 1))}
                onClick={() => {
                  focusAfterRender(afterRemove(s.onScreenText, i, 'onScreenText'))
                  update((d) => void d.onScreenText.splice(i, 1))
                }}
              >
                {t(UI.remove)}
              </button>
            </div>
          ))}
          <button
            type="button"
            data-add="onScreenText"
            onClick={() => {
              const id = newId()
              focusAfterRender(firstControl(id))
              update((d) => void d.onScreenText.push({ id, text: '', surface: '', from: null }))
            }}
          >
            + {t(UI.addText)}
          </button>
        </>,
      )}

      {S(
        'audio',
        <>
          <Field label={UI.musicMode}>
            {(id) => (
              <select id={id} value={s.audio.musicMode} onChange={(e) => update((d) => void (d.audio.musicMode = e.target.value as MusicMode))}>
                <option value="music">{t(UI.musicOn)}</option>
                <option value="none">{t(UI.musicNone)}</option>
                <option value="silentVideo">{t(UI.musicSilent)}</option>
              </select>
            )}
          </Field>
          {s.audio.musicMode !== 'silentVideo' && (
            <TextInput label={UI.sfx} placeholder={UI.sfxPlaceholder} value={s.audio.sfx} onChange={(v) => update((d) => void (d.audio.sfx = v))} />
          )}
          {s.audio.musicMode === 'music' && (
            <>
              <div className="row">
                <OptionSelect label={UI.genre} options={MUSIC_GENRES} value={s.audio.genre} onChange={(v) => update((d) => void (d.audio.genre = v))} />
                <Field label={UI.bpm}>
                  {(id) => (
                    <NumberInput
                      id={id}
                      min={40}
                      max={220}
                      allowEmpty
                      value={s.audio.bpm}
                      onCommit={(n) => update((d) => void (d.audio.bpm = n === null ? null : Math.round(n)))}
                    />
                  )}
                </Field>
              </div>
              <TextInput label={UI.musicMood} value={s.audio.musicMood} onChange={(v) => update((d) => void (d.audio.musicMood = v))} />
              <Toggle label={UI.musicFromStart} checked={s.audio.musicFromStart} onChange={(v) => update((d) => void (d.audio.musicFromStart = v))} />
              <Toggle
                label={s.format.continuous ? UI.syncMoves : UI.syncCuts}
                checked={s.audio.syncCutsToBeat}
                onChange={(v) => update((d) => void (d.audio.syncCutsToBeat = v))}
              />
            </>
          )}
        </>,
      )}

      {S('ending', <OptionSelect label={UI.ending} options={ENDINGS} value={s.ending} onChange={(v) => update((d) => void (d.ending = v))} />)}

      {S(
        'exclusions',
        <>
          <ChipMulti
            label={UI.standardExclusions}
            options={STANDARD_EXCLUSIONS}
            value={s.exclusions.standard}
            onChange={(v) => update((d) => void (d.exclusions.standard = v))}
          />
          <TextInput
            label={UI.customExclusions}
            placeholder={UI.customExclusionsPlaceholder}
            value={s.exclusions.custom}
            onChange={(v) => update((d) => void (d.exclusions.custom = v))}
          />
        </>,
      )}
    </div>
  )
}

function TimelineEditor(props: { state: FormState; update: Update; focusAfterRender: (selector: string) => void }) {
  const { state: s, update, focusAfterRender } = props
  const t = useT()
  return (
    <>
      <p className="help">{t(UI.timelineHelp)}</p>
      <ol className="list">
        {s.timeline.map((b, i) => (
          <li key={b.id} className="card beat" data-item={b.id}>
            <div className="card-head">
              <div className="times">
                <Field label={UI.start}>
                  {(id) => (
                    <NumberInput id={id} step={0.1} min={0} max={s.format.duration} value={b.start} onCommit={(n) => n !== null && update((d) => void (d.timeline[i].start = n))} />
                  )}
                </Field>
                <span aria-hidden>–</span>
                <Field label={UI.end}>
                  {(id) => (
                    <NumberInput id={id} step={0.1} min={0} max={s.format.duration} value={b.end} onCommit={(n) => n !== null && update((d) => void (d.timeline[i].end = n))} />
                  )}
                </Field>
                <span className="unit">s</span>
              </div>
              <div className="card-actions">
                <MoveButtons
                  index={i}
                  count={s.timeline.length}
                  up={ITEM_LABELS.moveBeatUp(i + 1)}
                  down={ITEM_LABELS.moveBeatDown(i + 1)}
                  onMove={(to, direction) => {
                    // Times stay put; the content moves to the neighbouring beat.
                    focusAfterRender(afterMove(s.timeline[to].id, to, s.timeline.length, direction))
                    update((d) => void (d.timeline = swapBeatContent(d.timeline, i, to)))
                  }}
                />
                <button
                  type="button"
                  className="link"
                  aria-label={t(ITEM_LABELS.removeBeat(i + 1))}
                  onClick={() => {
                    focusAfterRender(afterRemove(s.timeline, i, 'timeline'))
                    update((d) => void d.timeline.splice(i, 1))
                  }}
                >
                  {t(UI.remove)}
                </button>
              </div>
            </div>
            {b.hint && <p className="hint">{t(b.hint)}</p>}
            <TextInput label={UI.action} placeholder={UI.actionPlaceholder} multiline value={b.action} onChange={(v) => update((d) => void (d.timeline[i].action = v))} />
            <TextInput label={UI.expression} value={b.expression} onChange={(v) => update((d) => void (d.timeline[i].expression = v))} />
            <div className="row">
              <TextInput label={UI.speaker} placeholder={UI.speakerPlaceholder} value={b.speaker} onChange={(v) => update((d) => void (d.timeline[i].speaker = v))} />
              <TextInput multiline label={UI.line} placeholder={UI.linePlaceholder} value={b.line} onChange={(v) => update((d) => void (d.timeline[i].line = v))} />
            </div>
          </li>
        ))}
      </ol>
      <div className="row">
        <button
          type="button"
          data-add="timeline"
          onClick={() => {
            const next = appendBeat(s.timeline, s.format.duration)
            if (next.length > s.timeline.length) focusAfterRender(firstControl(next[next.length - 1].id))
            update((d) => void (d.timeline = next))
          }}
        >
          + {t(UI.addBeat)}
        </button>
        <button type="button" title={t(UI.resplitHelp)} onClick={() => update((d) => void (d.timeline = resplitBeats(d.timeline, d.format.duration)))}>
          {t(UI.resplit)}
        </button>
      </div>
    </>
  )
}
