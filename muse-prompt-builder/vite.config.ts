/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // scripts/ holds doc generators; they only run via `npm run gen:docs`.
    // UI tests (*.test.tsx) opt into jsdom with a `@vitest-environment jsdom` comment.
    include: process.env.GEN_DOCS ? ['scripts/**/*.gen.test.ts'] : ['src/**/*.test.{ts,tsx}'],
  },
})
