// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'
Element.prototype.scrollIntoView = function () {}
afterEach(() => { cleanup(); vi.restoreAllMocks() })
const file = (content: unknown) => {
  const text = JSON.stringify(content)
  const f = new File([text], 'reference.json', { type: 'application/json' })
  Object.defineProperty(f, 'text', { value: async () => text })
  return f
}
const sample = { schemaVersion: 1, state: { format: { ratio: '9:16', duration: 15, continuous: false }, pov: 'cinematic', scene: { location: 'pastel cafe' }, timeline: [{ start: 0, end: 15, action: 'She bows and winks' }], audio: { musicMode: 'music', genre: 'futureBass', bpm: 160 } }, reviewNotes: ['Verify camera lens'] }
it('imports from the picker into a live editable prompt and leaves existing form intact on invalid file', async () => {
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByLabelText('Import reference JSON') as HTMLInputElement
  await user.upload(input, file(sample))
  await waitFor(() => expect(document.querySelector('pre.prompt')?.textContent).toContain('She bows and winks'))
  expect(document.querySelector('pre.prompt')?.textContent).toContain('15-second')
  expect(screen.getByText('Verify camera lens')).toBeTruthy()
  await user.upload(input, file({ schemaVersion: 2, state: {} }))
  await waitFor(() => expect(document.querySelector('.notice-region')?.textContent).toContain('Could not import'))
  expect(document.querySelector('pre.prompt')?.textContent).toContain('She bows and winks')
})
