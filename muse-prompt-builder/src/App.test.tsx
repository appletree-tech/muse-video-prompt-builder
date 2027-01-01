// @vitest-environment jsdom
import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

// jsdom reports navigator.language "en-US", so the UI starts in English.
// It has no layout either, so scrolling is a no-op.
Element.prototype.scrollIntoView = function () {}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup() {
  const user = userEvent.setup()
  render(<App />)
  return user
}

const promptText = () => document.querySelector('pre.prompt')?.textContent ?? ''
/** A button inside the preview panel (the mobile bar repeats "Copy prompt"). */
const previewButton = (name: string | RegExp) => within(screen.getByRole('complementary', { name: 'Prompt preview' })).getByRole('button', { name })

async function openGroup(user: ReturnType<typeof userEvent.setup>, title: string) {
  const step = ['Basics', 'Situation'].includes(title) ? 'Basics'
    : ['References', 'Reference images', 'On-screen text'].includes(title) ? 'Elements'
    : title === 'Timeline' ? 'Timeline' : 'Performance & sound'
  const button = within(screen.getByRole('navigation')).getByText(step).closest('button')!
  if (!button.hasAttribute('aria-current')) {
    await user.click(button)
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: step }))
  }
  if (title === 'Timeline') return within(document.querySelector<HTMLElement>('.section.flat')!)
  const summary = screen.getByText(title, { selector: 'summary' })
  const details = summary.closest('details')!
  if (!details.open) await user.click(summary)
  return within(details)
}

describe('App', () => {
  it('shows the preset picker, then a live prompt preview for the chosen preset', async () => {
    const user = setup()
    expect(screen.getByRole('heading', { name: 'What are you making?' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /^Anime MV/ }))
    expect(screen.getByRole('complementary', { name: 'Prompt preview' })).toBeTruthy()
    expect(promptText()).toMatch(/^A 15-second vertical 9:16 video\./)
  })

  it('switches the preview between concise and detailed output', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const concise = screen.getByRole('radio', { name: 'Concise' })
    expect(concise.getAttribute('aria-checked')).toBe('true')
    expect(promptText()).not.toContain('Camera:')
    await user.click(screen.getByRole('radio', { name: 'Detailed' }))
    expect(promptText()).toContain('Camera:')
  })

  it('hides the extra-detail field when a reference role has no use for it', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Start from a blank form/ }))
    const refs = await openGroup(user, 'References')
    await user.click(refs.getByRole('button', { name: /Add reference/ }))
    await user.type(refs.getByLabelText('Name'), 'Mina')
    expect(refs.queryByLabelText('Extra detail (optional)')).not.toBeNull()
    await user.type(refs.getByLabelText('Extra detail (optional)'), 'wearing a red cap today')
    expect(promptText()).toContain('Mina: wearing a red cap today.')
    await user.selectOptions(refs.getByLabelText('Role'), 'place')
    expect(refs.queryByLabelText('Extra detail (optional)')).toBeNull()
    expect(promptText()).toContain('The whole scene takes place in Mina from @Image1.')
    expect(promptText()).not.toContain('red cap') // a hidden field never reaches the prompt
    await user.selectOptions(refs.getByLabelText('Role'), 'character')
    expect((refs.getByLabelText('Extra detail (optional)') as HTMLInputElement).value).toBe('wearing a red cap today')
    expect(promptText()).toContain('Mina: wearing a red cap today.')
  })

  it('keeps typed on-screen text, emotion and voice in concise mode', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    expect(screen.getByRole('radio', { name: 'Concise' }).getAttribute('aria-checked')).toBe('true')
    const ost = await openGroup(user, 'On-screen text')
    await user.click(ost.getByRole('button', { name: /Add text/ }))
    await user.type(ost.getByLabelText('Text'), '50% OFF TODAY')
    await user.type(ost.getByLabelText('Surface'), 'the phone screen')
    await user.type((await openGroup(user, 'Performance')).getByLabelText('Emotion'), 'nervous, then relieved')
    await user.type((await openGroup(user, 'Voice')).getByLabelText('Voice description'), 'early-20s woman, slightly husky')
    await user.type((await openGroup(user, 'Timeline')).getAllByLabelText('Line')[0], 'Okay, I have to tell you about this.')
    for (const typed of ['50% OFF TODAY', 'nervous, then relieved', 'slightly husky', 'Each line is spoken once']) {
      expect(promptText()).toContain(typed)
    }
  })

  it('fills the product ad end card at its time and syncs only moves in a continuous shot', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Product ad/ }))
    const ost = await openGroup(user, 'On-screen text')
    expect((ost.getByLabelText('Surface') as HTMLInputElement).value).toBe('the end card')
    expect((ost.getByLabelText('Appears at (s, blank = from the start)') as HTMLInputElement).value).toBe('9')
    await user.type(ost.getByLabelText('Text'), 'Bright by nature.')
    expect(promptText()).toContain('From about 9 seconds in, the end card shows exactly "Bright by nature."')
    const sound = await openGroup(user, 'Sound')
    expect(sound.getByLabelText('Land key moves on the beat')).toBeTruthy()
    expect(promptText()).not.toContain('Cuts and')
    await user.click((await openGroup(user, 'Basics')).getByLabelText('One continuous shot, no cuts'))
    expect((await openGroup(user, 'Sound')).getByLabelText('Land cuts and key moves on the beat')).toBeTruthy()
    expect(promptText()).toContain('Cuts and key moves land on the beat of the music.')
  })

  it('flags a gap left by a removed beat and shows where the rule comes from', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Dance \/ trend/ }))
    const timeline = await openGroup(user, 'Timeline')
    await user.click(timeline.getAllByRole('button', { name: /Remove/ })[1]) // beat 2 (2–5 s)
    const actions = timeline.getAllByLabelText('Action')
    await user.type(actions[0], 'She steps back')
    await user.type(actions[1], 'She claps')
    const items = within(screen.getByRole('heading', { name: 'Things to check' }).closest('section')!).getAllByRole('listitem')
    const gap = items.find((li) => li.textContent?.includes('Nothing is planned between 2s and 5s'))
    expect(gap?.textContent).toContain('Source: Public prompt study: timed beats that follow on')
  })

  it('copies exactly the previewed prompt', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Product ad/ }))
    await user.click(previewButton('Copy prompt'))
    expect(await navigator.clipboard.readText()).toBe(promptText())
    expect(previewButton(/Copied/)).toBeTruthy()
  })

  it('does not claim success when copying fails', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Product ad/ }))
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new DOMException('denied', 'NotAllowedError'))
    document.execCommand = vi.fn(() => false)
    await user.click(previewButton('Copy prompt'))
    expect(screen.queryByRole('button', { name: /Copied/ })).toBeNull()
  })
})

describe('accessibility', () => {
  it('keeps <html lang> and the title in step with the UI language', async () => {
    const user = setup()
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Muse Video 2 Prompt Builder')
    await user.click(screen.getByRole('radio', { name: '한국어' }))
    expect(document.documentElement.lang).toBe('ko')
    expect(document.title).toBe('Muse Video 2 프롬프트 빌더')
    expect(screen.getByRole('radiogroup', { name: '화면 언어' })).toBeTruthy()
  })

  it('marks the English prompt as English and names it', async () => {
    const user = setup()
    await user.click(screen.getByRole('radio', { name: '한국어' }))
    await user.click(screen.getByRole('button', { name: /^애니 MV/ }))
    const pre = document.querySelector('pre.prompt')!
    expect(pre.getAttribute('lang')).toBe('en')
    expect(pre.getAttribute('aria-label')).toBe('생성된 프롬프트')
  })

  it('moves through a radio group with arrow keys and one Tab stop', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const group = screen.getByRole('radiogroup', { name: 'Output length' })
    const radios = within(group).getAllByRole('radio')
    expect(radios.map((r) => r.tabIndex)).toEqual([0, -1])
    radios[0].focus()
    await user.keyboard('{ArrowRight}')
    expect(radios[1].getAttribute('aria-checked')).toBe('true')
    expect(document.activeElement).toBe(radios[1])
    expect(promptText()).toContain('Camera:')
    await user.keyboard('{Home}')
    expect(radios[0].getAttribute('aria-checked')).toBe('true')
    await user.tab()
    expect(group.contains(document.activeElement)).toBe(false)
  })

  it('names every remove button after its item and keeps focus in the list', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Dance \/ trend/ }))
    const timeline = await openGroup(user, 'Timeline')
    const names = screen.getAllByRole('button', { name: /^Remove/ }).map((b) => b.getAttribute('aria-label'))
    expect(new Set(names).size).toBe(names.length)
    expect(names).toContain('Remove beat 2')
    await user.click(timeline.getByRole('button', { name: 'Remove beat 2' }))
    // The beat that took its place (5–8 s) now has focus on its first field.
    expect((document.activeElement as HTMLInputElement).value).toBe('5')
    expect(document.activeElement?.closest('li')).toBe(timeline.getAllByRole('listitem')[1])
  })

  it('focuses a new reference, and the add button once the last one is removed', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Start from a blank form/ }))
    const refs = await openGroup(user, 'References')
    await user.click(refs.getByRole('button', { name: /Add reference/ }))
    expect(document.activeElement).toBe(refs.getByLabelText('Role'))
    await user.click(refs.getByRole('button', { name: 'Remove @Image1' }))
    expect(document.activeElement).toBe(refs.getByRole('button', { name: /Add reference/ }))
  })

  it('announces a copy, and on failure offers the text selected for copying by hand', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Product ad/ }))
    await user.click(previewButton('Copy prompt'))
    expect(within(screen.getByRole('complementary', { name: 'Prompt preview' })).getByRole('status').textContent).toBe('Prompt copied.')
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new DOMException('denied', 'NotAllowedError'))
    document.execCommand = vi.fn(() => false)
    await user.click(previewButton('Copy refine instruction'))
    expect(within(screen.getByRole('complementary', { name: 'Prompt preview' })).getByRole('status').textContent).toMatch(/^Couldn’t copy/)
    const box = screen.getByRole('textbox', { name: 'Text to copy by hand' }) as HTMLTextAreaElement
    expect(box.value).toContain(promptText())
    expect(box.value).toContain('You are helping polish a prompt')
    expect(document.activeElement).toBe(box)
    expect([box.selectionStart, box.selectionEnd]).toEqual([0, box.value.length])
  })
})

describe('mobile flow and focus', () => {
  it('moves focus into the form after a preset pick, and back to the picker heading', async () => {
    const user = setup()
    await user.tab() // reference import
    expect(document.activeElement?.textContent).toBe('Import reference JSON')
    await user.tab() // schema download
    expect(document.activeElement?.textContent).toBe('Download JSON schema')
    await user.tab() // language switch: one stop, on the selected "English"
    await user.tab() // first preset card
    expect(document.activeElement?.textContent).toMatch(/^UGC talking head/)
    await user.keyboard('{Enter}')
    expect(document.activeElement?.tagName).toBe('SUMMARY')
    expect(document.activeElement?.textContent).toBe('Basics')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(screen.getByRole('button', { name: 'Change preset' }))
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'What are you making?' }))
  })

  it('reaches the copy button three Tab presses after the skip link', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const skip = screen.getByRole('link', { name: 'Skip to the preview' })
    skip.focus()
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Prompt preview' }))
    await user.tab() // output length (one stop)
    await user.tab() // the prompt text
    await user.tab()
    expect(document.activeElement).toBe(previewButton('Copy prompt'))
    expect(window.location.hash).toBe('')
  })

  it('offers preview and copy from the bottom bar until the preview buttons are on screen', async () => {
    let report: (visible: boolean) => void = () => {}
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
          report = (visible) => cb([{ isIntersecting: visible }])
        }
        observe() {}
        disconnect() {}
      },
    )
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Dance \/ trend/ }))
    const bar = document.querySelector<HTMLElement>('.mobile-bar')!
    expect(bar.hidden).toBe(false)
    expect(within(bar).getByRole('button', { name: /View preview/ }).textContent).toMatch(/Things to check \d/)
    await user.click(within(bar).getByRole('button', { name: 'Copy prompt' }))
    expect(await navigator.clipboard.readText()).toBe(promptText())
    await user.click(within(bar).getByRole('button', { name: /View preview/ }))
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Prompt preview' }))
    act(() => report(true))
    expect(bar.hidden).toBe(true)
    act(() => report(false))
    expect(bar.hidden).toBe(false)
    vi.unstubAllGlobals()
  })
})

describe('edit safety', () => {
  const leaving = () => {
    const event = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(event)
    return event.defaultPrevented
  }

  it('asks before leaving only while there is unsaved input', async () => {
    const user = setup()
    expect(leaving()).toBe(false)
    await user.click(screen.getByRole('button', { name: /^Cinematic acting/ }))
    expect(leaving()).toBe(false) // untouched preset
    await user.type((await openGroup(user, 'Situation')).getByLabelText('What moment is this?'), 'A clerk recognises his brother')
    expect(leaving()).toBe(true)
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(screen.getByRole('button', { name: 'Change preset' }))
    expect(leaving()).toBe(false)
  })

  it('reorders references, which renumbers their tags', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Start from a blank form/ }))
    const refs = await openGroup(user, 'References')
    for (const name of ['Mina', 'the lip oil']) {
      await user.click(refs.getByRole('button', { name: /Add reference/ }))
      await user.type(refs.getAllByLabelText('Name').at(-1)!, name)
    }
    await user.selectOptions(refs.getAllByLabelText('Role')[1], 'product')
    expect((refs.getByRole('button', { name: 'Move @Image1 up' }) as HTMLButtonElement).disabled).toBe(true)
    await user.click(refs.getByRole('button', { name: 'Move @Image1 down' }))
    expect(refs.getAllByLabelText('Name').map((i) => (i as HTMLInputElement).value)).toEqual(['the lip oil', 'Mina'])
    expect(promptText()).toContain('Keep the lip oil from @Image1 exactly as shown')
    expect(promptText()).toContain('Keep Mina from @Image2 exactly as shown')
    // Focus follows the moved card; at the bottom only "up" is left.
    expect(document.activeElement).toBe(refs.getByRole('button', { name: 'Move @Image2 up' }))
  })

  it('prevents renumbering a manual video tag without changing quoted dialogue', async () => {
    const user = setup()
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {})
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const timeline = await openGroup(user, 'Timeline')
    await user.type(timeline.getAllByLabelText('Line')[0], 'Watch @Video9')
    await user.type(timeline.getAllByLabelText('Action')[0], 'Use "@Video2"')
    const refs = await openGroup(user, 'References')
    for (const role of ['motion', 'cameraMove']) {
      await user.click(refs.getByRole('button', { name: /Add reference/ }))
      await user.selectOptions(refs.getAllByLabelText('Role').at(-1)!, role)
    }
    const before = promptText()
    await user.click(refs.getByRole('button', { name: 'Remove @Video1' }))
    await user.click(refs.getByRole('button', { name: 'Move @Video2 up' }))
    await user.selectOptions(refs.getAllByLabelText('Role')[0], 'character')
    expect(alert).toHaveBeenCalledTimes(3)
    expect(alert).toHaveBeenCalledWith(expect.stringContaining('@Video2'))
    expect(promptText()).toBe(before)
    expect(promptText()).toContain('Watch @Video9')
  })

  it('moves beat content between time slots and keeps the times', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const timeline = await openGroup(user, 'Timeline')
    await user.type(timeline.getAllByLabelText('Action')[0], 'She waves')
    await user.click(timeline.getByRole('button', { name: 'Move beat 1 content down' }))
    const actions = timeline.getAllByLabelText('Action').map((a) => (a as HTMLTextAreaElement).value)
    expect(actions).toEqual(['', 'She waves', ''])
    expect(promptText()).toContain('2–7s: She waves.')
    expect(timeline.getAllByLabelText('Start').map((i) => (i as HTMLInputElement).value)).toEqual(['0', '2', '7'])
    expect(document.activeElement).toBe(timeline.getByRole('button', { name: 'Move beat 2 content down' }))
  })

  it('drops preset hints when re-splitting changes the number of beats', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    await openGroup(user, 'Timeline')
    expect(document.querySelectorAll('.hint')).toHaveLength(3)
    const split = async (seconds: number) => {
      const length = (await openGroup(user, 'Basics')).getByLabelText('Length (s)')
      await user.clear(length)
      await user.type(length, String(seconds) + '{Enter}')
      const timeline = await openGroup(user, 'Timeline')
      await user.click(timeline.getByRole('button', { name: 'Re-split to length' }))
      return timeline
    }
    await split(9)
    expect(document.querySelectorAll('.hint')).toHaveLength(3)
    const timeline = await split(30)
    expect(timeline.getAllByLabelText('Start')).toHaveLength(6)
    expect(document.querySelectorAll('.hint')).toHaveLength(0)
  })
})

describe('share links', () => {
  afterEach(() => window.history.replaceState(null, '', '/'))

  it('copies a link that reopens the same form, then clears it from the address bar', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    await user.type((await openGroup(user, 'Situation')).getByLabelText('What moment is this?'), 'She just got home')
    const shareButton = previewButton('Copy share link') as HTMLButtonElement
    await waitFor(() => expect(shareButton.disabled).toBe(false))
    await user.click(shareButton)
    const link = await navigator.clipboard.readText()
    expect(link).toMatch(/^http:\/\/localhost(:\d+)?\/#s=1\.[A-Za-z0-9_-]+$/)
    const original = promptText()
    cleanup()

    window.history.replaceState(null, '', new URL(link).pathname + new URL(link).hash)
    render(<App />)
    expect(await screen.findByText(/Loaded from a share link/)).toBeTruthy()
    expect(promptText()).toBe(original)
    expect(window.location.hash).toBe('')
    const leaving = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(leaving)
    expect(leaving.defaultPrevented).toBe(false) // nothing typed since opening
  })

  it('says so and shows the picker when a link cannot be read', async () => {
    window.history.replaceState(null, '', '/#s=1.not-a-real-payload')
    render(<App />)
    expect(await screen.findByText(/Couldn’t read this share link/)).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'What are you making?' })).toBeTruthy()
    expect(window.location.hash).toBe('')
  })
})

describe('A/B variants', () => {
  it('compares output lengths, highlights what changed and copies a test sheet', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const preview = within(screen.getByRole('complementary', { name: 'Prompt preview' }))
    await user.click(preview.getByText('A/B variants and test sheet'))
    const tabs = preview.getAllByRole('tab')
    expect(tabs.map((t) => t.textContent)).toEqual([expect.stringMatching(/^A: Concise/), expect.stringMatching(/^B: Detailed/)])
    tabs[0].focus()
    await user.keyboard('{ArrowRight}')
    expect(tabs[1].getAttribute('aria-selected')).toBe('true')
    expect(document.activeElement).toBe(tabs[1])
    const panel = preview.getByRole('tabpanel')
    expect(panel.textContent).toMatch(/\d+ lines differ from A/)
    expect(panel.querySelectorAll('mark').length).toBeGreaterThan(0)
    await user.click(within(panel).getByRole('button', { name: 'Copy B' }))
    expect(await navigator.clipboard.readText()).toContain('Camera:')
    await user.click(preview.getByRole('button', { name: 'Copy test sheet' }))
    const sheet = await navigator.clipboard.readText()
    expect(sheet).toContain('## A: Output length = Concise (current form)')
    expect(sheet).toContain('## B: Output length = Detailed')
    expect(sheet).toContain('2 variants × 2 takes × 10 s = 40 s')
    expect(sheet).toContain(promptText())
  })

  it('says when a setting cannot change the prompt', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ })) // concise: no acting tone line
    const preview = within(screen.getByRole('complementary', { name: 'Prompt preview' }))
    await user.click(preview.getByText('A/B variants and test sheet'))
    await user.selectOptions(preview.getByLabelText('Setting to vary'), 'tone')
    expect(preview.getByText('With the current form, this setting does not change the prompt.')).toBeTruthy()
    expect(preview.queryAllByRole('tab')).toHaveLength(0)
  })
})

describe('video references', () => {
  it('adds a motion video with its own @Video tag and attach order', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Dance \/ trend/ }))
    const refs = await openGroup(user, 'References')
    expect(refs.getByText(/Have the original trend video\?/)).toBeTruthy()
    for (const role of ['character', 'motion']) {
      await user.click(refs.getByRole('button', { name: /Add reference/ }))
      await user.selectOptions(refs.getAllByLabelText('Role').at(-1)!, role)
    }
    await user.type(refs.getAllByLabelText('Name')[0], 'Jiwoo')
    const groups = [...refs.getAllByLabelText('Role')[1].querySelectorAll('optgroup')].map((g) => g.label)
    expect(groups).toEqual(['Image', 'Video', 'Audio'])
    expect(refs.getAllByRole('listitem').map((li) => li.querySelector('strong')?.textContent)).toEqual(['@Image1', '@Video1'])
    expect(refs.getByRole('button', { name: 'Remove @Video1' })).toBeTruthy()
    expect(refs.queryAllByLabelText('Extra detail (optional)')).toHaveLength(1) // only the character
    expect(promptText()).toContain('Jiwoo performs the dance from @Video1')
    const attach = within(screen.getByRole('heading', { name: 'Attach in Muse in this order, per kind' }).closest('section')!)
    expect(attach.getAllByRole('listitem').map((li) => li.querySelector('code')?.textContent)).toEqual(['@Image1', '@Video1'])
  })
})

describe('audio references', () => {
  it("ties a voice to the speaker's first line and lists @Audio1 to attach", async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^UGC talking head/ }))
    const refs = await openGroup(user, 'References')
    await user.click(refs.getByRole('button', { name: /Add reference/ }))
    await user.type(refs.getByLabelText('Name'), 'Mina')
    await user.click(refs.getByRole('button', { name: /Add reference/ }))
    await user.selectOptions(refs.getAllByLabelText('Role')[1], 'voice')
    expect(refs.getByText(/Use the exact speaker name from the timeline/)).toBeTruthy()
    await user.type(refs.getAllByLabelText('Name')[1], 'Mina')
    await user.type((await openGroup(user, 'Timeline')).getAllByLabelText('Line')[0], 'Hi!')
    expect(promptText()).toContain('Mina speaks with the voice of @Audio1 and says: "Hi!"')
    const attach = within(screen.getByRole('heading', { name: 'Attach in Muse in this order, per kind' }).closest('section')!)
    expect(attach.getAllByRole('listitem').map((li) => li.querySelector('code')?.textContent)).toEqual(['@Image1', '@Audio1'])
  })
})
