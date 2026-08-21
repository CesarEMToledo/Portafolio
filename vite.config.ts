import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Injects the Content-Security-Policy and Referrer-Policy <meta> tags
 * into `index.html` — but ONLY for `vite build` (`apply: 'build'`),
 * never `vite dev`. This has to be conditional: Vite's dev server
 * injects its own inline `<script type="module">` for React Fast
 * Refresh directly into the HTML it serves, and a CSP strict enough
 * to be worth having (`script-src 'self'`, no `'unsafe-inline'`)
 * blocks that inline script — which breaks Fast Refresh and, with it,
 * `npm run dev`. Since the CSP only matters for what actually reaches
 * real visitors, restricting it to the production build sidesteps the
 * conflict entirely rather than weakening the policy to work around it.
 *
 * `vite preview` serves the already-built `dist/`, so it gets the
 * real tags too — good, since preview is meant to simulate production.
 *
 * See the "Seguridad" section in README.md for what each CSP
 * directive does and why `style-src` needs `'unsafe-inline'`
 * (framer-motion, used throughout this site's animations, sets inline
 * styles directly — a stricter `style-src` would silently break every
 * animation on the site). `public/_headers` (Netlify) and
 * `vercel.json` (Vercel) repeat the same policy as a real HTTP header
 * — stronger than a <meta> tag (harder to strip, and headers support
 * the `frame-ancestors` directive a <meta> tag can't carry at all) —
 * for hosts that read them; this plugin's <meta> tag is what covers
 * any other static host.
 */
function productionSecurityHeaders(): Plugin {
  return {
    name: 'production-security-headers',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' },
          injectTo: 'head-prepend' as const,
        },
        {
          tag: 'meta',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content:
              "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://drive.google.com; frame-src https://drive.google.com https://www.youtube.com https://player.vimeo.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
          },
          injectTo: 'head-prepend' as const,
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), productionSecurityHeaders()],
  build: {
    // No source maps in the published build — without them, the
    // shipped JS is at least minified/renamed instead of mapping
    // cleanly back to original file names and line numbers. This is
    // a mild deterrent at best (see `src/hooks/useInspectDeterrent.ts`
    // for why nothing here is *real* protection against someone who
    // wants to read the code), but it's also just good practice: a
    // source map is extra data with no benefit to a visitor, so
    // there's no reason to ship one. (This was already Vite's
    // default — it's set explicitly here so it stays true even if
    // that default ever changes, and so it's documented in one place
    // instead of relying on a reader knowing the default.)
    sourcemap: false,
  },
})
