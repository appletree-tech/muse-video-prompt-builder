// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

// jsdom reports navigator.language "en-US", so the UI starts in English.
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
    const refs = await openGroup(user, 'Reference images')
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
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }))
    expect(await navigator.clipboard.readText()).toBe(promptText())
    expect(screen.getByRole('button', { name: /Copied/ })).toBeTruthy()
  })

  it('does not claim success when copying fails', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /^Product ad/ }))
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new DOMException('denied', 'NotAllowedError'))
    document.execCommand = vi.fn(() => false)
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }))
    expect(screen.queryByRole('button', { name: /Copied/ })).toBeNull()
  })
})
