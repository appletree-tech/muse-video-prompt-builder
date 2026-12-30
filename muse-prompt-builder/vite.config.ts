/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * The app never talks to a server: block every connection and any script,
 * style or image that is not one of our own files. `connect-src 'none'`
 * covers fetch, XHR, WebSocket and sendBeacon.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

/**
 * Adds the policy as a <meta> tag to the built index.html only: the dev server
 * needs inline scripts and a WebSocket for hot reload. A <meta> policy cannot set
 * frame-ancestors; set that as a response header on the host if needed.
 */
function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY }, injectTo: 'head-prepend' },
    ],
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths: the build works from any folder (e.g. a GitHub Pages project path).
  base: './',
  plugins: [react(), contentSecurityPolicy()],
  test: {
    // scripts/ holds doc generators; they only run via `npm run gen:docs`.
    // UI tests (*.test.tsx) opt into jsdom with a `@vitest-environment jsdom` comment.
    include: process.env.GEN_DOCS ? ['scripts/**/*.gen.test.ts'] : ['src/**/*.test.{ts,tsx}'],
  },
})
