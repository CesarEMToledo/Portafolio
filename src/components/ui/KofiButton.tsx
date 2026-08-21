import { SiKofi } from 'react-icons/si'

/**
 * ⚠️ PLACEHOLDER LINK — replace `KOFI_URL` below with your real Ko-fi
 * page (e.g. "https://ko-fi.com/tu_usuario") once you have one.
 */
const KOFI_URL = 'https://ko-fi.com/tu_usuario'

/**
 * Floating "buy me a coffee" button, fixed to the viewport so it
 * follows the user as they scroll — rendered once in `Layout.tsx` so
 * it shows up on every page, not just the homepage.
 *
 * Sits bottom-right, above the Footer's own content thanks to `fixed`
 * positioning (it's not part of the normal document flow, so it never
 * pushes other content around or gets clipped by a section boundary).
 * The label collapses to just the icon below `sm` so it stays out of
 * the way of the Footer's own buttons on small screens, then expands
 * to a full pill with text on larger ones.
 */
export default function KofiButton() {
  return (
    <a
      href={KOFI_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Apóyame en Ko-fi"
      title="Apóyame en Ko-fi"
      className="fixed bottom-5 right-5 lg:bottom-7 lg:right-7 z-40 inline-flex h-12 w-12 sm:h-auto sm:w-auto items-center justify-center gap-2 rounded-full bg-[#ff5e5b] px-0 sm:px-5 py-0 sm:py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(255,94,91,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-4px_rgba(255,94,91,0.7)]"
    >
      <SiKofi className="h-5 w-5 sm:h-5 sm:w-5 flex-shrink-0" aria-hidden />
      <span className="hidden sm:inline">Invítame un café</span>
    </a>
  )
}
