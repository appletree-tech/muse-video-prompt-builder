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

/** The collapsible form group with this title, opened if needed. */
async function openGroup(user: ReturnType<typeof userEvent.setup>, title: string) {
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
    await user.selectOptions(refs.getByLabelText('Role'), 'place')
    expect(refs.queryByLabelText('Extra detail (optional)')).toBeNull()
    expect(promptText()).toContain('The whole scene takes place in Mina from @Image1.')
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
